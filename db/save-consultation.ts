type Consultation = {
  id: string;
  name: string;
  email: string;
  firm: string;
  service: string;
  message: string;
};

export async function saveConsultation(consultation: Consultation) {
  const { CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID, CLOUDFLARE_D1_API_TOKEN } = process.env;
  if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_D1_DATABASE_ID || !CLOUDFLARE_D1_API_TOKEN) {
    throw new Error('Cloudflare D1 credentials are missing.');
  }

  const now = Date.now();
  const { id, name, email, firm, service, message } = consultation;
  const endpoint = 'https://api.cloudflare.com/client/v4/accounts/'
    + encodeURIComponent(CLOUDFLARE_ACCOUNT_ID) + '/d1/database/'
    + encodeURIComponent(CLOUDFLARE_D1_DATABASE_ID) + '/query';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + CLOUDFLARE_D1_API_TOKEN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sql: `INSERT INTO consultations (id, name, email, firm, service, message, created_at)
            SELECT ?, ?, ?, ?, ?, ?, ?
            WHERE (SELECT count(*) FROM consultations WHERE email = ? AND created_at >= ?) < 3`,
      params: [id, name, email, firm, service, message, new Date(now).toISOString(), email, new Date(now - 3600000).toISOString()],
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('D1 rejected the consultation request.');

  const { success, result } = await response.json() as { success?: boolean; result?: Array<{ success?: boolean; meta?: { changes?: number } }> };
  const changes = result?.[0]?.meta?.changes;
  if (!success || !result?.[0]?.success || (changes !== 0 && changes !== 1)) {
    throw new Error('D1 did not confirm the consultation request.');
  }
  return changes === 1;
}

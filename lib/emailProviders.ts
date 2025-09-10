export type SubscribePayload = {
  email: string;
  consentMarketing?: boolean;
  quizId?: string;
  outcome?: string;
  tags?: string[];
  utm?: Record<string, string>;
};

export async function subscribeWithProvider(payload: SubscribePayload) {
  const provider = process.env.EMAIL_PROVIDER || 'log';
  switch (provider) {
    case 'convertkit':
      return convertkit(payload);
    case 'mailchimp':
      return mailchimp(payload);
    case 'hubspot':
      return hubspot(payload);
    case 'log':
    default:
      console.log('[subscribe:log]', payload);
      return { ok: true };
  }
}

async function convertkit(payload: SubscribePayload) {
  const key = process.env.CONVERTKIT_API_KEY;
  const formId = process.env.CONVERTKIT_FORM_ID;
  if (!key || !formId) throw new Error('Missing ConvertKit credentials');
  const res = await fetch(`https://api.convertkit.com/v3/forms/${formId}/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: key,
      email: payload.email,
      tags: payload.tags,
      fields: {
        quizId: payload.quizId,
        outcome: payload.outcome,
        consentMarketing: payload.consentMarketing ? 'yes' : 'no',
        ...payload.utm,
      },
    }),
  });
  if (!res.ok) throw new Error(`ConvertKit error: ${res.status}`);
  return { ok: true };
}

async function mailchimp(payload: SubscribePayload) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER_PREFIX;
  const listId = process.env.MAILCHIMP_LIST_ID;
  if (!apiKey || !server || !listId) throw new Error('Missing Mailchimp credentials');
  const data = {
    email_address: payload.email,
    status: 'subscribed',
    merge_fields: { QUIZID: payload.quizId, OUTCOME: payload.outcome },
  };
  const res = await fetch(`https://${server}.api.mailchimp.com/3.0/lists/${listId}/members`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `apikey ${apiKey}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Mailchimp error: ${res.status}`);
  return { ok: true };
}

async function hubspot(payload: SubscribePayload) {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  const formId = process.env.HUBSPOT_FORM_ID;
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  if (!token || !formId || !portalId) throw new Error('Missing HubSpot credentials');
  const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({
      fields: [
        { name: 'email', value: payload.email },
        { name: 'quizId', value: payload.quizId || '' },
        { name: 'outcome', value: payload.outcome || '' },
      ],
      context: { pageUri: '', pageName: 'Quiz Result' },
    }),
  });
  if (!res.ok) throw new Error(`HubSpot error: ${res.status}`);
  return { ok: true };
}

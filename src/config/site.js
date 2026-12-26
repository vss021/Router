export const site = {
  name: 'Router Project',
  owner: 'Vijay Singh Saud',
  githubUser: 'vss021',
  githubUrl: 'https://github.com/vss021',
  linkedinUrl: 'https://www.linkedin.com/in/vijay-singh-saud',
  sourceUrl: 'https://github.com/vss021/Router',
};

/**
 * Where contact messages go: an HTTPS form endpoint, else a mailto draft, else nowhere (`none`).
 * A malformed value counts as unset, so the page never offers a form that can't deliver.
 */
export function getContactChannel(env = import.meta.env) {
  const endpoint = env.VITE_CONTACT_ENDPOINT?.trim();
  if (endpoint) {
    if (URL.canParse(endpoint) && new URL(endpoint).protocol === 'https:') return { type: 'endpoint', url: endpoint };
    console.warn('VITE_CONTACT_ENDPOINT is ignored: it must be an https:// URL.');
  }
  const email = env.VITE_CONTACT_EMAIL?.trim();
  if (email) {
    if (/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(email)) return { type: 'email', address: email };
    console.warn('VITE_CONTACT_EMAIL is ignored: it is not a valid email address.');
  }
  return { type: 'none' };
}

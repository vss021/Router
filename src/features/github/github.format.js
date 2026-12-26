const compact = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 });
const monthYear = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' });
const fullDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

export const formatCount = (value) => compact.format(value);
export const formatMonth = (iso) => monthYear.format(new Date(iso));
export const formatDate = (iso) => fullDate.format(new Date(iso));

/** GitHub's `blog` is free text typed by the user. Only a real web address becomes a link. */
export function toWebsiteUrl(blog) {
  const text = blog?.trim();
  if (!text) return null;
  const candidate = /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`;
  if (!URL.canParse(candidate)) return null;
  const { protocol, href } = new URL(candidate);
  return protocol === 'https:' || protocol === 'http:' ? href : null;
}

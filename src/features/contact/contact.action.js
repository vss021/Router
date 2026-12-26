import { getContactChannel } from '../../config/site';
import { buildDraftUrl, sendMessage } from './contact.api';
import { validateContact } from './contact.validation';

/**
 * Route action for /contact. The result is one of:
 * invalid (field errors), sent (endpoint confirmed), draft (email app link), failed (nothing sent).
 */
export async function contactAction({ request }) {
  const { values, errors } = validateContact(await request.formData());
  if (Object.keys(errors).length > 0) return { status: 'invalid', errors };

  const channel = getContactChannel();
  if (channel.type === 'email') return { status: 'draft', href: buildDraftUrl(channel.address, values) };
  if (channel.type === 'none') return { status: 'failed' };

  try {
    await sendMessage(channel.url, values, request.signal);
    return { status: 'sent' };
  } catch (error) {
    if (request.signal.aborted) throw error; // superseded or navigated away: the router discards it
    console.error(error);
    return { status: 'failed' };
  }
}

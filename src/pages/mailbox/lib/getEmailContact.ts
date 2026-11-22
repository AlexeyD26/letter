import type { DemoEmail } from '../model/demoEmails'

export function getEmailContact(email: DemoEmail) {
  return email.folder === 'inbox' ? email.sender : email.recipient
}

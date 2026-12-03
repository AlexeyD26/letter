import type { DemoEmail } from '@/entities/mailbox'

export function getEmailContact(email: DemoEmail) {
  return email.folder === 'inbox' ? email.sender : email.recipient
}

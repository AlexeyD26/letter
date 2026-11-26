import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { MailboxPage } from '@/pages/mailbox'

export function App() {
  return (
    <HashRouter useTransitions={false}>
      <Routes>
        <Route path="/:folder/:itemId?" element={<MailboxPage />} />
        <Route path="*" element={<Navigate to="/inbox" replace />} />
      </Routes>
    </HashRouter>
  )
}

import { Provider } from 'react-redux'
import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { MailboxPage } from '@/pages/mailbox'
import { store } from './store'

export function App() {
  return (
    <Provider store={store}>
      <HashRouter useTransitions={false}>
        <Routes>
          <Route path="/:folder/:itemId?" element={<MailboxPage />} />
          <Route path="*" element={<Navigate to="/inbox" replace />} />
        </Routes>
      </HashRouter>
    </Provider>
  )
}

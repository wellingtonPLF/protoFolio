import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.jsx'
import { QueryClientProvider } from 'react-query'
import { queryClient } from './app/shared/service/QueryClient.js'
import { LanguageProvider } from './language.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </QueryClientProvider>
  // </React.StrictMode>,
)

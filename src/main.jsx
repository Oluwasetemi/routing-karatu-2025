import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import { BrowserRouter, Navigate, useNavigate } from 'react-router'
import './index.css'
import App from './App.jsx'
import { Suspense } from 'react'
import { createHead, UnheadProvider } from '@unhead/react/client'

const head = createHead()

export function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre style={{ color: 'red' }}>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
      <button onClick={() => window.location.href = '/'}>Go to home</button>
    </div>
  )
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UnheadProvider head={head}>
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onReset={(resetErrorBoundary) => {
          resetErrorBoundary()
          window.location.href = '/'
        }}
      >
        <Suspense fallback={<div>loading</div>}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </Suspense>
      </ErrorBoundary>
    </UnheadProvider>
  </StrictMode>,
)

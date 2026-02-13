import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Check if we should use Clerk (production mode)
// Use Clerk when DEV_NO_AUTH is NOT set to true, AND Clerk key is available
const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const isDevNoAuth = import.meta.env.VITE_DEV_NO_AUTH === 'true';
const useClerk = !isDevNoAuth && clerkKey && !clerkKey.includes('placeholder');

if (useClerk && clerkKey) {
  // Production mode with Clerk
  import('@clerk/clerk-react').then(({ ClerkProvider }) => {
    ReactDOM.createRoot(document.getElementById('root')!).render(
      <React.StrictMode>
        <ClerkProvider 
          publishableKey={clerkKey}
          appearance={{
            variables: {
              colorPrimary: '#818cf8',
              colorBackground: '#171717',
              colorInputBackground: '#1f1f1f',
              colorInputText: '#e2e8f0',
              colorText: '#e2e8f0',
              colorTextSecondary: '#94a3b8',
              borderRadius: '8px',
              fontFamily: 'Inter, system-ui, sans-serif',
            },
          }}
        >
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ClerkProvider>
      </React.StrictMode>
    );
  });
} else {
  // Demo mode without Clerk
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Patch window.fetch safely to provide both getter and setter on Window.prototype and window,
// preventing third-party scripts (e.g. Razorpay) from throwing "Cannot set property fetch of #<Window> which has only a getter"
(function patchFetchSetter() {
  if (typeof window === 'undefined') return;

  try {
    let _fetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : window.fetch;

    const descriptor: PropertyDescriptor = {
      get() {
        return _fetch;
      },
      set(newFetch: typeof fetch) {
        _fetch = newFetch;
      },
      configurable: true,
      enumerable: true,
    };

    // 1. Try defining on Window.prototype
    try {
      if (typeof Window !== 'undefined' && Window.prototype) {
        Object.defineProperty(Window.prototype, 'fetch', descriptor);
      }
    } catch {
      // ignore
    }

    // 2. Try deleting own property on window if present
    try {
      delete (window as unknown as Record<string, unknown>).fetch;
    } catch {
      // ignore
    }

    // 3. Try defining on window instance directly
    try {
      Object.defineProperty(window, 'fetch', descriptor);
    } catch {
      // ignore
    }
  } catch {
    // ignore
  }
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);


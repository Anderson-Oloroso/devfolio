import '@testing-library/jest-dom/vitest';

if (typeof window !== 'undefined') {
  if (typeof window.localStorage?.setItem !== 'function') {
    const store = new Map<string, string>();
    const memoryStorage: Storage = {
      get length() {
        return store.size;
      },
      clear() {
        store.clear();
      },
      getItem(key: string) {
        return store.has(key) ? store.get(key)! : null;
      },
      key(index: number) {
        return Array.from(store.keys())[index] ?? null;
      },
      removeItem(key: string) {
        store.delete(key);
      },
      setItem(key: string, value: string) {
        store.set(key, String(value));
      },
    };
    Object.defineProperty(window, 'localStorage', {
      writable: true,
      configurable: true,
      value: memoryStorage,
    });
  }

  if (typeof window.sessionStorage?.setItem !== 'function') {
    const sessionStore = new Map<string, string>();
    const memorySession: Storage = {
      get length() {
        return sessionStore.size;
      },
      clear() {
        sessionStore.clear();
      },
      getItem(key: string) {
        return sessionStore.has(key) ? sessionStore.get(key)! : null;
      },
      key(index: number) {
        return Array.from(sessionStore.keys())[index] ?? null;
      },
      removeItem(key: string) {
        sessionStore.delete(key);
      },
      setItem(key: string, value: string) {
        sessionStore.set(key, String(value));
      },
    };
    Object.defineProperty(window, 'sessionStorage', {
      writable: true,
      configurable: true,
      value: memorySession,
    });
  }

  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }

  if (!window.IntersectionObserver) {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      value: MockIntersectionObserver,
    });
  }

  window.scrollTo = (() => {}) as typeof window.scrollTo;

  HTMLCanvasElement.prototype.getContext = (() => ({
    setTransform: () => {},
    clearRect: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    stroke: () => {},
    arc: () => {},
    fill: () => {},
    fillText: () => {},
    save: () => {},
    restore: () => {},
    translate: () => {},
    rotate: () => {},
    setLineDash: () => {},
    createRadialGradient: () => ({ addColorStop: () => {} }),
  })) as unknown as typeof HTMLCanvasElement.prototype.getContext;
}

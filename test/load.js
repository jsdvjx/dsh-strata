// Loads client.js under Node: the factory only needs a loader hook and a
// React stub at load time (the DOM is touched inside mountMinimap alone).
// Pin the host locale: the built-in i18n table falls back to
// navigator.language when there is no document, and Node 24 derives that
// from the machine's ICU locale (zh-CN on the CI machine that caught this),
// which made the English expectations below environment-dependent.
Object.defineProperty(globalThis, 'navigator', {
  value: { language: 'en-US' },
  configurable: true,
  writable: true,
})
let loaded = null
globalThis.window = {
  __ModuleLoader__: {
    load(def) {
      loaded = def
    },
  },
}
await import('../client.js')
const react = {
  createElement() {},
  useRef() {},
  useEffect() {},
}
const mod = loaded.factory((name) => (name === 'react' ? react : undefined))
export const internals = mod.internals
export const id = loaded.id

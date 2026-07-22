/**
 * jsdom 缺少 Reka（浮层/指针）依赖的若干 DOM API，这里补齐，
 * 使基于 Reka 的组件（Select/Dialog）可在单测环境挂载与交互。
 */
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.setPointerCapture = () => {}
  Element.prototype.releasePointerCapture = () => {}
}
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
}
if (typeof window.matchMedia === 'undefined') {
  window.matchMedia = ((query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false
  })) as typeof window.matchMedia
}
if (typeof globalThis.DOMRect === 'undefined') {
  class DOMRectShim {
    top = 0; left = 0; right = 0; bottom = 0
    constructor(public x = 0, public y = 0, public width = 0, public height = 0) {}
    static fromRect() { return new DOMRectShim() }
    toJSON() { return {} }
  }
  globalThis.DOMRect = DOMRectShim as unknown as typeof DOMRect
}

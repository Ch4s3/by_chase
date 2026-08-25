// site_ffi.mjs — FFI bridge for browser APIs not covered by march_dom.mjs
// March closure ABI: closures are objects; call as closure._0(closure, ...args)

export function ls_get(key) {
  const val = localStorage.getItem(key);
  return val !== null ? { $: "Some", _0: val } : { $: "None" };
}

export function ls_set(key, val) {
  localStorage.setItem(key, val);
}

// Vertical scroll position (cross-browser: documentElement or body)
export function scroll_top() {
  return (document.documentElement.scrollTop || document.body.scrollTop) | 0;
}

export function scroll_height() {
  return document.documentElement.scrollHeight | 0;
}

export function client_height() {
  return document.documentElement.clientHeight | 0;
}

// Register a passive scroll listener on window.
// handler has March type Unit -> Unit; Unit is represented as absence of args.
export function on_scroll(handler) {
  window.addEventListener("scroll", () => { handler._0(handler); }, { passive: true });
}

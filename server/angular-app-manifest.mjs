
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'C:/Program Files/Git/TAREA1/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git/TAREA1"
  },
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git/TAREA1/about"
  },
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git/TAREA1/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/Program%20Files/Git/TAREA1",
    "route": "/Program%20Files/Git/TAREA1/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 11832, hash: '34274cf1659f8c9549f38d0f292a2efa914a29b4bb649bb85f0240f78c059ee3', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 12172, hash: 'f7773d388b7eba8539c37bea396eb6cda6d7ffe3c0055bb7efab7a4f6c47a5c0', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-73U7TVAG.css': {size: 249, hash: 'v58xMMa3zLw', text: () => import('./assets-chunks/styles-73U7TVAG_css.mjs').then(m => m.default)}
  },
};

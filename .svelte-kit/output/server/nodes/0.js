

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.CtVx98aG.js","_app/immutable/chunks/Baj9a_-m.js","_app/immutable/chunks/C9cs_RHW.js","_app/immutable/chunks/CL_BWO_J.js"];
export const stylesheets = ["_app/immutable/assets/0.B2JDQtNn.css"];
export const fonts = [];

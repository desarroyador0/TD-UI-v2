export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["cars/car-bronze-suv.jpg","cars/car-obsidian-apricot.jpg","cars/car-red-blush.jpg","cars/car-silver-dark.jpg"]),
	mimeTypes: {".jpg":"image/jpeg"},
	_: {
		client: {start:"_app/immutable/entry/start.CcRfV9QL.js",app:"_app/immutable/entry/app.qRFtLa9j.js",imports:["_app/immutable/entry/start.CcRfV9QL.js","_app/immutable/chunks/C9cs_RHW.js","_app/immutable/chunks/B6OWdxwI.js","_app/immutable/chunks/fsXw5uhG.js","_app/immutable/chunks/CV468mrg.js","_app/immutable/entry/app.qRFtLa9j.js","_app/immutable/chunks/C9cs_RHW.js","_app/immutable/chunks/CV468mrg.js","_app/immutable/chunks/BbDb2-IU.js","_app/immutable/chunks/Baj9a_-m.js","_app/immutable/chunks/fsXw5uhG.js","_app/immutable/chunks/CPAJ5NpM.js","_app/immutable/chunks/CL_BWO_J.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

//These files help create a nested routing structure. 
// This is excellent for API versioning (e.g., /api/v1/..., /api/v2/...).
//This plugin simply registers the next level of routes (v1routes.js) and
//  adds the /v1 prefix. This creates the /api/v1 path.

async function apiPlugin(fastify, options) {
    fastify.register(require('./v1/v1routes'), { prefix: '/v1' }); 
}

module.exports = apiPlugin; 
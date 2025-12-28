const fastifyPlugin = require('fastify-plugin');
const servicePlugin = require('./services/servicePlugin');
const repositoryPlugin = require('./repository/repositoryPlugin');

/**
 * 
 * @param {Fastify object} fastify 
 * @param {*} options 
 */

async function app(fastify, options) { // This is the main plugin function. Fastify automatically passes its instance (fastify) to it.
    await fastify.register(require('@fastify/cors'));

    await fastify.register(repositoryPlugin); // Register the repository plugin to make repositories available in the Fastify instance.

    await fastify.register(servicePlugin); // Register the service plugin to make services available in the Fastify instance.


    await fastify.register(require('./routes/api/apiRoutes'), { prefix: '/api' }); // Register the API routes with a prefix of '/api'.
    // This means that all routes defined in apiRoutes.js will be accessible under the '/api' path.

    //prefix '/test' means that all routes defined in this file will be accessible under the '/test' path.
    // fastify.register(require('./routes/api/test/testRoutes'),{prefix: '/test'}); // Register the test routes defined in testRoutes.js. 
}

module.exports = fastifyPlugin(app); // Export the app function wrapped in fastify-plugin to allow it to be used as a Fastify plugin.   
// We wrap our app function with fastify-plugin. This is crucial. It ensures that the plugins registered inside app.js (like our service plugin) are not encapsulated and can be accessed by other parts of the application, like our route handlers.


//1. Server Initialization
//You run node index.js.
//index.js creates a new Fastify instance with logging enabled.
//It then calls fastify.register(app), passing in the app function from app.js. This starts the plugin registration process.

//2. Plugin and Route Registration
//The app function in app.js begins executing.
//It first registers the @fastify/cors plugin to handle Cross-Origin Resource Sharing.
//Next, it registers our custom servicePlugin from services/servicePlugin.js.
//Inside servicePlugin.js, the code uses fastify.decorate('testService', testService) to attach the functions from testService.js to the main Fastify instance. Now, testService is available everywhere.
//Back in app.js, it registers apiRoutes.js with a prefix of /api.
//apiRoutes.js registers v1routes.js with a prefix of /v1.
//v1routes.js registers testRoute.js.
//testRoute.js defines the final route: a GET handler for the path /ping.
//The complete route is now assembled from the prefixes: /api + /v1 + /ping = GET /api/v1/ping.

//3. Server Starts Listening
//After all plugins and routes are registered, control returns to index.js.
//fastify.listen({ port: 3000 }) starts the server, which begins listening for incoming HTTP requests on port 3000.

//4. Handling an Incoming Request
//A user or client sends a GET request to http://localhost:3000/api/v1/ping.
//Fastify's router matches this request to the handler defined in testRoute.js, which is testController.pingRequest.
//The pingRequest function in testController.js is executed.
//Inside this function, this.testService is accessible because the servicePlugin decorated the Fastify instance (the this context in a Fastify handler refers to the Fastify instance).
//It calls await testService.pingCheck().
//The pingCheck function in testService.js runs and returns the string 'Pong from service'.
//This string is returned to the controller.
//The controller wraps it in a JSON object { data: response } and sends it back to the client with a 200 OK status code.
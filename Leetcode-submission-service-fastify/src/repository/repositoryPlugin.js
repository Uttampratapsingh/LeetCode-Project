const fastifyPlugin = require('fastify-plugin');
const SubmissionRepository = require('./submissionRepository');

//This plugin's sole purpose is to "decorate" or inject our services into the Fastify instance, making them universally accessible.


async function repositoryPlugin(fastify, options) {
    console.log('Repository plugin loaded');
    fastify.decorate('submissionRepository',new SubmissionRepository()); // Use camelCase for consistency
    // The value of this property is the SubmissionRepository object we imported.
    // Now, any route handler or plugin can access our SubmissionRepository via this.SubmissionRepository.
    console.log('Repository plugin decorated with SubmissionRepository');
}

module.exports = fastifyPlugin(repositoryPlugin); // Export the repositoryPlugin wrapped in fastify-plugin to allow it to be used as a Fastify plugin. 
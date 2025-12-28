const fastifyPlugin = require('fastify-plugin');
const SubmissionService = require('./submissionService');

//This plugin's sole purpose is to "decorate" or inject our services into the Fastify instance, making them universally accessible.


async function servicePlugin(fastify, options) {
    console.log('Service plugin loaded');
    fastify.decorate('SubmissionService',new SubmissionService(fastify.submissionRepository)); // Use camelCase for consistency
    console.log('Service plugin decorated with SubmissionService');
}

module.exports = fastifyPlugin(servicePlugin); // Export the servicePlugin wrapped in fastify-plugin to allow it to be used as a Fastify plugin. 
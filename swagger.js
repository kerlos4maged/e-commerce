const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'My API',
    description: 'API documentation',
    version: '1.0.0',
  },
  basePath: '/',
};

const outputFile = './swagger.json';
const routes = [
  './app.js',
  './routes/*.js',
  // add every route file here
];

swaggerAutogen(outputFile, routes, doc);
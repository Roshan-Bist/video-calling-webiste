const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api', // Change this to the appropriate API endpoint
    createProxyMiddleware({
      target: 'http://localhost:3000', // Change this to your server's URL
      changeOrigin: true,
    })
  );
};

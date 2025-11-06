const http = require('http');
const makeHandler = require('./lib/handlers');
const guests = require('./lib/guests');
const templates = require('./lib/templates');
const stats = require('./lib/stats');

const PORT = process.env.PORT || 3000;
const server = http.createServer(makeHandler({ guests, templates, stats }));

server.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
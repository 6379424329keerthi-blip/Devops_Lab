const http = require('http');

function getTotal(price, qty) {
  return price * qty;
}

const server = http.createServer((req, res) => {
  res.end('Online Shop v1');
});

if (require.main === module) {
  server.listen(3000, () => console.log('Running on port 3000'));
}

module.exports = { getTotal };
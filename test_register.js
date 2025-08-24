const app = require('./src/app');
const http = require('http');

const postData = JSON.stringify({ username: 'testuser123', password: 'P@ssw0rd' });

const server = app.listen(3200, () => {
  console.log('Test server listening on 3200');

  const options = {
    hostname: 'localhost',
    port: 3200,
    path: '/user/register',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('Response status', res.statusCode);
      console.log('Response body', data);
      server.close(() => process.exit(0));
    });
  });

  req.on('error', (e) => {
    console.error('Request error', e);
    server.close(() => process.exit(1));
  });

  req.write(postData);
  req.end();
});

const { spawn } = require('child_process');

const server = spawn('node', ['dist/index.js']);

// Send a ListTools request
const request = {
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/list',
  params: {}
};

server.stdin.write(JSON.stringify(request) + '\n');

server.stdout.on('data', (data) => {
  console.log('Response:', data.toString());
});

server.stderr.on('data', (data) => {
  console.log('Server log:', data.toString());
});

setTimeout(() => server.kill(), 3000);
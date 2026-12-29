import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
const port = 4789;
const server = spawn(process.execPath, ['server.mjs', '--dist'], {
  env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'pipe']
});
let errors = '';
server.stderr.on('data', chunk => errors += chunk);
try {
  await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'exit').then(() => { throw new Error(errors || 'Server exited early'); }),
    delay(5000).then(() => { throw new Error('Server startup timed out'); })
  ]);
  for (const asset of ['/', '/app.js', '/neural-art.js', '/style.css', '/about.js', '/about.css', '/showcase.js', '/showcase.css', '/featured.js', '/minimal.css', '/neural-path.js', '/profile.jpg', '/content.js']) {
    const response = await fetch('http://127.0.0.1:' + port + asset, { signal: AbortSignal.timeout(4000) });
    if (!response.ok || !(await response.arrayBuffer()).byteLength) throw new Error('Failed: ' + asset);
    console.log(response.status, asset);
  }
} finally { server.kill(); }

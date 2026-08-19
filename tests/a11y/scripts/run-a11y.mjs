import { spawn } from 'node:child_process';

const server = spawn('python3', ['-m', 'http.server', '8000', '--bind', '127.0.0.1'], { stdio: 'ignore' });
const stop = () => server.kill('SIGTERM');
process.on('exit', stop);
process.on('SIGINT', () => {
  stop();
  process.exit(130);
});

const waitForServer = async () => {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch('http://127.0.0.1:8000/');
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('Local server did not start.');
};

const run = (command, args) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', shell: false });
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${command} exited with ${code}`))));
  });

try {
  await waitForServer();
  await run('npx', ['playwright', 'test', '--config=tests/a11y/playwright.config.js']);
  await run('npx', ['pa11y-ci', '--config', 'tests/a11y/configs/.pa11yci.cjs']);
} finally {
  stop();
}

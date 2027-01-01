import chokidar from 'chokidar';
import { exec } from 'child_process';
import { promisify } from 'util';
import { createServer } from 'vite';

const run = promisify(exec);

async function rebuild() {
  try {
    console.log('🔄 Rebuilding...');
    // sass first: build.js copies dist/classless.css into docs/, so it has to exist
    await run('sass src/:dist/');
    await run('node build.js');
    console.log('✅ Build complete.\n');
  } catch (err) {
    console.error('❌ Build failed:', err.stderr || err);
  }
}

await rebuild();

// Its own watching is off: a rebuild writes many files, and the page should reload once, when it's done.
const server = await createServer({
  configFile: false,
  root: 'docs',
  appType: 'mpa',
  optimizeDeps: { noDiscovery: true },
  server: { open: true, watch: null },
});
await server.listen();
server.printUrls();

const watcher = chokidar.watch(['src', 'pages', 'templates', 'static', 'build.js'], {
  ignoreInitial: true,
  persistent: true,
});

watcher.on('all', async (event, path) => {
  console.log(`📁 ${event} ${path}`);
  await rebuild();
  server.ws.send({ type: 'full-reload' });
});

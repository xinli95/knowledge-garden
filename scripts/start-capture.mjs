import { dev } from 'astro';
import { capturePort } from '../src/lib/capture-draft.mjs';

process.env.GARDEN_CAPTURE = '1';
const server = await dev({
  server: { host: '127.0.0.1', port: capturePort },
});

function stop() {
  void server.stop();
}

process.once('SIGINT', stop);
process.once('SIGTERM', stop);

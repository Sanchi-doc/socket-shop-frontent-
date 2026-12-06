import declaration from './extension.json' with { type: 'json' };
import { createCanvas, joinSession } from '@github/copilot-sdk/extension';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const instances = new Map();

const page = fs.readFileSync(path.join(__dirname, 'mockups.html'), 'utf8');

const actionHandlers = {
  select_concept: async ({ instanceId, input }) => {
    const concept = input?.concept;
    if (!['editorial', 'minimal', 'bold'].includes(concept)) {
      return { ok: false, concept };
    }
    const state = instances.get(instanceId);
    if (state) state.selected = concept;
    return { ok: true, concept };
  },
};

const session = await joinSession({
  canvases: declaration.canvases.map((canvas) =>
    createCanvas({
      ...canvas,
      actions: canvas.actions?.map((action) => ({
        ...action,
        handler: actionHandlers[action.name],
      })),
      open: async ({ instanceId, input }) => {
        const existing = instances.get(instanceId);
        if (existing) {
          existing.selected = input?.concept ?? existing.selected;
          return existing.url;
        }

        const server = http.createServer((request, response) => {
          if (request.url === '/health') {
            response.writeHead(200, { 'content-type': 'text/plain' });
            response.end('ok');
            return;
          }
          response.writeHead(200, {
            'content-type': 'text/html; charset=utf-8',
            'cache-control': 'no-store',
          });
          response.end(page);
        });

        await new Promise((resolve, reject) => {
          server.once('error', reject);
          server.listen(0, '127.0.0.1', resolve);
        });

        const address = server.address();
        const url = `http://127.0.0.1:${address.port}/`;
        instances.set(instanceId, {
          url,
          server,
          selected: input?.concept ?? 'editorial',
        });
        return url;
      },
      onClose: async ({ instanceId }) => {
        const state = instances.get(instanceId);
        if (state) {
          await new Promise((resolve) => state.server.close(resolve));
          instances.delete(instanceId);
        }
      },
    }),
  ),
});

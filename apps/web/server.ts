import {
    AngularNodeAppEngine,
    createNodeRequestHandler,
    isMainModule,
    writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

// The Express app is exported so that it can be used by serverless Functions.
export function app (): express.Express {

    const server = express();
    const angularApp = new AngularNodeAppEngine();

    // Serve static files from /browser
    server.get(
        '**',
        express.static(browserDistFolder, {
            maxAge: '1y',
            index: false,
            redirect: false,
        }),
    );

    // All regular routes use the Angular engine
    server.get('**', (req, res, next) => {

        angularApp
        .handle(req)
        .then((response) => response ? writeResponseToNodeResponse(response, res) : next())
        .catch(next);

    });

    return server;

}

const server = app();

if (isMainModule(import.meta.url)) {

    const port = process.env['PORT'] || 4000;
    server.listen(port, () => {

        console.log(`Node Express server listening on http://localhost:${port}`);

    });

}

export const reqHandler = createNodeRequestHandler(server);

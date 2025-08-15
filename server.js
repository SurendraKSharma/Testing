const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = path.extname(filePath);
    let contentType = 'text/html';
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code == 'ENOENT') {
                res.writeHead(404);
                res.end('404 Not Found');
            } else {
                res.writeHead(500);
                res.end('Sorry, check with the site admin for error: ' + err.code + ' ..\n');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

const wss = new WebSocket.Server({ server });

let waitingUser = null;
const pairs = new Map();

wss.on('connection', (ws) => {
    if (waitingUser) {
        pairs.set(waitingUser, ws);
        pairs.set(ws, waitingUser);

        waitingUser.send(JSON.stringify({ type: 'connected' }));
        ws.send(JSON.stringify({ type: 'connected' }));

        waitingUser = null;
    } else {
        waitingUser = ws;
        ws.send(JSON.stringify({ type: 'waiting' }));
    }

    ws.on('message', (message) => {
        const partner = pairs.get(ws);
        if (partner) {
            partner.send(message.toString());
        }
    });

    ws.on('close', () => {
        const partner = pairs.get(ws);
        if (partner) {
            partner.send(JSON.stringify({ type: 'disconnected' }));
            pairs.delete(ws);
            pairs.delete(partner);
        } else if (ws === waitingUser) {
            waitingUser = null;
        }
    });
});

server.listen(8080, () => {
    console.log('Server is listening on port 8080');
});

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {

    
    if (req.url === '/' && req.method === 'GET') {

        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error loading page");
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }

    
    else if (req.url === '/readPets' && req.method === 'GET') {

        fs.readFile(path.join(__dirname, 'pets.json'), 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Error reading pets file");
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);
        });
    }

    
    else if (req.url === '/addPet' && req.method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const newPet = JSON.parse(body);

            fs.readFile(path.join(__dirname, 'pets.json'), 'utf8', (err, data) => {

                let pets = JSON.parse(data);
                pets.push(newPet);

                fs.writeFile(
                    path.join(__dirname, 'pets.json'),
                    JSON.stringify(pets, null, 2),
                    err => {
                        if (err) {
                            res.writeHead(500);
                            return res.end("Error writing file");
                        }

                        res.writeHead(200);
                        res.end("Pet Added Successfully");
                    }
                );
            });
        });
    }
     else {
        res.writeHead(404);
        res.end("Route Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Pet Care Server running at http://localhost:${PORT}`);
});
 
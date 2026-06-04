import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log(__dirname);

app.use(express.static("public"));

app.get('/home', (_, res) => {
    res.sendFile(__dirname + "/home.html");
});

app.get('/about', (_, res) => {
    res.sendFile(__dirname + "/about.html");
});

app.get('/contact', (_, res) => {
    res.sendFile(__dirname + "/contact.html");
});

app.listen(port, () => {
    console.log(`App is running on port ${port}`);
})
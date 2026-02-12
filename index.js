const express = require('express');
const { Vigenere } = require('caesar-salad');
const app = express();
const port = 8000;

const password = 'password';

app.get('/encode/:text', (req, res) => {
    const text = req.params.text;
    const cipher = Vigenere.Cipher(password).crypt(text);
    res.send(cipher);
});

app.get('/decode/:text', (req, res) => {
    const text = req.params.text;
    const plain = Vigenere.Decipher(password).crypt(text);
    res.send(plain);
});

app.get('/:echo', (req, res) => {
    res.send(req.params.echo);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
const express = require('express');
const bodyParser = require('body-parser');
const mahasiswaController = require('./controllers/mahasiswaController');
const logging = require(`./middleware/logging`);
const app = express();

const PORT = 3000;

app.use(logging);
app.use(bodyParser.json());


// Endpoint untuk mahasiswa
app.use('/mahasiswa', mahasiswaController);

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
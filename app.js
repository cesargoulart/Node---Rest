const express = require('express');

const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

require('dotenv/config');

//Midleware
app.use(cors());

app.use(bodyParser.json());

//Importar Routes
const postRoute = require('./routes/post');

app.use('/post', postRoute)


app.get('/', (req, res) => {
    res.send ('We are on home')
})

mongoose.connect(process.env.DB_CONNECTION)
    .then(() => console.log('conectado'))
    .catch(err => console.error('Erro ao ligar ao MongoDB:', err.message));

//

//() => console.log('esta conectado caralho');
    


app.listen(3000);

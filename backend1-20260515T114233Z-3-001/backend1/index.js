import express from 'express';
import mongodb from 'mongodb';
import config from './data';

const app = express();
const PORT = 4000;
const client = mongodb.MongoClient;

client.connect(config.DB, { useUnifiedTopology: true }, (err, db) => { 
    if(err) {
        console.log('la connexion à la base de données a échoué!');
    }
    else {
        console.log('connecté!!')
    }
});

app.get('/', (req, res) => {
    res.json("J'aime docker!");
});

app.listen(PORT, () => {
    console.log('le serveur est en cours d\'exécution sur le port:',PORT);
});
import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';
import routes from './src/routes/crmRoutes';

const app = express();
const PORT = 4000;

// mongoose connection
mongoose.Promise = global.Promise;
mongoose.connect('mongodb://mongo:27017/crm', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// bodyparser setup
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

routes(app);

// serving static files
app.use(express.static('public'));

app.get('/', (req, res) =>
    res.send(`le serveur est en cours d'exécution sur le port ${PORT}`)
);

app.listen(PORT, () =>
    console.log(`le serveur est en cours d'exécution sur le port ${PORT}`)
);
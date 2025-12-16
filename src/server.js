import dotenv from 'dotenv';
import app from './app.js';
import mongoose from 'mongoose';

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log(' Connecté à MongoDB');

    app.listen(PORT, () => {
      console.log(` Le serveur démarre sur le port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(' Erreur de connexion à MongoDB:', error.message);
    process.exit(1);
  });

import app from './app.js';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mocksdb';

// Conectar a MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(` Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(' Error al conectar a MongoDB:', err);
  });
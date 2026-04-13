import { app } from './app.js';
import { testDbConnection } from './config/db.js';
import { env } from './config/env.js';

const startServer = async () => {
  try {
    await testDbConnection();
    console.log('Conexion MySQL verificada');

    app.listen(env.port,'0.0.0.0', () => {
      console.log(`Backend escuchando en http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('DETALLE DEL ERROR:', error);
    process.exit(1);
  }
};

startServer();

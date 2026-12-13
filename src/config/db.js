import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDB = async () => {
  if (!env.mongoUrl) {
    throw new Error('Falta la variable de entorno MONGO_URL');
  }
  await mongoose.connect(env.mongoUrl);
  console.log('Conectado a MongoDB');
};

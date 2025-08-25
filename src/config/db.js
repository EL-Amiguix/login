import mongoose from 'mongoose';


// Función para conectar con la base de datos MongoDB
export async function connectDB(uri) {
try {
await mongoose.connect(uri);
console.log('✅ Conectado a MongoDB');
} catch (error) {
console.error('❌ Error de conexión a MongoDB:', error.message);
throw error; // lanzamos el error para manejarlo en server.js
}
}
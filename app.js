import express from 'express';
import userRoutes from './routes/userRoutes.js';

const app = express();
app.use(express.json());

app.use('/usuarios', userRoutes);

app.use((req, res) => res.status(404).json({ error: 'No encontrado' }));

app.listen(3000, () => console.log('Servidor MVC corriendo en http://localhost:3000'));

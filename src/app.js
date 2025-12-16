import express from 'express';
import cors from 'cors';
import usersRoutes from './routes/users.routes.js';
import transactionsRoutes from './routes/transactions.routes.js';
import errorMiddleware from './middleware/error.middlewares.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    message: ' Bienvenue sur Test easytransfer API',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      transactions: '/api/transactions'
    }
  });
});

app.use('/api/users', usersRoutes);
app.use('/api/transactions', transactionsRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route non trouvée'
  });
});

app.use(errorMiddleware);

export default app;
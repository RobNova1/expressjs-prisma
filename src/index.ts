import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
app.use(express.json());

// Houses endpoint
app.get('/api/houses', async (req: Request, res: Response) => {
  try {
    const houses = await prisma.house.findMany();
    res.json(houses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Root
app.get('/', (req: Request, res: Response) => {
  res.send(`<h1>Harvey Houses API</h1><p>GET /api/houses</p>`);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

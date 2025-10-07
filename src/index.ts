import express, { Request, Response } from 'express';
import apiRoutes from './routes/index';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (_req: Request, res: Response)=>{
    res.json({
        message: 'API Express REST'
    })
})

app.get('/helloworld', (_req: Request, res: Response)=>{
    res.json({
        message: 'Hello world !'
    })
})

app.use('/api', apiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
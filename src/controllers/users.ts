import { Request, Response } from 'express';


const getAll = async (_req: Request, res: Response)=> {
  try {
    return res.status(200).json({ success: true, message: 'route users' });
} catch (error: unknown) {
    const err = error as Error;
    return res.status(400).json({ success: false, message: err.message });
}  
};

export default{
    getAll
}
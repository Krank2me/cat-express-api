import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET no definido en el entorno');
}

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }
  const token = authHeader.split(' ')[1];

  try {
    if (token) {
        const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
        // @ts-ignore
        req.userId = decoded && typeof decoded === 'object' ? decoded.userId : undefined;
        next();

    }
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

export { authMiddleware };


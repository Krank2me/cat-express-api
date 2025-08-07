import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET no definido en el entorno');
}
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }
    const token = authHeader.split(' ')[1];
    if (!JWT_SECRET) {
        return res.status(500).json({ message: 'JWT_SECRET no definido en el entorno' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        // @ts-ignore
        req.userId = decoded && typeof decoded === 'object' ? decoded.userId : undefined;
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Token inválido' });
    }
};
export { authMiddleware };
//# sourceMappingURL=authMiddleware.js.map
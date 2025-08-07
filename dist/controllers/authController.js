import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ message: 'Usuario o email ya registrados' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'Usuario registrado correctamente' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error en el registro', error });
    }
};
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Usuario no encontrado' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Contraseña incorrecta' });
        }
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token });
    }
    catch (error) {
        res.status(500).json({ message: 'Error en el login', error });
    }
};
const me = async (req, res) => {
    try {
        // @ts-ignore
        const userId = req.userId;
        const user = await User.findById(userId).select('-password');
        if (!user)
            return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ message: 'Error al obtener usuario', error });
    }
};
export { register, login, me };
//# sourceMappingURL=authController.js.map
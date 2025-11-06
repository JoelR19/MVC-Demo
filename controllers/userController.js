import { UserModel } from '../models/userModel.js';

export const userController = {
  list: (req, res) => {
    const all = UserModel.findAll();
    res.json(all);
  },

  create: (req, res) => {
    const { username, name } = req.body;
    if (!username || !name) return res.status(400).json({ error: 'Faltan campos' });

    if (UserModel.findByUsername(username)) {
      return res.status(409).json({ error: 'Usuario ya existe' });
    }

    const newUser = UserModel.create({ username, name });
    res.status(201).json(newUser);
  }
};

import bcrypt from 'bcryptjs';
import * as repo from '../services/user.repository.js';

const getProfile = (req, res) => {
  const { _id, username, email, name, phone, avatarUrl } = req.user;
  res.json({ id: _id, username, email, name, phone, avatarUrl });
};

const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatarUrl } = req.body;
    const user = await repo.updateById(req.user._id, { name, phone, avatarUrl });
    res.json({ id: user._id, username: user.username, email: user.email, name: user.name, phone: user.phone, avatarUrl: user.avatarUrl });
  } catch (err) {
    next(err);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await repo.findById(req.user._id);
    const isMatch = await user.matchPassword(oldPassword);
    if (!isMatch) return res.status(400).json({ message: 'Old password is incorrect' });

    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await repo.save(user);

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    next(err);
  }
};

export { getProfile, updateProfile, changePassword };

import User from '../models/user.model.js';

const findByEmailOrUsername = (email, username) =>
  User.findOne({ $or: [{ email }, { username }] });

const findByEmail = (email) => User.findOne({ email });

const findById = (id) => User.findById(id);

const create = (data) => User.create(data);

const updateById = (id, data) =>
  User.findByIdAndUpdate(id, data, { new: true, runValidators: true }).select('-passwordHash');

const save = (user) => user.save();

export { findByEmailOrUsername, findByEmail, findById, create, updateById, save };

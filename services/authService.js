const User = require('../models/User');
const bcrypt = require('bcryptjs');

const registerUser = async ({ name, email, password, role } = {}) => {
  // Validate input early to avoid destructuring errors and give clearer messages
  if (!name || !email || !password) {
    throw new Error('Name, email and password are required');
  }

  const userExists = await User.findOne({ email });
  if (userExists) throw new Error('User already exists');

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({ name, email, password: hashedPassword, role });
  return user;
};

const loginUser = async ({ email, password } = {}) => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid credentials');

  return user;
};

module.exports = { registerUser, loginUser };

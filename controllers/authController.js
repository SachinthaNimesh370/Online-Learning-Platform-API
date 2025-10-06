const { registerUser, loginUser } = require('../services/authService');
const generateToken = require('../utils/generateToken');

const register = async (req, res) => {
  // Lightweight logging to help debug unexpected 403 responses
  console.log('[authController] register called', {
    path: req.path,
    method: req.method,
    hasAuthHeader: !!(req.headers && req.headers.authorization),
    bodyRole: req.body && req.body.role
  });

  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user)
    });
  } catch (error) {
    console.error('[authController] register error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  console.log('[authController] login called', {
    path: req.path,
    method: req.method,
    hasAuthHeader: !!(req.headers && req.headers.authorization)
  });

  try {
    const user = await loginUser(req.body);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user)
    });
  } catch (error) {
    console.error('[authController] login error:', error.message);
    res.status(401).json({ message: error.message });
  }
};

module.exports = { register, login };

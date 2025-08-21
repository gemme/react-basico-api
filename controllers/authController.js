const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

// Login
exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
};

// Logout (client-side: remove token)
exports.logout = (req, res) => {
  res.json({ message: 'Logout successful (remove token client-side)' });
};


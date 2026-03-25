const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const storage = require('../utils/memoryStorage');

const register = async (req, res) => {
  try {
    const { username, password, email, phone, address } = req.body;

    const existingUser = storage.findUserByUsername(username);

    if (existingUser) {
      return res.status(400).json({ message: '用户名或邮箱已存在' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = storage.createUser({
      username,
      password: hashedPassword,
      email,
      phone,
      address
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: '注册成功',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = storage.findUserByUsername(username);
    if (!user) {
      return res.status(400).json({ message: '用户名或密码错误' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: '用户名或密码错误' });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: '登录成功',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = storage.findUserById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

module.exports = {
  register,
  login,
  getProfile
};
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserRepository = require("../repositories/UserRepository");

const SECRET = process.env.JWT_SECRET || "dev_secret_key";

module.exports = {
  async register(req, res) {
    const { email, password } = req.body;

    const existing = await UserRepository.findByEmail(email);
    if (existing) return res.status(400).json({ error: "Email already taken" });

    const hash = await bcrypt.hash(password, 10);
    await UserRepository.createUser(email, hash);

    res.json({ success: true });
  },

  async login(req, res) {
    const { email, password } = req.body;

    const user = await UserRepository.findByEmail(email);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "7d" });

    res.json({ token });
  },

  async profile(req, res) {
    const user = await UserRepository.findById(req.userId);
    res.json(user);
  }
};

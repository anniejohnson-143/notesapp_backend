const User = require("../models/User");

// Register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = new User({ name, email, password });
    await user.save();

    res.json({ message: "User registered" });
  } catch (err) {
    res.json({ error: "Registration failed" });
  }
};

// Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });
    if (!user) return res.json({ error: "Invalid credentials" });

    res.json({
      message: "Login success",
      token: user._id,
      name: user.name,
    });
  } catch (err) {
    res.json({ error: "Login failed" });
  }
};

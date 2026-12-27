const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = [
  "http://localhost:3000",
  "https://project-11-login.vercel.app",
  "https://frontend-rho-orcin-14.vercel.app"
];
app.use(cors({
  origin: allowedOrigins,
  methods:["GET", "POST","OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

const mockUser = {
  email: "madhumitha120298@gmail.com",
  password: "123456",
  name: "Madhumitha"
};

app.get("/", (req, res) => {
  res.send("Login Backend API is Running Successfully!");
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required."
    });
  }

  const enteredEmail = email.trim().toLowerCase();
  if (
    enteredEmail === mockUser.email.trim().toLowerCase() &&
    password === mockUser.password
  ) {
    return res.status(200).json({
      success: true,
      message: "Login successful!",
      user: {
        name: mockUser.name,
        email: mockUser.email
      }
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password."
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
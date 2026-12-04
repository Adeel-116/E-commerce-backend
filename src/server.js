const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const router = require("./routes");
const { errorHandler } = require("./middleware/errorHandler");
const cookieParser = require("cookie-parser");

const app = express();
app.set("trust proxy", 1);

app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001", "https://www.zaryastyle.com", "https://zaryastyle.com", "https://zarya-style.netlify.app", "https://zarya-style-react.vercel.app", "https://zarya-react-1mfg99r5p-adeel-116s-projects.vercel.app", "https://zarya-dashboard.vercel.app"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "x-guest-id", "x-admin-refresh-token"],
  exposedHeaders: ["x-guest-id"],
}));

app.use(express.json());
app.use(cookieParser());

app.use(async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch {
    res.status(500).json({ success: false, message: "Database connection error" });
  }
});

app.use("/", router);
app.use(errorHandler);

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 8000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;

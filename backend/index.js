require("dotenv").config();
const express = require("express");
const router = express.Router();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const app = express();

const corsOptions = require("./config/corsOptions");
const knex = require("./config/knex");

// Routes
const userRoutes = require("./routes/user");
const sessionRoutes = require("./routes/session");
const registerRoutes = require("./routes/register");
const requestRoutes = require("./routes/request");
const roommateRoutes = require("./routes/roommate");
const avatarRoutes = require("./routes/avatar");

// Middleware
const createModels = require("./middleware/createModels");
const { logger } = require("./middleware/logEvents");
const errorHandler = require("./middleware/errorHandler");
const verifyJWT = require("./middleware/verifyJWT");
const credentials = require("./middleware/credentials");



// ✅ Middlewares
app.use(createModels);
app.use(logger);
app.use(express.json());
app.use(cookieParser());
app.use(credentials);
app.use(cors(corsOptions));


const PORT = process.env.PORT || 8000;

// ✅ Database connection test
knex.raw("SELECT 1+1 AS result")
  .then(() => console.log("Database connected successfully!"))
  .catch((err) => console.error("Database connection failed:", err.message));


// ✅ Serve static files (local avatar uploads)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Routes
app.use("/session", sessionRoutes);
app.use("/register", registerRoutes);
app.use("/user", verifyJWT, userRoutes);
app.use("/request", verifyJWT, requestRoutes);
app.use("/roommate", verifyJWT, roommateRoutes);
app.use("/avatar", verifyJWT, avatarRoutes);

// ✅ Health check
app.get("/", (req, res) => {
  res.status(200).send("✅ Server is running and healthy!");
});

// ✅ Error handler (always last)
app.use(errorHandler);

// ✅ Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});

module.exports = server;

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");

// Import Routers
const userRouter = require("./routes/user");
const proxyRouter = require("./routes/proxy");
const adminRouter = require("./routes/admin");
const blogRouter = require("./routes/blog");
const toolsRouter = require("./routes/tools");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

// Connect to DB
mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true });

// API routes
app.use("/api/user", userRouter);
app.use("/api/proxy", proxyRouter);
app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);
app.use("/api/tools", toolsRouter);

// Health Check
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(process.env.PORT || 5000, () => {
  console.log("Kryptek Proxy’s server started on port " + (process.env.PORT || 5000));
});
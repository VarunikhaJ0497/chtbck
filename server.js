const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

const app = express();

// CORS (Axios + Cookies/JWT safe)
app.use(cors({
  origin: "https://chtclient-h1zi.vercel.app",
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/user"));

// HTTP + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "https://chtclient-h1zi.vercel.app",
    methods: ["GET", "POST"]
  }
});

// Socket handler
require("./socket")(io);

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running on ${PORT}`)
);

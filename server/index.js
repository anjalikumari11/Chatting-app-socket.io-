require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const userRoutes = require("./routes/userRoutes");
const requestRoutes = require("./routes/requestRoutes");
const chatsRoutes = require("./routes/chatsRoutes");
const msgRoutes = require("./routes/msgRoutes");
const { initlizeSocket } = require("./config/socket");

const app = express();
const server = http.createServer(app);
initlizeSocket(server);

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/user', userRoutes);
app.use('/req', requestRoutes);
app.use('/chats', chatsRoutes);
app.use('/msg',msgRoutes);

server.listen(PORT, () => {
  console.log(`server is running on PORT: ${PORT}`);
})
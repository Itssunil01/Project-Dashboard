const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const authMiddleware = require("./middleware/middleware");
const roleMiddleware = require("./middleware/rolemiddleware");
const http = require("http");
const { Server } = require("socket.io");





const prisma = new PrismaClient();
const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

app.use(express.json());
app.use(cors());


// LOGIN 
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  //  IMPORTANT CHANGE
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "secret"
  );

  res.json({ user, token });
});


// CREATE TASK 
app.post("/api/tasks", authMiddleware, async (req, res) => {
  const { title } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      status: "TODO",
      assignedTo: req.user.id,
    },
  });

  res.json(task);
});


//  GET TASKS 
app.get("/api/tasks", authMiddleware, async (req, res) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  console.log("BODY:", req.body);

  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    console.log("Missing fields ");
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log("User already exists ");
      return res.status(400).json({ message: "User already exists" });
    }

    const bcrypt = require("bcrypt");
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    console.log("User created");

    res.json({ message: "User created", user });

  } catch (err) {
    console.log("ERROR:", err); 
    res.status(500).json({ message: "Server error" });
  }
});

app.post(
  "/api/tasks",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  async (req, res) => {
    const { title, assignedTo } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        status: "TODO",
        assignedTo,
      },
    });

    io.emit("taskCreated", task);

    res.json(task);
  }
);

app.delete(
  "/api/tasks/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  async (req, res) => {
    try {
      await prisma.task.delete({
        where: { id: req.params.id },
      });

      res.json({ message: "Task deleted" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Delete failed" });
    }
  }
);

//  UPDATE TASK
app.patch("/api/tasks/:id", authMiddleware, async (req, res) => {
  const { status } = req.body;

  const task = await prisma.task.update({
    where: { id: req.params.id },
    data: { status },
  });

  res.json(task);
});

server.listen(5000, () => console.log("Server running "));
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { prisma } = require("../config/prisma");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_TOKEN, {
    expiresIn: "7d"  
  });
};

// REGISTER
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await prisma.user.findUnique({
      where: { email }
    });
    
    if (exist) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    return res.status(201).json({
      message: "User registered successfully",
      user,
      token: generateToken(user.id)
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(404).json("User Not Found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json("Invalid Password!");
    }

    return res.json({
      message: "Login successfully",
      user:{
        id:user.id,
        name:user.name,
        email:user.email
      },
      token: generateToken(user.id)
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json("Server Error");
  }
};

// fetch user by email
const UserByEmail = async (req,res) => {
try {
  const {email} = req.body;
  const user = await prisma.user.findFirst({
    where: { email }
  });

  res.json(user);
} catch (error) {
  res.json(error);
}
}

const userById = async (req,res) => {
  try {
    const {id} = req.body;
    const user = await prisma.user.findFirst({
      where:{
        id:id
      }
    })
  res.json(user);
  } catch (error) {
  res.json(error);
  }
}

module.exports = { register, login, UserByEmail,userById };

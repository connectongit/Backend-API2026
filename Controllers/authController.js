const UserModel = require("../Models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

class authController {
  static login = async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      // generate JWT
      const token = jwt.sign(
        { userId: user._id, role: user.role },
        "your_jwt_secret_key",
        { expiresIn: "1d" },
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: false, // production me true
        sameSite: "lax",
      });

      // Success response
      res.status(200).json({
        message: "Login successful",
        token: token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  //register

  static register = async (req, res) => {
    try {
      const { name, email, password } = req.body;
      // validation
      if (!name || !email || !password) {
        return res.status(400).json({
          message: "All fields are required",
        });
      }

      // check user already exists
      const userExist = await UserModel.findOne({ email });
      if (userExist) {
        return res.status(409).json({
          message: "Email already registered",
        });
      }

      // Password HAshing
      const hashedPassword = await bcrypt.hash(password, 10);

      // Save User
      const user = new UserModel({
        name,
        email,
        password: hashedPassword,
      });

      await user.save();

      // Success response
      res.status(201).json({
        message: "Register success",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Internal Server Error",
      });
    }
  };
}
module.exports = authController;

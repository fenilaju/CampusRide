import User from "../models/User.js";
import Route from "../models/Route.js";
import bcrypt from "bcryptjs";

export const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      assignedRoute,
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    if (assignedRoute) {
      const route = await Route.findById(assignedRoute);

      if (!route) {
        return res.status(400).json({
          success: false,
          message: "Assigned route not found",
        });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      assignedRoute:
        role === "student" && assignedRoute
          ? assignedRoute
          : null,
    });

    const populatedUser = await User.findById(user._id)
      .select("-password")
      .populate(
        "assignedRoute",
        "routeName routeNumber startPoint endPoint stops status"
      );

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: populatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalDrivers = await User.countDocuments({
      role: "driver",
    });

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const totalUsers = await User.countDocuments();

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalDrivers,
        totalAdmins,
        totalUsers,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const { role } = req.query;

    const filter = {};

    if (role) {
      filter.role = role;
    }

    const users = await User.find(filter)
      .select("-password")
      .populate(
        "assignedRoute",
        "routeName routeNumber startPoint endPoint stops status"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      password,
      role,
      assignedRoute,
    } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (email && email !== user.email) {
      const existingUser = await User.findOne({
        email,
        _id: { $ne: id },
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }

      user.email = email.trim();
    }

    if (name) {
      user.name = name.trim();
    }

    if (role) {
      user.role = role;
    }

    if (user.role === "student") {
      if (assignedRoute) {
        const route = await Route.findById(assignedRoute);

        if (!route) {
          return res.status(400).json({
            success: false,
            message: "Assigned route not found",
          });
        }

        user.assignedRoute = assignedRoute;
      } else {
        user.assignedRoute = null;
      }
    } else {
      user.assignedRoute = null;
    }

    if (password && password.trim()) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    const updatedUser = await User.findById(user._id)
      .select("-password")
      .populate(
        "assignedRoute",
        "routeName routeNumber startPoint endPoint stops status"
      );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
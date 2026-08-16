import Route from "../models/Route.js";
import Bus from "../models/Bus.js";
export const createRoute = async (req, res) => {
  try {
    const {
      routeName,
      routeNumber,
      startPoint,
      endPoint,
      stops,
      status,
    } = req.body;

    const existingRoute = await Route.findOne({ routeNumber });

    if (existingRoute) {
      return res.status(400).json({
        success: false,
        message: "Route already exists",
      });
    }

    const route = await Route.create({
      routeName,
      routeNumber,
      startPoint,
      endPoint,
      stops: stops || [],
      status: status || "active",
    });

    res.status(201).json({
      success: true,
      message: "Route created successfully",
      route,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRoutes = async (req, res) => {
  try {
    const routes = await Route.find();

    res.status(200).json({
      success: true,
      routes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRouteStats = async (req, res) => {
  try {
    const totalRoutes = await Route.countDocuments();

    const activeRoutes = await Route.countDocuments({
      status: "active",
    });

    const inactiveRoutes = await Route.countDocuments({
      status: "inactive",
    });

    res.status(200).json({
      success: true,
      stats: {
        totalRoutes,
        activeRoutes,
        inactiveRoutes,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateRoute = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      routeName,
      routeNumber,
      startPoint,
      endPoint,
      stops,
      status,
    } = req.body;

    const route = await Route.findByIdAndUpdate(
      id,
      {
        routeName,
        routeNumber,
        startPoint,
        endPoint,
        stops: stops || [],
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!route) {
      return res.status(404).json({
        success: false,
        message: "Route not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Route updated successfully",
      route,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteRoute = async (req, res) => {
  try {
    const { id } = req.params;

    const route = await Route.findById(id);

    if (!route) {
      return res.status(404).json({
        success: false,
        message: "Route not found",
      });
    }
const assignedBus = await Bus.findOne({
  route: id,
});

if (assignedBus) {
  return res.status(400).json({
    success: false,
    message: `Cannot delete route. It is assigned to bus ${assignedBus.busNumber}.`,
  });
}
    await Route.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Route deleted successfully",
    });
  } catch (error) {
    console.error("Delete route error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete route",
      error: error.message,
    });
  }
};


import Bus from "../models/Bus.js";
import Trip from "../models/Trip.js";

export const createBus = async (req, res) => {
  try {
    const { busNumber, driver, route } = req.body;

    if (!busNumber) {
      return res.status(400).json({
        success: false,
        message: "Bus number is required.",
      });
    }

    const existingBus = await Bus.findOne({ busNumber });

    if (existingBus) {
      return res.status(400).json({
        success: false,
        message: "Bus number already exists.",
      });
    }

    const bus = await Bus.create({
      busNumber,
      driver: driver || null,
      route: route || null,
      status: "inactive",
    });

    const populatedBus = await Bus.findById(bus._id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(201).json({
      success: true,
      message: "Bus created successfully.",
      bus: populatedBus,
    });
  } catch (error) {
    console.error("Create bus error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create bus.",
      error: error.message,
    });
  }
};

export const getBuses = async (req, res) => {
  try {
    const { driver, route, status } = req.query;

    const filter = {};

    if (driver) {
      filter.driver = driver;
    }

    if (route) {
      filter.route = route;
    }

    if (status) {
      filter.status = status;
    }

    const buses = await Bus.find(filter)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      buses,
    });
  } catch (error) {
    console.error("Get buses error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch buses.",
      error: error.message,
    });
  }
};

export const getBusStats = async (req, res) => {
  try {
    const totalBuses = await Bus.countDocuments();

    const activeBuses = await Bus.countDocuments({
      status: "active",
    });

    const inactiveBuses = await Bus.countDocuments({
      status: "inactive",
    });

    const maintenanceBuses = await Bus.countDocuments({
      status: "maintenance",
    });

    res.status(200).json({
      success: true,
      stats: {
        totalBuses,
        activeBuses,
        inactiveBuses,
        maintenanceBuses,
      },
    });
  } catch (error) {
    console.error("Get bus stats error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch bus statistics.",
      error: error.message,
    });
  }
};

export const updateBus = async (req, res) => {
  try {
    const { id } = req.params;
    const { busNumber, driver, route, status } = req.body;

    const bus = await Bus.findById(id);

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found.",
      });
    }

    if (busNumber && busNumber !== bus.busNumber) {
      const existingBus = await Bus.findOne({
        busNumber,
        _id: { $ne: id },
      });

      if (existingBus) {
        return res.status(400).json({
          success: false,
          message: "Bus number already exists.",
        });
      }

      bus.busNumber = busNumber;
    }

    if (driver !== undefined) {
      bus.driver = driver || null;
    }

    if (route !== undefined) {
      bus.route = route || null;
    }

    if (status !== undefined) {
      bus.status = status;
    }

    await bus.save();

    const updatedBus = await Bus.findById(bus._id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(200).json({
      success: true,
      message: "Bus updated successfully.",
      bus: updatedBus,
    });
  } catch (error) {
    console.error("Update bus error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update bus.",
      error: error.message,
    });
  }
};

export const deleteBus = async (req, res) => {
  try {
    const { id } = req.params;

    const bus = await Bus.findById(id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found.",
      });
    }

    if (bus.driver) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete bus. It is assigned to driver ${bus.driver.name}.`,
      });
    }

    if (bus.route) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete bus. It is assigned to route ${bus.route.routeNumber}.`,
      });
    }

    await Bus.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Bus deleted successfully.",
    });
  } catch (error) {
    console.error("Delete bus error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete bus.",
      error: error.message,
    });
  }
};

/* -----------------------------------------
   UPDATE BUS CURRENT LOCATION
------------------------------------------ */

export const updateBusLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const { latitude, longitude } = req.body;

    if (
      latitude === undefined ||
      longitude === undefined ||
      latitude === null ||
      longitude === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude are required.",
      });
    }

    const parsedLatitude = Number(latitude);
    const parsedLongitude = Number(longitude);

    if (
      Number.isNaN(parsedLatitude) ||
      Number.isNaN(parsedLongitude)
    ) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude must be valid numbers.",
      });
    }

    if (parsedLatitude < -90 || parsedLatitude > 90) {
      return res.status(400).json({
        success: false,
        message: "Invalid latitude.",
      });
    }

    if (parsedLongitude < -180 || parsedLongitude > 180) {
      return res.status(400).json({
        success: false,
        message: "Invalid longitude.",
      });
    }

    const bus = await Bus.findById(id);

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found.",
      });
    }

    bus.currentLocation = {
      latitude: parsedLatitude,
      longitude: parsedLongitude,
    };

    await bus.save();

    const updatedBus = await Bus.findById(bus._id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(200).json({
      success: true,
      message: "Bus location updated successfully.",
      bus: updatedBus,
    });
  } catch (error) {
    console.error("Update bus location error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update bus location.",
      error: error.message,
    });
  }
};

/* -----------------------------------------
   START TRIP
------------------------------------------ */

export const startTrip = async (req, res) => {
  try {
    const { id } = req.params;

    const bus = await Bus.findById(id);

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found.",
      });
    }

    if (bus.status === "maintenance") {
      return res.status(400).json({
        success: false,
        message:
          "Trip cannot be started while the bus is under maintenance.",
      });
    }

    if (!bus.driver) {
      return res.status(400).json({
        success: false,
        message:
          "Trip cannot be started because no driver is assigned to this bus.",
      });
    }

    if (!bus.route) {
      return res.status(400).json({
        success: false,
        message:
          "Trip cannot be started because no route is assigned to this bus.",
      });
    }

    if (bus.status === "active") {
      return res.status(400).json({
        success: false,
        message: "Trip is already active.",
      });
    }

    const existingTrip = await Trip.findOne({
      bus: bus._id,
      status: "ongoing",
    });

    if (existingTrip) {
      return res.status(400).json({
        success: false,
        message: "An ongoing trip already exists for this bus.",
      });
    }

    const trip = await Trip.create({
      bus: bus._id,
      driver: bus.driver,
      route: bus.route,
      startTime: new Date(),
      status: "ongoing",
    });

    bus.status = "active";

    await bus.save();

    const updatedBus = await Bus.findById(bus._id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(200).json({
      success: true,
      message: "Trip started successfully.",
      trip,
      bus: updatedBus,
    });
  } catch (error) {
    console.error("Start trip error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to start trip.",
      error: error.message,
    });
  }
};

/* -----------------------------------------
   END TRIP
------------------------------------------ */

export const endTrip = async (req, res) => {
  try {
    const { id } = req.params;

    const bus = await Bus.findById(id);

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found.",
      });
    }

    const ongoingTrip = await Trip.findOne({
      bus: bus._id,
      status: "ongoing",
    });

    if (!ongoingTrip) {
      return res.status(400).json({
        success: false,
        message: "No ongoing trip found for this bus.",
      });
    }

    ongoingTrip.endTime = new Date();
    ongoingTrip.status = "completed";

    await ongoingTrip.save();

    bus.status = "inactive";

    await bus.save();

    const updatedBus = await Bus.findById(bus._id)
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(200).json({
      success: true,
      message: "Trip ended successfully.",
      trip: ongoingTrip,
      bus: updatedBus,
    });
  } catch (error) {
    console.error("End trip error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to end trip.",
      error: error.message,
    });
  }
};
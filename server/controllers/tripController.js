import Trip from "../models/Trip.js";
import Bus from "../models/Bus.js";

/* -----------------------------------------
   START TRIP
------------------------------------------ */

export const startTrip = async (req, res) => {
  try {
    const { busId, driverId, routeId } = req.body;

    if (!busId || !driverId || !routeId) {
      return res.status(400).json({
        success: false,
        message: "Bus, driver and route are required.",
      });
    }

    const bus = await Bus.findById(busId);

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

    const existingTrip = await Trip.findOne({
      bus: busId,
      status: "ongoing",
    });

    if (existingTrip) {
      return res.status(400).json({
        success: false,
        message: "This bus already has an ongoing trip.",
      });
    }

    const trip = await Trip.create({
      bus: busId,
      driver: driverId,
      route: routeId,
      startTime: new Date(),
      status: "ongoing",
    });

    bus.status = "active";
    await bus.save();

    const populatedTrip = await Trip.findById(trip._id)
      .populate("bus", "busNumber status")
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(201).json({
      success: true,
      message: "Trip started successfully.",
      trip: populatedTrip,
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
    const { tripId } = req.params;

    const trip = await Trip.findById(tripId);

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found.",
      });
    }

    if (trip.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "This trip is already completed.",
      });
    }

    trip.endTime = new Date();
    trip.status = "completed";

    await trip.save();

    const bus = await Bus.findById(trip.bus);

    if (bus) {
      bus.status = "inactive";
      await bus.save();
    }

    const populatedTrip = await Trip.findById(trip._id)
      .populate("bus", "busNumber status")
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    res.status(200).json({
      success: true,
      message: "Trip ended successfully.",
      trip: populatedTrip,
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

/* -----------------------------------------
   GET ALL TRIPS
------------------------------------------ */

export const getTrips = async (req, res) => {
  try {
    const { driver, bus, route, status } = req.query;

    const filter = {};

    if (driver) {
      filter.driver = driver;
    }

    if (bus) {
      filter.bus = bus;
    }

    if (route) {
      filter.route = route;
    }

    if (status) {
      filter.status = status;
    }

    const trips = await Trip.find(filter)
      .populate("bus", "busNumber status")
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      trips,
    });
  } catch (error) {
    console.error("Get trips error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trips.",
      error: error.message,
    });
  }
};

/* -----------------------------------------
   GET SINGLE TRIP
------------------------------------------ */

export const getTripById = async (req, res) => {
  try {
    const { id } = req.params;

    const trip = await Trip.findById(id)
      .populate("bus", "busNumber status")
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found.",
      });
    }

    res.status(200).json({
      success: true,
      trip,
    });
  } catch (error) {
    console.error("Get trip error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trip.",
      error: error.message,
    });
  }
};
/* -----------------------------------------
   GET ONGOING TRIP
------------------------------------------ */

export const getOngoingTrip = async (req, res) => {
  try {
    const { driver, bus } = req.query;

    const filter = {
      status: "ongoing",
    };

    if (driver) {
      filter.driver = driver;
    }

    if (bus) {
      filter.bus = bus;
    }

    const trip = await Trip.findOne(filter)
      .populate("bus", "busNumber status currentLocation")
      .populate("driver", "name email")
      .populate(
        "route",
        "routeName routeNumber startPoint endPoint stops"
      )
      .sort({ startTime: -1 });

    res.status(200).json({
      success: true,
      trip: trip || null,
    });
  } catch (error) {
    console.error("Get ongoing trip error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch ongoing trip.",
      error: error.message,
    });
  }
};
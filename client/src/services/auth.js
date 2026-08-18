import API_URL from "../utils/api";

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Login connection error:", error);

    return {
      success: false,
      message: "Unable to connect to CampusRide server",
    };
  }
};
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api/users",
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiRequest = async (method, endpoint, data = null) => {
  try {
    const config = {
      method,
      url: endpoint,
    };

    if ((method === "POST" || method === "PUT") && data) {
      config.data = data;
    }

    const response = await API(config);
    return response.data;
  } catch (error) {
    console.error(`Error in ${method} ${endpoint}:`, error);
    throw error;
  }
};

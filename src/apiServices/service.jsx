import axios from "axios";
import constant from "./constant";

const createAxiosInstance = axios.create({
  baseURL: `${constant.appBaseUrl}/api/`,
  headers: {
    "Content-Type": "multipart/form-data",
    // Authorization: token ? `Bearer ${token}` : null,
  },
});

const axiosInstance = axios.create({
  baseURL: `${constant.appBaseUrl}/api/`,
});

axiosInstance.interceptors.request.use(
  (config) => {
    // const token = JSON.parse(localStorage.getItem("authUser"))?.token;
    // if (token) {
    //   config.headers["Authorization"] = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error.response?.data || "Something went wrong")
);
// will define the structure for api's below
export const getAllEmployees = async (filters = {}) => {
  try {
    const response = await axiosInstance.get("/employees", { params: filters });
    return response.data;
  } catch (error) {
    return error;
  }
};

// ✅ Get employee by ID
export const getEmployeeById = async (id) => {
  try {
    const response = await axiosInstance.get(`/employees/${id}`);
    return response.data;
  } catch (error) {
    return error;
  }
};

// ✅ Create new employee
export const addEmployee = async (employee) => {
  try {
    const response = await axiosInstance.post("/employees", employee);
    return response.data;
  } catch (error) {
    return error;
  }
};

// ✅ Update employee by ID
export const updateEmployeeById = async (id, employee) => {
  try {
    const response = await axiosInstance.put(`/employees/${id}`, employee);
    return response.data;
  } catch (error) {
    return error;
  }
};

// ✅ Delete employee by ID
export const deleteEmployeeById = async (id) => {
  try {
    const response = await axiosInstance.delete(`/employees/${id}`);
    return response.data;
  } catch (error) {
    return error;
  }
};
export default axiosInstance;



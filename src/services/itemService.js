import axios from "./axiosInstance";
export const getItems = (filters) => axios.get("/items", { params: filters });

import axios from "./axiosInstance";
export const getCart = () => axios.get("/cart");
export const addToCart = (itemId, quantity) => axios.post("/cart/add", { itemId, quantity });
export const removeFromCart = (itemId) => axios.post("/cart/remove", { itemId });

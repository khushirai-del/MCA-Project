import API from "./api";

export const createBooking = (data) => API.post("/booking", data);
export const getBookings = () => API.get("/booking");
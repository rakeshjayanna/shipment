import axios from "axios";
const API = "http://localhost:8080/shipments";

export const getShipments = () => axios.get(API).then(r => r.data);
export const addShipment = (form) => axios.post(API, form).then(r => r.data);
export const updateShipment = (id, form) => axios.put(`${API}/${id}`, form).then(r => r.data);
export const getByStatus = (status) => axios.get(`${API}/status/${status}`).then(r => r.data);
import axios from "axios";

const api = axios.create({
    baseURL: "https://backend-kmc.siakadpoltekeskmc.ac.id/api/v1",
});

export default api;

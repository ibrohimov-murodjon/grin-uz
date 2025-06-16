import { axiosInstance as axios } from "../lib/axios";

export const createModule = (data) => axios.post("/modules", data);
export const getModuleById = (id) => axios.get(`/modules/${id}`);
export const getAllModules = () => axios.get("/modules/course");

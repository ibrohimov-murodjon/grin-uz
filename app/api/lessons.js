import { axiosInstance as axios } from "../lib/axios";

export const getAllLessons = () => axios.get("/lessons");
export const getLessonById = (id) => axios.get(`/lessons/${id}`);
export const createLesson = (data) => axios.post("/lessons", data);
export const grantNextLessonAccess = (id, data) =>
  axios.patch(`/lessons/${id}`, data);

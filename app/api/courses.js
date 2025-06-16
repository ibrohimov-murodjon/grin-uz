import { axiosInstance as axios } from "../lib/axios";

export const createCourse = (data) => axios.post("/courses", data);
export const updateCourse = (id, data) => axios.patch(`/courses/${id}`, data);
export const deleteCourse = (id) => axios.delete(`/courses/${id}`);
export const getAllCourses = () => axios.get("/courses");
export const getCourseById = (id) => axios.get(`/courses/${id}`);

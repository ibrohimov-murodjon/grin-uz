import { axiosInstance as axios } from "../lib/axios";

export const getAllAdmins = () => axios.get("/users/admins");
export const getAllTeachers = () => axios.get("/users/teachers");
export const getAllStudents = () => axios.get("/users/students");
export const getUserById = (id) => axios.get(`/users/${id}`);
export const getUserFromToken = () => axios.get("/auth");
export const createUser = (data) => axios.post("/auth/register", data);
export const createStudentOrTeacher = (data) => axios.post("/users", data);
export const updateUser = (id, data) => axios.patch(`/users/${id}`, data);
export const deleteUser = (id) => axios.delete(`/users/${id}`);
export const loginUser = (data) => axios.post("/auth/login", data);




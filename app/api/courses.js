import { axiosInstance as axios } from '../lib/axios';

export const createCourse = (data) => axios.post('/courses', data);
export const updateCourse = (id, data) => axios.patch(`/courses/${id}`, data);
export const deleteCourse = (id) => axios.delete(`/courses/${id}`);
export const getAllCourses = async () => {
  const response = await axios.get('/courses/all');
  return response.data;
};
export const getCoursesOfStudent = async () => {
  const response = await axios.get('/courses');
  return response.data;
};
export const getCourseById = async (id) => {
  const response = await axios.get(`/courses/${id}`);

  return response.data;
};

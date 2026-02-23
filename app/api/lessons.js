import { axiosInstance as axios } from '../lib/axios';

export const getAllLessons = () => axios.get('/lessons');
export const getLessonById = async (id) => {
  const response = await axios.get(`/lessons/${id}`);

  return response.data;
};
export const createLesson = (data) => axios.post('/lessons', data);
export const grantNextLessonAccess = (id, data) =>
  axios.patch(`/lessons/${id}`, data);

export const markLessonCompleted = (id) =>
  axios.patch(`/lessons/${id}/complete`);

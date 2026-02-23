import { axiosInstance as axios } from '../lib/axios';

export const createModule = (data) => axios.post('/modules', data);
export const getModuleById = (id) => axios.get(`/modules/${id}`);
export const getAllModules = () => axios.get('/modules/course');
export const getModulesByCourseId = async (id) => {
  const response = await axios.get(`/modules/course/${id}`);

  return response.data;
};

import { axiosInstance as axios } from '../lib/axios';

export const getQuizByLessonId = async (id) => {
  const response = await axios.get(`/quiz/lesson/${id}`);

  return response.data;
};

export const startQuizSession = (data) =>
  axios.post('/quiz/session/start', data);

export const submitAnswer = (data) => axios.post('/quiz/answer', data);

export const submitQuiz = (data) => axios.post('/quiz/submit', data);

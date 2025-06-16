import { axiosInstance as axios } from "../lib/axios";

export const uploadImage = (formData) => axios.post("/files", formData);

export const uploadLessonToKinescope = (formData) =>
  axios.post("https://uploader.kinescope.io/v2/video", formData);

export const deleteFile = (id) => axios.delete(`/files/${id}`);
export const getAllFiles = () => axios.get("/files");

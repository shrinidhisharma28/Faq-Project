import axios from "axios";

const API_URL = "http://localhost:5000/api/faqs";

export const getFAQs = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
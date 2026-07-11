import api from "./api";

export const getMatches = async () => {
  const res = await api.get("/matching/me");
  return res.data;
};
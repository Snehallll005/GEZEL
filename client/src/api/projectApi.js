import api from "./api";

const extractProjects = (responseData) => {
  const payload = responseData?.data || responseData;

  if (Array.isArray(payload)) {
    return payload;
  }

  return payload?.projects || responseData?.projects || [];
};

const extractProject = (responseData) => {
  const payload = responseData?.data || responseData;

  return payload?.project || responseData?.project || payload;
};

export const getProjects = async (params = {}) => {
  const response = await api.get("/projects", {
    params,
  });

  return extractProjects(response.data);
};

export const getProjectById = async (projectId) => {
  const response = await api.get(`/projects/${projectId}`);

  return extractProject(response.data);
};

export const createProject = async (projectData) => {
  const response = await api.post("/projects", projectData);

  return extractProject(response.data);
};

export const updateProject = async (projectId, projectData) => {
  const response = await api.put(
    `/projects/${projectId}`,
    projectData,
  );

  return extractProject(response.data);
};

export const deleteProject = async (projectId) => {
  const response = await api.delete(`/projects/${projectId}`);

  return response.data;
};
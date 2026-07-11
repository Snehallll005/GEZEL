const SKILL_DICTIONARY = {
  react: {
    programming: 10,
    frontend: 30,
    uiux: 5,
  },

  javascript: {
    programming: 25,
    frontend: 15,
    backend: 10,
  },

  "tailwind css": {
  frontend: 15,
  uiux: 15,
  },

  typescript: {
    programming: 25,
    frontend: 15,
    backend: 10,
  },

  html: {
    frontend: 20,
    uiux: 5,
  },

  css: {
    frontend: 20,
    uiux: 15,
  },

  tailwind: {
    frontend: 15,
    uiux: 15,
  },

  bootstrap: {
    frontend: 12,
    uiux: 10,
  },

  "node.js": {
    programming: 10,
    backend: 30,
    api: 20,
  },

  node: {
    programming: 10,
    backend: 30,
    api: 20,
  },

  express: {
    backend: 25,
    api: 25,
  },

  mongodb: {
    database: 30,
    backend: 10,
  },

  mongoose: {
    database: 20,
    backend: 10,
  },

  mysql: {
    database: 30,
    backend: 10,
  },

  postgresql: {
    database: 30,
    backend: 10,
  },

  java: {
    programming: 30,
    backend: 15,
  },

  python: {
    programming: 25,
    backend: 10,
    ai: 15,
    data: 15,
  },

  cpp: {
    programming: 30,
  },

  "c++": {
    programming: 30,
  },

  c: {
    programming: 25,
  },

  fastapi: {
    backend: 25,
    api: 25,
    ai: 5,
  },

  django: {
    backend: 25,
    api: 15,
  },

  flask: {
    backend: 20,
    api: 20,
  },

  firebase: {
    database: 15,
    cloud: 20,
    backend: 10,
  },

  aws: {
    cloud: 30,
    deployment: 20,
  },

  "google cloud": {
    cloud: 30,
    deployment: 20,
  },

  gcp: {
    cloud: 30,
    deployment: 20,
  },

  docker: {
    cloud: 15,
    deployment: 30,
  },

  git: {
    collaboration: 15,
    deployment: 5,
  },

  github: {
    collaboration: 20,
    documentation: 10,
    deployment: 5,
  },

  figma: {
    uiux: 30,
    collaboration: 10,
  },

  "ui/ux": {
    uiux: 30,
  },

  machinelearning: {
    ai: 30,
    data: 20,
  },

  "machine learning": {
    ai: 30,
    data: 20,
  },

  ai: {
    ai: 25,
  },

  "data science": {
    data: 30,
    ai: 15,
  },

  testing: {
    testing: 30,
  },

  jest: {
    testing: 25,
    frontend: 5,
    backend: 5,
  },

  postman: {
    testing: 20,
    api: 15,
  },

  restapi: {
    api: 30,
    backend: 15,
  },

  "rest api": {
    api: 30,
    backend: 15,
  },

  leadership: {
    leadership: 30,
    collaboration: 15,
  },

  communication: {
    communication: 30,
    collaboration: 15,
  },

  documentation: {
    documentation: 30,
  },

  presentation: {
    presentation: 30,
    communication: 10,
  },
};

const normalizeSkill = (skill = "") => {
  return skill
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
};

module.exports = {
  SKILL_DICTIONARY,
  normalizeSkill,
};
// Backend base URL. Override at build time with REACT_APP_BACKEND_URL.
module.exports = {
  URLBackend: process.env.REACT_APP_BACKEND_URL || "http://localhost:3000/",
};

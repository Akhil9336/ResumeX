/**
 * ResumeX Frontend Configuration
 * Uses same-origin when served by FastAPI (recommended), or falls back to local backend URL.
 */
(function (global) {
  const isHttp = window.location.protocol.startsWith("http");
  const isBackendPort = window.location.port === "8000";
  const apiBase =
    isHttp && isBackendPort
      ? window.location.origin
      : "http://127.0.0.1:8000";

  global.RESUMEX_CONFIG = {
    API_BASE_URL: apiBase,
    TOKEN_KEY: "resumex_access_token",
    USER_KEY: "resumex_user_profile",
    REMEMBER_KEY: "resumex_remember_me",
  };
})(window);


/**
 * ResumeX Frontend Configuration
 * Uses the same origin as the frontend in both local and production environments.
 */

(function (global) {
    const apiBase = window.location.origin;

    global.RESUMEX_CONFIG = {
        API_BASE_URL: apiBase,
        TOKEN_KEY: "resumex_access_token",
        USER_KEY: "resumex_user_profile",
        REMEMBER_KEY: "resumex_remember_me",
    };
})(window);

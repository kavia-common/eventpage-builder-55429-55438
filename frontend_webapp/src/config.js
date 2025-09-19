/**
 * PUBLIC_INTERFACE
 * apiConfig holds base URLs and endpoints for future integration.
 * Use environment variables via process.env when backend is introduced.
 */
export const apiConfig = {
  BASE_URL: process.env.REACT_APP_API_BASE_URL || "",
  DOCS_URL: process.env.REACT_APP_DOCS_URL || "https://example.com/docs",
  endpoints: {
    createEvent: "/events",
    listEvents: "/events",
    createRSVP: (eventId) => `/events/${eventId}/rsvps`,
    listRSVPs: (eventId) => `/events/${eventId}/rsvps`,
  },
};

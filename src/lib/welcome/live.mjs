export function liveEnabled() {
  return (
    process.env.NETLIFY === "true" &&
    process.env.CONTEXT === "production" &&
    process.env.WEATHER_MODE === "live" &&
    process.env.WEATHER_PLAN_VERIFIED === "true"
  );
}

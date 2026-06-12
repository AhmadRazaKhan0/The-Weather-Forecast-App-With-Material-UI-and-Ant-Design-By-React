export function formatTime(unixTime) {
  if (!unixTime) return "--";

  return new Date(unixTime * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}
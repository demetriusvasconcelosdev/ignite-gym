export const exerciseName = (url: string) =>
  decodeURIComponent(url.slice("ignitegym://workout/".length));

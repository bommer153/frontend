import api from "./api";

export const fetcher = (url) => {
  // Handle external URLs
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return fetch(url).then((res) => res.json());
  }
  // Handle internal API calls
  return api.get(url).then((res) => res.data);
};
export const TMDB_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL,
  API_KEY: process.env.EXPO_PUBLIC_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_API_KEY}`,
  },
};

export const fetchMovies = async ({
  path,
  params = {},
}: {
  path: string;
  params?: Record<string, any>;
}) => {
  const queryString = new URLSearchParams({
    ...params,
  }).toString();

  const url = `${TMDB_CONFIG.BASE_URL}/${path}?${queryString}`;

  const res = await fetch(url, {
    headers: TMDB_CONFIG.headers,
  });

  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
};

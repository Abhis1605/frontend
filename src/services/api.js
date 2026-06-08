const BASE_URL = "http://localhost:5000/api";

export const shortenUrl = async (originalUrl) => {
  const res = await fetch(`${BASE_URL}/shorten`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ originalUrl })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const getAllUrls = async () => {
  const res = await fetch(`${BASE_URL}/urls`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch URLs");
  }

  return data;
};


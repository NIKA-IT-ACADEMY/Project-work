const API_KEY = "4d863084-daa9-4e96-bd3a-8b839016b914";

export async function getData(url) {
  const resp = await fetch(url, {
    method: "GET",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
  });
  return resp.json();
}

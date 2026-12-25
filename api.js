const API_KEY = "aaf4a237-2fff-4c20-9d30-118982af8006";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });
    console.log(resp);

    if (!resp.ok) {
      throw new Error(`http error: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა", error);
  }
}

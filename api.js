const API_KEY = "3627ef44-a838-4250-a8f1-31665aaa1861";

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
      throw new Error(`http error: ${resp.status}`)
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა", error);
  }
}

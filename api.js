const API_KEY = "393a1785-2c28-4a97-a5f8-d61e5beef5aa";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    if (!resp.ok) {
      throw new Error(`http error: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა", error);
  }
}

export async function postData(url, userData) {
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`http error: ${resp.status}`);
  }

  return resp.json();
}
export async function putData(url, userData) {
  const resp = await fetch(url, {
    method: "PUT",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`http error: ${resp.status}`);
  }

  return resp.json();
}

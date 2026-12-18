import { getData } from "./api.js";

async function getProducts() {
  const list =
    await getData(`https://restaurantapi.stepacademy.ge/api/products/filter
`);

  console.log(list.data.products);
}

function renderProducts(list) {
  list.forEach((el) => {
    const card = document.createElement("div");
    const title = document.createElement("a");
    const desc = document.createElement("p");
    const img = document.createElement("img");
    const rating = document.createElement("span");
    const price = document.createElement("span");
    const btn = document.createElement("button");
  });
}

getProducts();

import { getData } from "./api.js";

const id = new URLSearchParams(document.location.search).get("id");

console.log(id);

const productList = document.querySelector(".productDetails");

async function getProducts() {
  try {
    const list = await getData(
      `https://restaurantapi.stepacademy.ge/api/products/${id}`,
    );

    console.log(list.data);
    renderProducts(list.data);
  } catch (error) {
    productList.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

function renderProducts(el) {
  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("a");
  title.textContent = el.name;
  title.href = `details.html?id=${el.id}`;

  const desc = document.createElement("p");
  desc.textContent = el.description;

  const img = document.createElement("img");
  img.src = el.image;

  const rating = document.createElement("span");
  rating.textContent = "⭐️" + el.rate;

  const price = document.createElement("span");
  price.textContent = el.price + " lari";

  const btn = document.createElement("button");
  btn.textContent = "add to cart";

  card.append(img, title, desc, rating, price, btn);
  productList.append(card);
}

getProducts();

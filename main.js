import { getData } from "./api.js";

// სელექტორები
const productList = document.querySelector(".productsList");
const takeSelect = document.querySelector(".takeSelect");

async function getProducts() {
  try {
    const take = takeSelect.value;
    const list =
      await getData(`https://restaurantapi.stepacademy.ge/api/products/filter?Take=${take}
`);

    console.log(list.data.products);
    renderProducts(list.data.products);
  } catch (error) {
    productList.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

function renderProducts(list) {
  productList.replaceChildren();

  list.forEach((el) => {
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
  });
}

takeSelect.addEventListener("change", getProducts);

getProducts();

import { getData } from "./api.js";

// სელექტორები
const productList = document.querySelector(".productsList");
const takeSelect = document.querySelector(".takeSelect");
const guestLinks = document.querySelector(".guestLinks");
const userLinks = document.querySelector(".userLinks");
const logoutBtn = document.querySelector(".logoutBtn");

// pagination სელექტორები
const prevBtn = document.querySelector(".prevBtn");
const nextBtn = document.querySelector(".nextBtn");
const pageNumber = document.querySelector(".pageNumber");

// search სელექტორები
const searchForm = document.querySelector(".searchForm");
const searchInput = document.querySelector(".searchInput");

// filter სელექტორები
const filterForm = document.querySelector(".filterForm");
const resetBtn = document.querySelector(".resetBtn");
const veg = document.querySelector("#vegId");
const rate = document.querySelector(".rate");
const categorySelect = document.querySelector(".categorySelect");

let page = 1;

async function getProducts() {
  try {
    const take = takeSelect.value;

    let url = `https://restaurantapi.stepacademy.ge/api/products/filter?Take=${take}&Page=${page}`;

    if (searchInput.value) url += `&Query=${searchInput.value}`;
    if (rate.value) url += `&Rate=${rate.value}`;
    if (veg.checked) url += `&Vegetarian=true`;
    if (categorySelect.value) url += `&CategoryId=${categorySelect.value}`;

    // დატას წამოღება
    const list = await getData(url);

    // გვერდებზე გადასვლა
    pageNumber.textContent = page;
    prevBtn.disabled = page === 1;
    nextBtn.disabled = !list.data.hasMore;

    // პროდუქტების ქარდების გამოსახვა
    renderProducts(list.data.products);
  } catch (error) {
    productList.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

async function getCategories() {
  let data = await getData(
    "https://restaurantapi.stepacademy.ge/api/categories",
  );

  data.data.forEach((el) => {
    let option = document.createElement("option");
    option.textContent = el.name;
    option.value = el.id;
    categorySelect.append(option);
  });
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

prevBtn.addEventListener("click", () => {
  page--;
  getProducts();
});

nextBtn.addEventListener("click", () => {
  page++;
  getProducts();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  page = 1;
  getProducts();
});

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  page = 1;
  getProducts();
});

resetBtn.addEventListener("click", () => {
  filterForm.reset();
  page = 1;
  getProducts();
});

getCategories();
getProducts();

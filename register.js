import { postData } from "./api.js";

// selectors
const registerForm = document.querySelector(".registerForm");
const firstName = document.querySelector(".firstName");
const lastName = document.querySelector(".lastName");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const msg = document.querySelector(".msg");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  };

  try {
    await postData(
      "https://restaurantapi.stepacademy.ge/api/auth/register",
      userData,
    );

    msg.textContent = "რეგისტრაცია წარმატებით დასრულდა";
    msg.style.color = "green";
  } catch (error) {
    msg.textContent = "რეგისტრაცია წარუმატებლად დასრულდა";
    msg.style.color = "red";
  }
});

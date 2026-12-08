let age = document.getElementById("age");

let namtaBtn = document.getElementById("namtaBtn");

namtaBtn.addEventListener("click", () => {
  if (age.value >= 18) {
    result.style.color = "green";
    result.innerText = "You Can Marry.. !";
  } else {
    result.style.color = "red";
    result.innerText = "You Can't Marry.. !";
  }
});
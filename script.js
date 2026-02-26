const showForm = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const closeForm = document.querySelector(".close-btn");
const loginRegisterLink = document.querySelectorAll(".form-box .bottom-link a");


// Show Form
showForm.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
});


// Close Form
closeForm.addEventListener("click", () => {
    showForm.click();
});

loginRegisterLink.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        formPopup.classList[link.id === "register" ? "add" : "remove"]("show-register");
    });
});
"use strict";

const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const zipInput = document.querySelector("#zip");
const birthInput = document.querySelector("#birth-date");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const zipError = document.querySelector("#zip-error");
const birthError = document.querySelector("#birth-error");

const phonePattern = /^\d{3}-\d{3}-\d{4}$/;
const zipPattern = /^\d{5}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clearErrors = () => {
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    zipError.textContent = "";
    birthError.textContent = "";
};

const validateForm = () => {
    clearErrors();

    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const zip = zipInput.value.trim();
    const birthDateValue = birthInput.value;

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    if (email === "" && phone === "") {
        emailError.textContent = "Please enter an email or phone.";
        isValid = false;
    }

    if (email !== "" && !emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    if (phone !== "" && !phonePattern.test(phone)) {
        phoneError.textContent = "Please use nnn-nnn-nnnn.";
        isValid = false;
    }

    if (!zipPattern.test(zip)) {
        zipError.textContent = "Please enter a 5 digit ZIP.";
        isValid = false;
    }

    if (birthDateValue === "") {
        birthError.textContent = "Please enter your date of birth.";
        isValid = false;
    } else {
        const birthDate = new Date(birthDateValue + "T00:00:00");
        const today = new Date();

        birthDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (birthDate >= today) {
            birthError.textContent = "DOB must be in the past.";
            isValid = false;
        }
    }

    return isValid;
};

form.addEventListener("submit", event => {
    if (!validateForm()) {
        event.preventDefault();
    }
});

form.addEventListener("reset", () => {
    clearErrors();

    setTimeout(() => {
        nameInput.focus();
    }, 0);
});
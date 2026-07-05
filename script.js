// ================================
// GET ELEMENTS
// ================================

const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

const charCount = document.getElementById("charCount");

// ================================
// CHARACTER COUNTER
// ================================

messageInput.addEventListener("input", function () {

    charCount.textContent =
        `${messageInput.value.length} / 500`;

});

// ================================
// EMAIL VALIDATION
// ================================

function validateEmail(email){

    const pattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

// ================================
// PHONE VALIDATION
// ================================

function validatePhone(phone){

    const pattern =
    /^[0-9]{10}$/;

    return pattern.test(phone);

}
// ================================
// FORM SUBMIT
// ================================

form.addEventListener("submit", function(event){

    event.preventDefault();

    // Clear previous errors

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    // ================================
    // NAME
    // ================================

    if(nameInput.value.trim() === ""){

        nameError.textContent = "Name is required.";

        isValid = false;

    }

    else if(nameInput.value.trim().length < 3){

        nameError.textContent =
        "Name must contain at least 3 characters.";

        isValid = false;

    }

    // ================================
    // EMAIL
    // ================================

    if(emailInput.value.trim() === ""){

        emailError.textContent =
        "Email is required.";

        isValid = false;

    }

    else if(!validateEmail(emailInput.value.trim())){

        emailError.textContent =
        "Enter a valid email address.";

        isValid = false;

    }

    // ================================
    // PHONE
    // ================================

    if(phoneInput.value.trim() === ""){

        phoneError.textContent =
        "Phone number is required.";

        isValid = false;

    }

    else if(!validatePhone(phoneInput.value.trim())){

        phoneError.textContent =
        "Phone number must contain exactly 10 digits.";

        isValid = false;

    }

    // ================================
    // SUBJECT
    // ================================

    if(subjectInput.value.trim() === ""){

        subjectError.textContent =
        "Subject is required.";

        isValid = false;

    }

    // ================================
    // MESSAGE
    // ================================

    if(messageInput.value.trim() === ""){

        messageError.textContent =
        "Message is required.";

        isValid = false;

    }

    else if(messageInput.value.trim().length < 20){

        messageError.textContent =
        "Message must contain at least 20 characters.";

        isValid = false;

    }

    // ================================
    // SUCCESS
    // ================================

    if(isValid){

        alert("✅ Thank You!\n\nYour message has been received successfully.\nOur team will contact you soon.");

        form.reset();

        charCount.textContent = "0 / 500";

    }

});
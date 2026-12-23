// 1) Get the elements from the HTML
let signupForm = document.getElementById("signupForm");
let signupSection = document.getElementById("signupSection");
let quoteSection = document.getElementById("quoteSection");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let successMessage = document.getElementById("successMessage");

let quoteText = document.getElementById("quoteText");
let quoteAuthor = document.getElementById("quoteAuthor");
let newQuoteButton = document.getElementById("newQuoteButton");
let welcomeMessage = document.getElementById("welcomeMessage");

// 2) Store the quotes in an array of objects
let quotes = [
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Great things are done by a series of small things brought together.",
    author: "Vincent van Gogh"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C. S. Lewis"
  }
];

// 3) A function to display a random quote
function showRandomQuote() {
  let randomNumber = Math.floor(Math.random() * quotes.length);

  quoteText.textContent = quotes[randomNumber].text;
  quoteAuthor.textContent = "— " + quotes[randomNumber].author;
}

// 4) A function to check the form fields
function validateForm() {
  let isValid = true;

  // Clear old error messages
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";

  nameInput.classList.remove("invalid");
  emailInput.classList.remove("invalid");
  passwordInput.classList.remove("invalid");

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
    nameInput.classList.add("invalid");
    isValid = false;
  }

  // Check the email format using the browser's email validation
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Please enter your email.";
    emailInput.classList.add("invalid");
    isValid = false;
  } else if (!emailInput.checkValidity()) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.classList.add("invalid");
    isValid = false;
  }

  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    passwordInput.classList.add("invalid");
    isValid = false;
  }

  return isValid;
}

// 5) Listen for the form submit event
signupForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (validateForm()) {
    successMessage.textContent = "Account created successfully!";

    // Show the quote section and hide the sign-up form
    signupSection.classList.add("hidden");
    quoteSection.classList.remove("hidden");

    welcomeMessage.textContent = "Welcome, " + nameInput.value.trim() + "!";

    showRandomQuote();
  }
});

// 6) Listen for the New Quote button click
newQuoteButton.addEventListener("click", function() {
  showRandomQuote();
});

// Language switcher for Beneath the Surface
// Switches the page between English ("en") and Vietnamese ("vi")
// and remembers the choice when the visitor opens another page.

const toggleButton = document.getElementById("lang-toggle");

function setLanguage(language) {
  document.documentElement.lang = language;

  // The button always shows the OTHER language
  if (language === "vi") {
    toggleButton.textContent = "English";
    toggleButton.setAttribute("aria-label", "Switch to English");
  } else {
    toggleButton.textContent = "Tiếng Việt";
    toggleButton.setAttribute("aria-label", "Chuyển sang tiếng Việt");
  }

  // Save the choice for the next page
  try {
    localStorage.setItem("language", language);
  } catch (e) {}
}

// Set the correct language when the page loads
setLanguage(document.documentElement.lang === "vi" ? "vi" : "en");

// Switch language when the button is clicked
toggleButton.addEventListener("click", function () {
  const nextLanguage = document.documentElement.lang === "vi" ? "en" : "vi";
  setLanguage(nextLanguage);
});

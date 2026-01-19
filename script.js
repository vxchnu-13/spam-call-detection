document.addEventListener("DOMContentLoaded", () => {

  const overlay = document.getElementById("prefOverlay");
  const savedPrefs = localStorage.getItem("userPreferences");

  // Show popup only first time
  if (!savedPrefs) {
    overlay.classList.remove("hidden");
  }

  // + popup logic (already working)
  const plusBtn = document.getElementById("plusBtn");
  const popup = document.getElementById("plusPopup");

  plusBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    popup.classList.toggle("hidden");
  });

  document.addEventListener("click", () => {
    popup.classList.add("hidden");
  });

  popup.addEventListener("click", (e) => {
    e.stopPropagation();
  });
});

// SAVE PREFERENCES
function savePreferences() {
  const checked = document.querySelectorAll(".options input:checked");

  if (checked.length !== 3) {
    alert("Please select exactly 3 options");
    return;
  }

  const values = Array.from(checked).map(c => c.value);
  localStorage.setItem("userPreferences", JSON.stringify(values));

  document.getElementById("prefOverlay").classList.add("hidden");
}

// CLOSE WITHOUT SAVING
function closePreferences() {
  document.getElementById("prefOverlay").classList.add("hidden");
}

// EDIT FROM THREE DOT (later use)
function openPreferences() {
  document.getElementById("prefOverlay").classList.remove("hidden");
}

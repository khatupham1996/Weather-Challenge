const modal = document.getElementById("unitsModal");
const dropdown = document.querySelector(".hero-dropdown");
const menu = document.getElementById("dropdownMenu");
const dropdownText = document.querySelector(".hero-dropdown__text");
const items = document.querySelectorAll(".hero-dropdown__item");

// Units modal functionality
function toggleUnitsModal() {
  modal.classList.toggle("units-modal--active");
}

// Close modal when clicking outside
modal.addEventListener("click", function (e) {
  if (e.target === this) {
    toggleUnitsModal();
  }
});

// Handle unit selection
document.querySelectorAll(".units-modal__option").forEach((option) => {
  option.addEventListener("click", function () {
    const category = this.dataset.category;

    // Remove selected class from siblings in the same category
    document
      .querySelectorAll(`[data-category="${category}"]`)
      .forEach((sibling) => {
        sibling.classList.remove("units-modal__option--selected");
      });

    // Add selected class to clicked option
    this.classList.add("units-modal__option--selected");
  });
});

// Close modal with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    modal.classList.remove("units-modal--active");
  }
});

function toggleDropdown() {
  dropdown.classList.toggle("active");
  menu.classList.toggle("show");
}

function selectDay(day) {
  // Update the selected day text
  dropdownText.textContent = day;

  // Update selected state
  items.forEach((item) => {
    item.classList.remove("selected");
    if (item.textContent.trim() === day) {
      item.classList.add("selected");
    }
  });

  dropdown.classList.remove("active");
  menu.classList.remove("show"); // Changed from dropdown to menu
}

function handleDropdownOutside(e) {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("active");
    menu.classList.remove("show");
  }
}

// Close dropdown when clicking outside
document.addEventListener("click", handleDropdownOutside);

"use strict";

// Keep the footer year current without requiring a backend service.
const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

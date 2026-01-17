"use strict";

const characters = [
  { id: 1, name: "Luke Skywalker", age: 23 },
  { id: 2, name: "Darth Vader", age: 45 },
  { id: 3, name: "Princess Leia", age: 23 },
  { id: 4, name: "Obi-Wan Kenobi", age: 57 },
  { id: 5, name: "Yoda", age: 900 },
  { id: 6, name: "Han Solo", age: 32 },
  { id: 7, name: "Chewbacca", age: 234 },
  { id: 8, name: "R2-D2", age: 50 },
  { id: 9, name: "C-3PO", age: 100 },
  { id: 10, name: "Padmé Amidala", age: 27 },
];

const brokenCharacters = [
  { id: 1, age: 23 },
  { id: 2, name: "Darth Vader", age: 45 },
  { id: 3, age: 23 },
  { id: 4, name: "Obi-Wan Kenobi", age: 57 },
];

function renderCharactersToList(array, listId, errorId) {
  const list = document.getElementById(listId);
  const errorBox = errorId ? document.getElementById(errorId) : null;

  list.innerHTML = "";
  if (errorBox) errorBox.innerHTML = "";

  array.forEach((char) => {
    if (!char.name) {
      const msg = `Missing name for character ID ${char.id}`;
      console.error(msg);
      if (errorBox) {
        const div = document.createElement("div");
        div.className = "error-message";
        div.textContent = msg;
        errorBox.appendChild(div);
      }
    } else {
      const li = document.createElement("li");
      li.textContent = char.name;
      list.appendChild(li);
    }
  });
}

function renderAllCharacters() {
  renderCharactersToList(characters, "names-list", "error-messages");
}

function renderYoungCharacters() {
  const young = characters.filter((c) => c.age < 40);
  renderCharactersToList(young, "young-characters-list", "error-messages");
}

function renderCharactersBelowAge(threshold) {
  const filtered = characters.filter((c) => c.age < threshold);
  renderCharactersToList(filtered, "age-filter-list", "error-messages");
}

function testBrokenCharacters() {
  renderCharactersToList(brokenCharacters, "function-list", "broken-array-errors");
}

document.addEventListener("DOMContentLoaded", () => {
  renderAllCharacters();
  renderYoungCharacters();
  renderCharactersBelowAge(40);
  testBrokenCharacters();
});

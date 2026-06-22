const prophecies = [
  "Nedělej rozhodnutí kvůli strachu, důvěřuj svému vnitřnímu rytmu.",
  "Brzy se setkáš s tím, kdo rozumí tvému tichu.",
  "Nový začátek přijde nečekaně, ale připravený jsi již dávno.",
  "Tvá síla roste tehdy, když dokážeš zpomalit a poslouchat.",
  "Odpověď, kterou hledáš, je blíž než tvé nejhlubší nadechnutí.",
  "Učit se od minulosti je dobré, ale dopředu kráčej bez tíhy zbytečných starostí.",
  "Pravda se ukáže, jakmile okusíš radost z maličkostí.",
  "Významné změny přicházejí ve chvílích, kdy necháš věci plynout.",
];

const form = document.getElementById("prophecyForm");
const questionInput = document.getElementById("question");
const result = document.getElementById("result");
const prophecyText = document.getElementById("prophecyText");
const horseButton = document.getElementById("horseButton");

function getProphecy() {
  return prophecies[Math.floor(Math.random() * prophecies.length)];
}

function showProphecy(question) {
  const prophecy = getProphecy();

  if (!question) {
    prophecyText.textContent = `Bez otázky kůň přesto šeptá: ${prophecy}`;
  } else {
    prophecyText.textContent = `Pro otázku „${question}“ kůň říká: ${prophecy}`;
  }

  result.classList.remove("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  showProphecy(questionInput.value.trim());
  questionInput.value = "";
  questionInput.focus();
});

horseButton.addEventListener("click", () => {
  showProphecy(questionInput.value.trim());
  questionInput.focus();
});

const buttons = Array.from(
  document.querySelectorAll(".bingo-grid button")
);

const result = document.getElementById("result");
const resetButton = document.getElementById("reset");

const winningLines = [
  // Rows
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24],

  // Columns
  [0, 5, 10, 15, 20],
  [1, 6, 11, 16, 21],
  [2, 7, 12, 17, 22],
  [3, 8, 13, 18, 23],
  [4, 9, 14, 19, 24],

  // Diagonals
  [0, 6, 12, 18, 24],
  [4, 8, 12, 16, 20]
];

// FREE is always selected
const freeField = document.querySelector(".free");

freeField.classList.add("selected");


buttons.forEach((button) => {

  // FREE cannot be deselected
  if (button.classList.contains("free")) {
    return;
  }

  button.addEventListener("click", () => {

    button.classList.toggle("selected");

    checkBingo();

  });

});


function checkBingo() {

  const selectedFields = buttons.map((button) =>
    button.classList.contains("selected")
  );

  const bingo = winningLines.some((line) =>
    line.every((index) => selectedFields[index])
  );

  const selectedCount =
    selectedFields.filter(Boolean).length - 1;

  if (bingo) {

    result.textContent =
      "BINGO. You survived another week in Banking IT.";

    document.body.classList.add("bingo-win");

  } else {

    result.textContent =
      `${selectedCount} buzzword${selectedCount === 1 ? "" : "s"} heard this week.`;

    document.body.classList.remove("bingo-win");

  }

}


resetButton.addEventListener("click", () => {

  buttons.forEach((button) => {

    button.classList.remove("selected");

  });

  freeField.classList.add("selected");

  result.textContent =
    "Select the buzzwords you've heard.";

  document.body.classList.remove("bingo-win");

});

const buzzwords = [
  // Banking / Regulation
  "DORA",
  "BCBS 239",
  "MaRisk",
  "ISO 20022",
  "Instant Payments",
  "ICT Risk",
  "Operational Resilience",
  "Third-Party Risk",
  "Regulatory Reporting",
  "Data Lineage",

  // Technology
  "Cloud",
  "GenAI",
  "Kafka",
  "Kubernetes",
  "Azure",
  "AWS",
  "Databricks",
  "Snowflake",
  "API",
  "Microservices",
  "DevOps",
  "DevSecOps",
  "IAM",
  "PAM",
  "Zero Trust",
  "SIEM",
  "Data Mesh",
  "AI Governance",
  "Platform Engineering",
  "Event-Driven",
  "Hybrid Cloud",
  "Legacy",

  // Corporate / Banking IT Speak
  "Target Operating Model",
  "Strategic Initiative",
  "Transformation",
  "Stakeholder Alignment",
  "Quick Win",
  "Roadmap",
  "Synergies",
  "End-to-End",
  "Best Practice",
  "Business Case",
  "Operating Model",
  "Target Architecture",
  "Future-Proof",
  "Scalable",
  "Agile",
  "MVP",
  "Prioritization",
  "Governance",
  "Value Add",
  "Cost Efficiency",
  "Time to Market",
  "Business Critical",
  "Strategic Partner",
  "Cross-Functional",
  "Data-Driven",
  "Customer Centricity",
  "Lessons Learned",
  "Low-Hanging Fruit"
];

const grid = document.getElementById("bingo-grid");
const result = document.getElementById("result");
const newCardButton = document.getElementById("reset");

const overlay = document.getElementById("bingo-overlay");
const continueButton = document.getElementById("continue");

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

let buttons = [];
let bingoAlreadyShown = false;


// Fisher-Yates shuffle
function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}


function createCard() {
  grid.innerHTML = "";

  const cardWords = shuffle(buzzwords).slice(0, 25);

  cardWords.forEach((word) => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = word;

    button.addEventListener("click", () => {
      button.classList.toggle("selected");
      checkBingo();
    });

    grid.appendChild(button);
  });

  buttons = Array.from(
    grid.querySelectorAll("button")
  );

  bingoAlreadyShown = false;

  result.textContent =
    "Select the buzzwords you've heard.";

  document.body.classList.remove("bingo-win");

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}


function checkBingo() {
  const selectedFields = buttons.map((button) =>
    button.classList.contains("selected")
  );

  const bingo = winningLines.some((line) =>
    line.every((index) => selectedFields[index])
  );

  const selectedCount =
    selectedFields.filter(Boolean).length;

  if (bingo) {
    result.textContent =
      "BINGO. You survived another week in Banking IT.";

    document.body.classList.add("bingo-win");

    if (!bingoAlreadyShown) {
      overlay.classList.add("show");
      overlay.setAttribute("aria-hidden", "false");

      bingoAlreadyShown = true;
    }

    return;
  }

  result.textContent =
    `${selectedCount} buzzword${selectedCount === 1 ? "" : "s"} heard this week.`;

  document.body.classList.remove("bingo-win");
}


newCardButton.addEventListener("click", () => {
  createCard();
});


continueButton.addEventListener("click", () => {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
});


createCard();

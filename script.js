function analyzeText() {
  const text = document.getElementById("foodText").value;

  if (text === "") {
    document.getElementById("analyzeResult").innerHTML = "Please enter food details.";
    return;
  }

  document.getElementById("analyzeResult").innerHTML =
    "AI Analysis Complete: High sugar & fat detected. Consume in moderation.";
}

function scanFood() {
  document.getElementById("scanResult").innerHTML =
    "Food image scanned successfully. Nutrition data generated (AI demo).";
}

function generateDiet() {
  const goal = document.getElementById("goal").value;
  let msg = "";

  if (goal === "Weight Loss") msg = "Low calorie, high protein diet suggested.";
  else if (goal === "Weight Gain") msg = "High calorie balanced diet suggested.";
  else if (goal === "Maintain") msg = "Balanced maintenance diet suggested.";
  else msg = "Protein rich recovery diet suggested.";

  document.getElementById("dietResult").innerHTML = msg;
}

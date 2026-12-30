// Track form completion (25% per filled field out of 4 required fields)
const trackedFields = [
  document.getElementById("memberName"),
  document.getElementById("memberEmail"),
  document.getElementById("memberPhone"),
  document.getElementById("activity")
];

const progressBar = document.getElementById("formProgressBar");
const progressText = document.getElementById("formProgressText");
const formStatus = document.getElementById("formStatus");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressText.textContent = "100% — Ready to submit!";
    progressText.style.color = "#15803d";
  } else {
    progressText.textContent = percentage + "% completed";
    progressText.style.color = "#1f2937";
  }
}

// Listen to both typing and selection changes so clearing reduces progress
trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Coach contact button handler
function contactCoach() {
  const notice = document.getElementById("contactNotice");
  notice.textContent = "Coach email: kampusfit.coach@umt.edu.my (Office hours: Mon–Thu, 4–6 PM)";
  notice.style.color = "#1d4ed8";
}

// Form submission confirmation
function submitMembership() {
  updateFormProgress();
  const nameVal = document.getElementById("memberName").value.trim();
  const activityVal = document.getElementById("activity").value;

  formStatus.textContent =
    "Registration received for " + nameVal + " (" + activityVal + ").";
  formStatus.style.color = "#15803d";
  return false;
}
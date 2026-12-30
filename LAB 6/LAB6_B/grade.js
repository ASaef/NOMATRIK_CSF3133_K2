// Error 1 (grade.html, Line 5): Missing <link rel="stylesheet" href="style.css">.
// Error 2 (grade.html, Line 18): Wrong script filename "grades.js" instead of "grade.js".
// Error 3 (grade.html, Line 19): Wrong function call "showtable()" instead of "showTable()".
// Error 4 (grade.html, Line 10): onsubmit="checkMark()" missing "return" to prevent reload.
// Error 5 (grade.js, Line 2): Missing "=" assignment operator for name.
// Error 6 (grade.js, Line 3): Missing "=" and mismatched bracket ["mark") instead of ["mark"].
// Error 7 (grade.js, Line 4): Used "=" instead of "===" in empty-name check.
// Error 8 (grade.js, Line 5): Missing closing "}" for the empty-name if block.
// Error 9 (grade.js, Line 7): Used "isNan" instead of "isNaN".
// Error 10 (grade.js, Line 12): Missing "=" in mark = parseInt(mark).
// Error 11 (grade.js, Line 13): Used "&&" instead of "||" in out-of-range check.
// Error 12 (grade.js, Line 23): Missing closing ")" in "else if (mark >= 50".
// Error 13 (grade.js, Line 26): Missing "=" in grade = "F".
// Error 14 (grade.js, Line 29): Case typo "getElementByID" and missing "=".
// Error 15 (grade.js, Line 30): Typo "style.colour" and misplaced "+ grade;" concatenation.
// Error 16 (grade.js, Lines 37-41): grades and ranges arrays declared after the for loop.
// Error 17 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A".
// Error 18 (grade.js, Line 42): Case typo "innerHtml" instead of "innerHTML".

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markRaw = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: check for empty mark field
  if (markRaw === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  if (isNaN(markRaw)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(markRaw);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  // Extension: color-code result by grade
  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Extension: show date and time when the grade was checked
  const checkedEl = document.getElementById("checkedTime");
  checkedEl.innerHTML = "Checked on: " + new Date();
  checkedEl.style.color = resultEl.style.color;

  return false;
}

// Extension: generate a random whole number from 0 to 100 in #mark
function randomMark() {
  const value = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = value;
}

function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</tbody></table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}

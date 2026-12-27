function calculateAttendance() {
  // Get the values typed by the user
  let total = Number(document.getElementById("total").value);
  let attended = Number(document.getElementById("attended").value);
  let resultBox = document.getElementById("result");

  // Validate inputs
  if (total <= 0 || attended < 0) {
    resultBox.className = "result danger";
    resultBox.innerHTML = "Please enter valid numbers.";
    return;
  }

  if (attended > total) {
    resultBox.className = "result danger";
    resultBox.innerHTML = "Attended classes cannot be more than total classes!";
    return;
  }

  // Calculate current percentage
  let percentage = (attended / total) * 100;
  let percentText = percentage.toFixed(2);

  // Check against 75% rule
  if (percentage >= 75) {
    // Formula: how many more classes can be missed while staying >= 75%
    let canBunk = Math.floor((attended - 0.75 * total) / 0.75);
    resultBox.className = "result safe";
    resultBox.innerHTML =
      "Current Attendance: <b>" + percentText + "%</b><br>" +
      "You are safe! You can bunk <b>" + canBunk + "</b> more class(es).";
  } else {
    // Formula: how many classes to attend in a row to reach 75%
    let needToAttend = Math.ceil((0.75 * total - attended) / 0.25);
    resultBox.className = "result danger";
    resultBox.innerHTML =
      "Current Attendance: <b>" + percentText + "%</b><br>" +
      "You need to attend <b>" + needToAttend + "</b> class(es) in a row to reach 75%.";
  }
}

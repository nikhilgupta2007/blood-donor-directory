// blood request form, request list and matching

var reqForm = document.getElementById("requestForm");

// closure example: counter remembers its value
function makeCounter() {
  var count = 0;
  return function () {
    count = count + 1;
    return count;
  };
}

// find donors with same blood group and area who are available
function findMatches(group, area) {
  return getAllDonors().filter(function (d) {
    return d.bloodGroup == group &&
           d.area.toLowerCase() == area.toLowerCase() &&
           d.available == true &&
           d.consent == true;
  });
}

// show all saved requests
function showRequests() {
  var list = JSON.parse(localStorage.getItem("savedRequests")) || [];
  var next = makeCounter();
  var html = "";
  list.forEach(function (r) {
    html += "<li>" + next() + ". " + r.patient + " needs " + r.group +
            " in " + r.area + " (" + r.urgency + ")</li>";
  });
  if (list.length == 0) {
    html = "<li>No requests yet.</li>";
  }
  document.getElementById("requestList").innerHTML = html;
}

reqForm.onsubmit = function (event) {
  event.preventDefault();

  var patient = document.getElementById("patient").value.trim();
  var group = document.getElementById("group").value;
  var area = document.getElementById("area").value.trim();
  var urgency = document.getElementById("urgency").value;
  var phone = document.getElementById("phone").value.trim();
  var namePattern = /^[A-Za-z ]{3,30}$/;
  var phonePattern = /^[6-9][0-9]{9}$/;
  var error = "";

  if (!namePattern.test(patient)) { error = "Enter patient name (letters only)."; }
  else if (group == "") { error = "Select the blood group needed."; }
  else if (!namePattern.test(area)) { error = "Enter area (letters only)."; }
  else if (!phonePattern.test(phone)) { error = "Enter a valid 10 digit phone number."; }

  document.getElementById("errMsg").innerText = error;
  if (error != "") { return; }

  var saved = JSON.parse(localStorage.getItem("savedRequests")) || [];
  saved.push({ patient: patient, group: group, area: area, urgency: urgency, phone: phone });
  localStorage.setItem("savedRequests", JSON.stringify(saved));
  showRequests();

  // matching
  var matches = findMatches(group, area);
  document.getElementById("matchTitle").innerText =
    "Matching donors for " + group + " in " + area + " (" + matches.length + ")";
  showDonors(matches, "matchBox");
  reqForm.reset();
};

showRequests();

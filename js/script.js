// menu button for small screens
var menuBtn = document.getElementById("menuBtn");
var navList = document.getElementById("navList");
if (menuBtn) {
  menuBtn.onclick = function () {
    navList.classList.toggle("open");
  };
}

// sample donors + donors registered by form (saved in localStorage)
function getAllDonors() {
  var saved = JSON.parse(localStorage.getItem("savedDonors")) || [];
  return donors.concat(saved);
}

// make html for one donor card (phone number is NOT shown)
function makeCard(d) {
  var status = d.available ? "Available" : "Not available";
  var ver = d.verified ? "Verified" : "Verification pending";
  var html = '<div class="card">';
  html += '<span class="group">' + d.bloodGroup + '</span>';
  html += '<h3>' + d.name + '</h3>';
  html += '<p>Area: ' + d.area + '</p>';
  html += '<p class="' + (d.available ? "yes" : "no") + '">' + status + '</p>';
  html += '<p class="ver">' + ver + '</p>';
  html += '<button onclick="contactDonor(\'' + d.name + '\')">Request Contact</button>';
  html += '</div>';
  return html;
}

// show donors in a box, only those who gave consent
function showDonors(list, boxId) {
  var box = document.getElementById(boxId);
  var html = "";
  var count = 0;
  list.forEach(function (d) {
    if (d.consent) {
      html += makeCard(d);
      count++;
    }
  });
  if (count == 0) {
    html = "<p>No donors found.</p>";
  }
  box.innerHTML = html;
}

// contact mediation: we save the request, donor number stays hidden
function contactDonor(name) {
  var who = prompt("Enter your name:");
  if (!who) { return; }
  var number = prompt("Enter your phone number:");
  if (!/^[6-9][0-9]{9}$/.test(number)) {
    alert("Phone number must be 10 digits.");
    return;
  }
  var list = JSON.parse(localStorage.getItem("contactRequests")) || [];
  list.push({ donor: name, from: who, phone: number });
  localStorage.setItem("contactRequests", JSON.stringify(list));
  alert("Request saved. " + name + " will be informed. The donor's number is not shared.");
}

// filter on donors page (blood group, area, availability)
function filterDonors() {
  var group = document.getElementById("groupSelect").value;
  var area = document.getElementById("areaInput").value.toLowerCase();
  var onlyAvailable = document.getElementById("availOnly").checked;

  var result = getAllDonors().filter(function (d) {
    var okGroup = (group == "" || d.bloodGroup == group);
    var okArea = d.area.toLowerCase().indexOf(area) != -1;
    var okAvail = (!onlyAvailable || d.available);
    return okGroup && okArea && okAvail;
  });
  showDonors(result, "donorList");
}

// run on the right page
if (document.getElementById("donorList")) {
  filterDonors();
}
if (document.getElementById("featured")) {
  showDonors(getAllDonors().slice(0, 3), "featured");
  var all = getAllDonors();
  var availableNow = all.filter(d => d.available && d.consent).length;
  document.getElementById("totalDonors").innerText = all.length;
  document.getElementById("availableDonors").innerText = availableNow;
}

// admin page: verify new donors and see contact requests
// (no login here - a real website would need one)

function showAdmin() {
  var saved = JSON.parse(localStorage.getItem("savedDonors")) || [];
  var html = "";
  saved.forEach(function (d, i) {
    html += "<tr><td>" + d.name + "</td><td>" + d.bloodGroup + "</td><td>" + d.area + "</td><td>" + d.phone + "</td><td>";
    if (d.verified) {
      html += "Verified";
    } else {
      html += '<button onclick="verifyDonor(' + i + ')">Verify</button>';
    }
    html += "</td></tr>";
  });
  if (saved.length == 0) {
    html = '<tr><td colspan="5">No new donors registered yet.</td></tr>';
  }
  document.getElementById("donorRows").innerHTML = html;

  // contact requests (admin passes the message to the donor)
  var contacts = JSON.parse(localStorage.getItem("contactRequests")) || [];
  var all = getAllDonors();
  var rows = "";
  contacts.forEach(function (c) {
    var donorPhone = "";
    all.forEach(function (d) {
      if (d.name == c.donor) { donorPhone = d.phone; }
    });
    rows += "<tr><td>" + c.donor + " (" + donorPhone + ")</td><td>" + c.from + "</td><td>" + c.phone + "</td></tr>";
  });
  if (contacts.length == 0) {
    rows = '<tr><td colspan="3">No contact requests yet.</td></tr>';
  }
  document.getElementById("contactRows").innerHTML = rows;
}

function verifyDonor(index) {
  var saved = JSON.parse(localStorage.getItem("savedDonors"));
  saved[index].verified = true;
  localStorage.setItem("savedDonors", JSON.stringify(saved));
  showAdmin();
}

showAdmin();

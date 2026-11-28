// donor registration form with validation

var form = document.getElementById("donorForm");

form.onsubmit = function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var group = document.getElementById("group").value;
  var area = document.getElementById("area").value.trim();
  var available = document.getElementById("available").value;
  var consent = document.getElementById("consent").checked;
  var ok = true;

  // regular expressions
  var namePattern = /^[A-Za-z ]{3,30}$/;
  var phonePattern = /^[6-9][0-9]{9}$/;

  document.getElementById("nameErr").innerText = "";
  document.getElementById("phoneErr").innerText = "";
  document.getElementById("groupErr").innerText = "";
  document.getElementById("areaErr").innerText = "";
  document.getElementById("consentErr").innerText = "";

  if (!namePattern.test(name)) {
    document.getElementById("nameErr").innerText = "Name should have 3 to 30 letters only.";
    ok = false;
  }
  if (!phonePattern.test(phone)) {
    document.getElementById("phoneErr").innerText = "Enter a 10 digit number starting with 6 to 9.";
    ok = false;
  }
  if (group == "") {
    document.getElementById("groupErr").innerText = "Please select a blood group.";
    ok = false;
  }
  if (!namePattern.test(area)) {
    document.getElementById("areaErr").innerText = "Enter your area (letters only).";
    ok = false;
  }
  if (!consent) {
    document.getElementById("consentErr").innerText = "You must give consent.";
    ok = false;
  }

  if (ok) {
    var newDonor = {
      name: name,
      bloodGroup: group,
      area: area,
      phone: phone,
      available: (available == "yes"),
      verified: false,   // new donors start as pending
      consent: true
    };
    var saved = JSON.parse(localStorage.getItem("savedDonors")) || [];
    saved.push(newDonor);
    localStorage.setItem("savedDonors", JSON.stringify(saved));

    var msg = document.getElementById("successMsg");
    msg.innerText = "Thank you " + name + "! You are registered. Verification is pending.";
    form.reset();
    // callback: hide message after 4 seconds
    setTimeout(function () {
      msg.innerText = "";
    }, 4000);
  }
};

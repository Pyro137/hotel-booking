// Hotel data
var hotels = [
  { id: 1, name: "Sea View Hotel", city: "Antalya", stars: 5, price: 150, rooms: 120, description: "Beachfront hotel with pool and spa." },
  { id: 2, name: "City Center Inn", city: "Istanbul", stars: 4, price: 90, rooms: 60, description: "Close to museums, shops and restaurants." },
  { id: 3, name: "Mountain Lodge", city: "Bursa", stars: 3, price: 70, rooms: 35, description: "Quiet hotel near Uludag ski center." },
  { id: 4, name: "Cave Hotel", city: "Nevsehir", stars: 4, price: 110, rooms: 25, description: "Stone cave rooms in Cappadocia." }
];

// Read ?id=... from the URL
function getHotelFromUrl() {
  var params = new URLSearchParams(window.location.search);
  var id = Number(params.get("id"));
  return hotels.find(function (h) { return h.id === id; });
}

// 1) List page
var list = document.getElementById("hotel-list");
if (list) {
  hotels.forEach(function (h) {
    list.innerHTML +=
      '<div class="card">' +
        "<h3>" + h.name + "</h3>" +
        "<p>" + h.city + " - " + h.stars + " stars</p>" +
        "<p><b>$" + h.price + "</b> / night</p>" +
        '<a class="btn" href="detail.html?id=' + h.id + '">View Details</a>' +
      "</div>";
  });
}

// 2) Detail page
var detail = document.getElementById("hotel-detail");
if (detail) {
  var hotel = getHotelFromUrl();
  if (hotel) {
    detail.innerHTML =
      "<h2>" + hotel.name + "</h2>" +
      "<p><b>City:</b> " + hotel.city + "</p>" +
      "<p><b>Stars:</b> " + hotel.stars + "</p>" +
      "<p><b>Price:</b> $" + hotel.price + " / night</p>" +
      "<p><b>Rooms:</b> " + hotel.rooms + "</p>" +
      "<p>" + hotel.description + "</p>" +
      '<a class="btn" href="booking.html?id=' + hotel.id + '">Book Now</a>';
  } else {
    detail.innerHTML = "<p>Hotel not found. <a href='index.html'>Go back</a></p>";
  }
}

// 3) Booking form page
var form = document.getElementById("booking-form");
if (form) {
  var select = document.getElementById("hotel");
  hotels.forEach(function (h) {
    select.innerHTML += '<option value="' + h.id + '">' + h.name + "</option>";
  });
  var selected = getHotelFromUrl();
  if (selected) select.value = selected.id;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var checkin = document.getElementById("checkin").value;
    var checkout = document.getElementById("checkout").value;
    var guests = Number(document.getElementById("guests").value);
    var message = document.getElementById("message");

    var error = "";
    if (name.length < 3) error = "Name must be at least 3 characters.";
    else if (email.indexOf("@") === -1) error = "Please enter a valid email.";
    else if (!checkin || !checkout) error = "Please select both dates.";
    else if (checkout <= checkin) error = "Check-out must be after check-in.";
    else if (guests < 1 || guests > 6) error = "Guests must be between 1 and 6.";

    if (error) {
      message.className = "error";
      message.textContent = error;
    } else {
      var hotelName = select.options[select.selectedIndex].text;
      message.className = "success";
      message.textContent = "Thank you " + name + "! Your booking at " + hotelName + " is confirmed.";
      form.reset();
    }
  });
}

// 4) Table page
var tableBody = document.getElementById("hotel-table");
if (tableBody) {
  hotels.forEach(function (h) {
    tableBody.innerHTML +=
      "<tr><td>" + h.name + "</td><td>" + h.city + "</td><td>" + h.stars +
      "</td><td>$" + h.price + "</td><td>" + h.rooms + "</td></tr>";
  });
}

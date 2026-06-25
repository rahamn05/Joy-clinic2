AOS.init({
  duration: 1000,
  once: true
});

function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.getElementById("appointmentForm").addEventListener("submit", function(e) {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const text =
`🏥 *JOY Clinic Appointment Request*

👤 Name: ${name}

📞 Phone: ${phone}

📝 Message: ${message}`;

  window.open(
    "https://wa.me/919360394172?text=" + encodeURIComponent(text),
    "_blank"
  );

});

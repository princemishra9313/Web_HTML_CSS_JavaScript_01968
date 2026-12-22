const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value;

  if (!studentName || !course) {
    message.textContent = "Please complete all required fields.";
    return;
  }

  message.textContent = `Thanks, ${studentName}! Your ${course} sample registration is ready.`;
  form.reset();
});

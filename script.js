const form = document.getElementById("enrollmentForm");
const studentsList = document.getElementById("studentsList");
const totalStudents = document.getElementById("totalStudents");
const message = document.getElementById("message");


const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("websiteTheme") === "light") {
  document.body.classList.add("light-mode");
} else {
  document.body.classList.remove("light-mode");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const theme = document.body.classList.contains("light-mode")
    ? "light"
    : "dark";

  localStorage.setItem("websiteTheme", theme);
});



let students = JSON.parse(localStorage.getItem("students")) || [];



document.querySelectorAll(".show-btn").forEach(button => {
  button.addEventListener("click", () => {
    const field = document.getElementById(button.dataset.target);

    if (field.type === "password") {
      field.type = "text";
      button.textContent = "Hide";
    } else {
      field.type = "password";
      button.textContent = "Show";
    }
  });
});



function showError(inputId, errorId, text) {
  document.getElementById(inputId).classList.add("invalid");
  document.getElementById(errorId).textContent = text;
}

function clearError(inputId, errorId) {
  document.getElementById(inputId).classList.remove("invalid");
  document.getElementById(errorId).textContent = "";
}


form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = Number(document.getElementById("age").value);
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const course = document.getElementById("course").value;

  let valid = true;

  const fields = [
    ["fullName", "nameError"],
    ["email", "emailError"],
    ["age", "ageError"],
    ["password", "passwordError"],
    ["confirmPassword", "confirmError"],
    ["course", "courseError"]
  ];

  fields.forEach(([inputId, errorId]) => {
    clearError(inputId, errorId);
  });

  message.textContent = "";
  message.className = "";

  if (name.length < 3) {
    showError("fullName", "nameError", "Please enter your full name.");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email", "emailError", "Enter a valid email address.");
    valid = false;
  }

  if (!Number.isInteger(age) || age < 18 || age > 100) {
    showError("age", "ageError", "Age must be between 18 and 100.");
    valid = false;
  }

  if (password.length < 8) {
    showError("password", "passwordError", "Password must be at least 8 characters.");
    valid = false;
  }

  if (!confirmPassword || password !== confirmPassword) {
    showError("confirmPassword", "confirmError", "Passwords do not match.");
    valid = false;
  }

  if (!course) {
    showError("course", "courseError", "Please select a course.");
    valid = false;
  }

  if (!valid) {
    message.textContent = "Please correct the errors above.";
    return;
  }

  const student = {
    id: Date.now(),
    name: name,
    email: email,
    age: age,
    course: course
  };

  students.push(student);

  saveStudents();
  renderStudents();

  message.textContent = "Successfully enrolled!";
  message.className = "success";

  form.reset();

  document.querySelectorAll(".show-btn").forEach(button => {
    button.textContent = "Show";
  });

  document.getElementById("password").type = "password";
  document.getElementById("confirmPassword").type = "password";
});


function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}



function renderStudents() {
  studentsList.innerHTML = "";
  totalStudents.textContent = students.length;

  if (students.length === 0) {
    studentsList.textContent = "No students enrolled yet.";
    return;
  }

  students.forEach(student => {
    const card = document.createElement("div");
    card.className = "student";

    const details = document.createElement("div");

    const studentName = document.createElement("strong");
    studentName.textContent = student.name;

    const studentInfo = document.createElement("p");
    studentInfo.textContent =
      `${student.email} | Age: ${student.age} | ${student.course}`;

    details.append(studentName, studentInfo);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-btn";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      students = students.filter(item => item.id !== student.id);
      saveStudents();
      renderStudents();
    });

    card.append(details, removeButton);
    studentsList.appendChild(card);
  });
}


renderStudents();
const API_URL = "/api/students";
const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const message = document.getElementById("message");

async function loadStudents() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Could not load students");
    const students = await response.json();
    list.replaceChildren();
    students.forEach((student) => {
      const item = document.createElement("li");
      item.textContent = `${student.name} — ${student.department}`;
      list.appendChild(item);
    });
  } catch (error) {
    message.textContent = "Unable to contact the backend. Please try again.";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value.trim();
  if (!name || !department) return;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, department })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to add student");
    form.reset();
    message.textContent = "Student added successfully.";
    await loadStudents();
  } catch (error) {
    message.textContent = error.message;
  }
});

loadStudents();

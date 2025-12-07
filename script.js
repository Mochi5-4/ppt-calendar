
let currentSubjects = [];

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

function addSubject() {
  const input = document.getElementById("subject-input");
  const list = document.getElementById("subject-list");
  const subject = input.value.trim();
  if (subject && !currentSubjects.includes(subject)) {
    currentSubjects.push(subject);
    const li = document.createElement("li");
    li.textContent = subject;
    list.appendChild(li);
  }
  input.value = "";
}

function generateCalendar() {
  const calendar = document.getElementById("calendar");
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  calendar.innerHTML = "";
  for (let i = 0; i < firstDay; i++) {
    calendar.innerHTML += "<div></div>";
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.textContent = d;
    cell.onclick = () => openDay(d);
    calendar.appendChild(cell);
  }
}

function openDay(day) {
  document.getElementById("calendar").style.display = "none";
  const panel = document.getElementById("daily-panel");
  panel.style.display = "block";
  const title = document.getElementById("selected-date-title");
  const date = new Date();
  date.setDate(day);
  title.textContent = date.toLocaleDateString() + " 的课程";

  const courseList = document.getElementById("course-list");
  courseList.innerHTML = "";
  currentSubjects.forEach(subject => {
    const section = document.createElement("div");
    section.innerHTML = \`
      <h3>\${subject}</h3>
      <input type="file" accept="image/*" />
      <input type="text" placeholder="备注或重点" />
    \`;
    courseList.appendChild(section);
  });
}

function closePanel() {
  document.getElementById("daily-panel").style.display = "none";
  document.getElementById("calendar").style.display = "grid";
}

window.onload = generateCalendar;

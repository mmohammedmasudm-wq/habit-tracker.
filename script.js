const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const calendar = document.getElementById("calendar");

let habits = JSON.parse(localStorage.getItem("habits")) || [];
let lastDate = localStorage.getItem("lastDate") || "";
const today = new Date().toDateString();

/* Daily reset */
if (today !== lastDate) {
  habits.forEach(h => h.done = false);
  localStorage.setItem("lastDate", today);
  saveHabits();
}

/* Save habits to browser storage */
function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

/* Add a new habit */
function addHabit() {
  const name = habitInput.value.trim();
  if (!name) return;

  habits.push({
    name,
    done: false,
    streak: 0,
    history: []
  });

  habitInput.value = "";
  saveHabits();
  render();
}

/* Toggle habit completion */
function toggleHabit(index) {
  const habit = habits[index];
  habit.done = !habit.done;

  if (habit.done) {
    habit.streak++;
    habit.history.push(today);
  }

  saveHabits();
  render();
}

/* Delete habit */
function deleteHabit(index) {
  habits.splice(index, 1);
  saveHabits();
  render();
}

/* Toggle dark/light theme */
function toggleTheme() {
  document.body.classList.toggle("light");
}

/* Render UI */
function render() {
  habitList.innerHTML = "";
  calendar.innerHTML = "";

  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    li.className = habit.done ? "done" : "";

    li.innerHTML = `
      <span>
        ${habit.name}<br>
        🔥 Streak: ${habit.streak}
      </span>
      <div class="actions">
        <button onclick="toggleHabit(${index})">✔</button>
        <button onclick="deleteHabit(${index})">🗑</button>
      </div>
    `;

    habitList.appendChild(li);
  });

  /* Calendar (last 7 days) */
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayStr = date.toDateString();

    const div = document.createElement("div");
    div.className = "day";
    div.textContent = date.getDate();

    if (habits.some(h => h.history.includes(dayStr))) {
      div.classList.add("done");
    }

    calendar.appendChild(div);
  }
}

render();

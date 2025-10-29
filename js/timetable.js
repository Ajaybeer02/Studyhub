document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("timetableBody");
  const addRowBtn = document.getElementById("addRowBtn");
  const saveBtn = document.getElementById("saveBtn");
  const clearBtn = document.getElementById("clearBtn");

  // Load saved data from localStorage
  const savedData = JSON.parse(localStorage.getItem("customTimetable")) || [];
  savedData.forEach(entry => addRow(entry.time, entry.subject, entry.goal, entry.date));

  addRowBtn.addEventListener("click", () => addRow());

  saveBtn.addEventListener("click", () => {
    const rows = [...tableBody.querySelectorAll("tr")].map(row => ({
      time: row.querySelector(".time").value,
      subject: row.querySelector(".subject").value,
      goal: row.querySelector(".goal").value,
      date: row.querySelector(".date").value
    }));

    localStorage.setItem("customTimetable", JSON.stringify(rows));
    alert("✅ Timetable saved!");
  });

  clearBtn.addEventListener("click", () => {
    if (confirm("Clear the entire timetable?")) {
      tableBody.innerHTML = "";
      localStorage.removeItem("customTimetable");
    }
  });

  function addRow(time = "", subject = "", goal = "", date = "") {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input class="time" type="text" placeholder="e.g. 9:00 AM - 10:00 AM" value="${time}"></td>
      <td><input class="subject" type="text" placeholder="e.g. Web Development" value="${subject}"></td>
      <td><input class="goal" type="text" placeholder="e.g. Revise Chapter 3" value="${goal}"></td>
      <td><input class="date" type="date" value="${date}"></td>
      <td><button class="deleteBtn">❌</button></td>
    `;
    row.querySelector(".deleteBtn").addEventListener("click", () => row.remove());
    tableBody.appendChild(row);
  }
});

// ================= APPLY LEAVE =================
const form = document.getElementById("leaveForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      emp_id: document.getElementById("emp").value,
      from_date: document.getElementById("from").value,
      to_date: document.getElementById("to").value
    };

    await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    alert("Leave Applied Successfully!");
    form.reset();
  });
}


// ================= DASHBOARD =================
const table = document.querySelector("#leaveTable tbody");

if (table) {
  loadData();
}

async function loadData() {
  const res = await fetch("/api/summary");
  const rows = await res.json();

  rows.forEach(r => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${r[0]}</td>
      <td>${formatDate(r[1])}</td>
      <td>${formatDate(r[2])}</td>
      <td>${r[3]}</td>
    `;

    table.appendChild(tr);
  });
}

function formatDate(d) {
  return new Date(d).toLocaleDateString();
}

const form = document.getElementById("inspectionForm");
const message = document.getElementById("message");
const recordsBody = document.getElementById("recordsBody");
const totalCount = document.getElementById("totalCount");
const submitButton = document.getElementById("submitButton");

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type || ""}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[character]));
}

async function loadRecords() {
  try {
    const response = await fetch("/api/inspections");
    if (!response.ok) throw new Error("Could not load records.");
    const records = await response.json();
    totalCount.textContent = records.length;

    if (records.length === 0) {
      recordsBody.innerHTML = '<tr><td colspan="6" class="empty">No inspections submitted yet.</td></tr>';
      return;
    }

    recordsBody.innerHTML = records.map((record) => `
      <tr>
        <td>#${record.id}</td>
        <td>${escapeHtml(record.productId)}</td>
        <td>${escapeHtml(record.inspectorName)}</td>
        <td><span class="status ${record.result.toLowerCase()}">${record.result}</span></td>
        <td>${escapeHtml(record.remarks || "—")}</td>
        <td>${new Date(record.inspectedAt).toLocaleString()}</td>
      </tr>
    `).join("");
  } catch (error) {
    recordsBody.innerHTML = '<tr><td colspan="6" class="empty">Unable to load records. Check that the server is running.</td></tr>';
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  showMessage("", "");

  const payload = {
    productId: document.getElementById("productId").value,
    inspectorName: document.getElementById("inspectorName").value,
    result: document.getElementById("result").value,
    remarks: document.getElementById("remarks").value
  };

  try {
    const response = await fetch("/api/inspections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error((data.errors || ["Unable to save inspection."]).join(" "));
    form.reset();
    showMessage(`Inspection #${data.id} saved successfully.`, "success");
    await loadRecords();
  } catch (error) {
    showMessage(error.message, "error");
  } finally {
    submitButton.disabled = false;
  }
});

document.getElementById("refreshButton").addEventListener("click", loadRecords);
loadRecords();

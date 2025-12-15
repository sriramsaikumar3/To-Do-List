function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (!text) return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleTask(this)">${text}</span>
        <span class="delete" onclick="deleteTask(this)">🗑️</span>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function deleteTask(el) {
    el.parentElement.style.transform = "scale(0)";
    setTimeout(() => el.parentElement.remove(), 300);
}

function toggleTask(el) {
    el.parentElement.classList.toggle("completed");
}

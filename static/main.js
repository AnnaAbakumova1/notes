const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesList = document.getElementById("notesList");

async function loadNotes() {
    const res = await fetch("/get_notes");
    const notes = await res.json();
    notesList.innerHTML = "";
    notes.forEach(function (text) {
        const li = document.createElement("li");
        li.textContent = text;
        notesList.appendChild(li);
    });
}

async function addNote() {
    const text = noteInput.value.trim();
    if (!text) return;
    await fetch("/add_note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text }),
    });
    noteInput.value = "";
    await loadNotes();
}

addBtn.addEventListener("click", addNote);
noteInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addNote();
});

loadNotes();

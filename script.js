function updateClock(){
  const now = new Date();
  const el = document.getElementById("clock");
  if(el) el.innerText = now.toLocaleTimeString();
}
setInterval(updateClock,1000);

function countDays(){
  const date = document.getElementById("examDate").value;
  if(!date) return;
  const exam = new Date(date);
  const today = new Date();
  const diff = exam - today;
  const days = Math.ceil(diff/(1000*60*60*24));
  document.getElementById("countdownResult").innerText = days + " days left";
}

function addTask(){
  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");
  if(input && input.value.trim()){
    const li = document.createElement("li");
    li.innerText = input.value;
    list.appendChild(li);
    input.value = "";
  }
}

/* MULTIPLE NOTES SYSTEM */
function addNote(){
  const noteText = document.getElementById("note").value.trim();
  if(noteText === "") return;

  let notes = JSON.parse(localStorage.getItem("allNotes")) || [];
  notes.push(noteText);
  localStorage.setItem("allNotes", JSON.stringify(notes));

  document.getElementById("note").value = "";
  showNotes();
}

function showNotes(){
  const list = document.getElementById("notesList");
  if(!list) return;
  list.innerHTML = "";

  let notes = JSON.parse(localStorage.getItem("allNotes")) || [];

  notes.forEach((n, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <div style="background:rgba(255,255,255,0.1);padding:10px;margin:10px 0;border-radius:10px;">
        ${n}<br><br>
        <button onclick="editNote(${index})">Edit</button>
        <button onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function deleteNote(index){
  let notes = JSON.parse(localStorage.getItem("allNotes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("allNotes", JSON.stringify(notes));
  showNotes();
}

function editNote(index){
  let notes = JSON.parse(localStorage.getItem("allNotes")) || [];
  let newText = prompt("Edit your note:", notes[index]);
  if(newText !== null && newText.trim() !== ""){
    notes[index] = newText;
    localStorage.setItem("allNotes", JSON.stringify(notes));
    showNotes();
  }
}

function toggleDark(){
  document.body.classList.toggle("dark");
}

function toggleChat(){
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display==="block" ? "none" : "block";
}

function chatBot(){
  const input = document.getElementById("chatInput").value.toLowerCase();
  let reply = "";
  if(input.includes("routine")) reply = "Today's routine: Math, English, ICT.";
  else if(input.includes("motivation")) reply = "Keep going, every day counts.";
  else if(input.includes("help")) reply = "Open menu and choose a page.";
  else reply = "I am study helper bot 🤖";
  document.getElementById("chatReply").innerText = reply;
}

window.onload = function(){
  showNotes();
}<script>
function square(){
  let v = parseFloat(document.getElementById("display").value);
  if(!isNaN(v)) document.getElementById("display").value = v*v;
}

function cube(){
  let v = parseFloat(document.getElementById("display").value);
  if(!isNaN(v)) document.getElementById("display").value = v*v*v;
}

function root(){
  let v = parseFloat(document.getElementById("display").value);
  if(!isNaN(v)) document.getElementById("display").value = Math.sqrt(v);
}
</script>
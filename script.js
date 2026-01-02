let participants = [];
let maxSlots = 10;

function join() {
  let name = document.getElementById("name").value.trim();

  if (name === "") {
    alert("Enter your name");
    return;
  }

  if (participants.length >= maxSlots) {
    alert("Slots full");
    return;
  }

  participants.push(name);
  document.getElementById("name").value = "";
  updateList();
}

function updateList() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  participants.forEach((p, i) => {
    let li = document.createElement("li");
    li.textContent = (i + 1) + ". " + p;
    list.appendChild(li);
  });

  document.getElementById("slots").textContent =
    maxSlots - participants.length;
}

function drawWinner() {
  if (participants.length === 0) {
    alert("No participants");
    return;
  }

  let index = Math.floor(Math.random() * participants.length);
  document.getElementById("winner").innerHTML =
    "🎉 Winner: <b>" + participants[index] + "</b>";
}


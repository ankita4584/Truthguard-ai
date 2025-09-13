// Initial accuracy value
let accuracy = 75;

// Function to update accuracy display
function updateAccuracy() {
  const accuracyText = document.getElementById("accuracyText");
  const recoveryBtn = document.getElementById("recoveryBtn");

  accuracyText.innerText = "Accuracy: " + accuracy + "%";

  if (accuracy < 50) {
    recoveryBtn.style.display = "block";
  } else {
    recoveryBtn.style.display = "none";
  }
}

// Function to handle sending messages
function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  if (input.value.trim() === "") return;

  // Add user message
  const userMessage = document.createElement("div");
  userMessage.classList.add("message", "user");
  userMessage.textContent = input.value;
  chatBox.appendChild(userMessage);

  // Bot reply
  setTimeout(() => {
    const botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");
    botMessage.textContent = "You said: " + input.value;
    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll
  }, 500);

  input.value = "";
}

// Function for Recovery button
function recoverAccuracy() {
  accuracy = 90; // Reset to high accuracy
  updateAccuracy();
}

// Run update at start
window.onload = function () {
  updateAccuracy();
  document.getElementById("recoveryBtn").addEventListener("click", recoverAccuracy);
};
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar.style.width === "250px") {
    sidebar.style.width = "0";
  } else {
    sidebar.style.width = "250px";
  }
}

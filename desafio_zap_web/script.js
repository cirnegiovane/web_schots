document.addEventListener("DOMContentLoaded", () => {
  const messageInput = document.getElementById("msg-input");
  const chatMessages = document.getElementById("msgschat");

  messageInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && messageInput.value.trim() !== "") {
      const textoMensagem = messageInput.value;

      enviarMensagem(textoMensagem);

      messageInput.value = "";
    }
  });

  function enviarMensagem(texto) {
    const novaMsgDiv = document.createElement("div");

    novaMsgDiv.classList.add("msg-enviada");

    novaMsgDiv.textContent = texto;

    chatMessages.appendChild(novaMsgDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
});

const chatbox = document.getElementById("chatbox");
const inputMensaje = document.getElementById("inputMensaje");
const btnEnviar = document.getElementById("btnEnviar");

let clienteIdentificado = false;
let clienteID = null;

// Simulamos IDs de clientes registrados
const clientesRegistrados = ["1234", "4321", "9876"];

function agregarMensaje(texto, clase) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", clase);
  msgDiv.textContent = texto;
  chatbox.appendChild(msgDiv);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function iniciarChat() {
  agregarMensaje(
    "¡Hola! Para comenzar, por favor ingresa tu ID de cliente:",
    "bot"
  );
}

function enviarMensaje() {
  const mensaje = inputMensaje.value.trim();
  if (!mensaje) return;

  agregarMensaje(mensaje, "user");

  if (!clienteIdentificado) {
    // Verificamos si el ID existe
    if (clientesRegistrados.includes(mensaje)) {
      clienteIdentificado = true;
      clienteID = mensaje;
      agregarMensaje(
        `ID reconocido. ¡Bienvenido cliente #${clienteID}! ¿En qué puedo ayudarte hoy?`,
        "bot"
      );
    } else {
      agregarMensaje(
        "ID no reconocido. ¿Quieres registrarte como nuevo cliente? (sí/no)",
        "bot"
      );
    }
  } else {
    procesarConversacion(mensaje.toLowerCase());
  }

  inputMensaje.value = "";
  inputMensaje.focus();
}

function procesarConversacion(mensaje) {
  const respuestas = {
    saludo: ["hola", "buenos días", "buenas", "hey", "hi"],
    despedida: ["adiós", "chao", "hasta luego", "nos vemos"],
    comoEstas: ["cómo estás", "que tal", "cómo va"],
  };

  if (respuestas.saludo.some((palabra) => mensaje.includes(palabra))) {
    agregarMensaje("¡Hola! ¿En qué puedo ayudarte hoy?", "bot");
  } else if (respuestas.despedida.some((palabra) => mensaje.includes(palabra))) {
    agregarMensaje("¡Hasta luego! Que tengas un buen día.", "bot");
    inputMensaje.disabled = true;
    btnEnviar.disabled = true;
  } else if (
    respuestas.comoEstas.some((palabra) => mensaje.includes(palabra))
  ) {
    agregarMensaje("Estoy bien, gracias por preguntar. ¿Y tú?", "bot");
  } else if (mensaje.includes("tu nombre")) {
    agregarMensaje("Soy un chatbot simple creado para ayudarte.", "bot");
  } else if (mensaje === "salir") {
    agregarMensaje("Terminando la conversación. ¡Adiós!", "bot");
    inputMensaje.disabled = true;
    btnEnviar.disabled = true;
  } else if (mensaje === "sí" || mensaje === "si") {
    // Registro simulado
    agregarMensaje(
      "Perfecto, para registrarte necesitamos tus datos. Por ahora esto es una demo, ¡gracias por confiar en nosotros!",
      "bot"
    );
    agregarMensaje("La sesión finalizará aquí. Por favor recarga para comenzar de nuevo.", "bot");
    inputMensaje.disabled = true;
    btnEnviar.disabled = true;
  } else if (mensaje === "no") {
    agregarMensaje("Entendido. Si cambias de opinión, vuelve cuando quieras.", "bot");
    inputMensaje.disabled = true;
    btnEnviar.disabled = true;
  } else {
    agregarMensaje("No entiendo eso. ¿Puedes intentarlo de otra forma?", "bot");
  }
}

// Eventos
btnEnviar.addEventListener("click", enviarMensaje);
inputMensaje.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    enviarMensaje();
  }
});

// Iniciar chat
iniciarChat();

document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatWindow = document.getElementById("chatWindow");
  const sendPDFButton = document.getElementById("sendPDF");
  const pdfFrame = document.getElementById("pdfFrame");
  const pdfViewer = document.getElementById("pdfViewer");
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");

  // ===== Função para adicionar mensagens ao chat =====
  function addMessage(content, sender = "user", isHTML = false) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    if (isHTML) {
      msg.innerHTML = content;
    } else {
      msg.textContent = content;
    }
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  // ===== Simulação de resposta da IA =====
  function aiResponse(userText) {
    setTimeout(() => {
      let reply;
      if (userText.toLowerCase().includes("extrato")) {
        reply = "📊 Entendido! Assim que você enviar seu PDF, vou analisar seus gastos e receitas.";
      } else {
        reply = "🤖 Estou processando sua mensagem. Em breve trarei insights financeiros.";
      }
      addMessage(reply, "system");
    }, 1000);
  }

  // ===== Evento de envio do chat =====
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";
    aiResponse(text);
  });

  // ===== Função para lidar com PDF =====
  function handleFile(file) {
    if (file && file.type === "application/pdf") {
      const reader = new FileReader();
      reader.onload = () => {
        // Substitui PDF anterior
        localStorage.setItem("uploadedPDF", reader.result);

        // Atualiza visualizador principal
        pdfFrame.src = reader.result;
        pdfViewer.style.display = "block";
      };
      reader.readAsDataURL(file);
    } else {
      alert("Por favor, envie apenas arquivos PDF.");
    }
  }

  // ===== Drag & Drop =====
  dropZone.addEventListener("click", () => fileInput.click());

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    handleFile(e.dataTransfer.files[0]);
  });

  fileInput.addEventListener("change", (e) => {
    handleFile(e.target.files[0]);
  });

  // ===== Enviar PDF como mensagem com pré-visualização =====
  sendPDFButton.addEventListener("click", () => {
    const savedPDF = localStorage.getItem("uploadedPDF");
    if (savedPDF) {
      // Mensagem com preview embutido + botão excluir
      const pdfMessage = document.createElement("div");
      pdfMessage.classList.add("message", "user");
      pdfMessage.innerHTML = `
        📄 PDF carregado:<br>
        <iframe src="${savedPDF}" width="100%" height="200px" style="border:1px solid #ccc; border-radius:6px;"></iframe>
        <br><button class="delete-pdf">Excluir PDF</button>
      `;
      chatWindow.appendChild(pdfMessage);
      chatWindow.scrollTop = chatWindow.scrollHeight;

      // Remove da visualização principal
      pdfViewer.style.display = "none";
      pdfFrame.src = "";

      // Resposta da IA simulada
      setTimeout(() => {
        addMessage("✅ Recebi seu PDF! Vou analisar os dados em breve.", "system");
      }, 1000);

      // Evento para excluir PDF
      const deleteBtn = pdfMessage.querySelector(".delete-pdf");
      deleteBtn.addEventListener("click", () => {
        localStorage.removeItem("uploadedPDF");
        pdfMessage.remove();
        addMessage("❌ PDF removido.", "system");
      });
    } else {
      alert("Nenhum PDF foi carregado ainda. Arraste ou selecione um arquivo primeiro.");
    }
  });

  // ===== Se já houver PDF salvo, mostrar ao carregar =====
  const savedPDF = localStorage.getItem("uploadedPDF");
  if (savedPDF) {
    pdfFrame.src = savedPDF;
    pdfViewer.style.display = "block";
  }
});

// Abre os links em outra aba sem dar acesso à página original (noopener).
function abrirEmNovaAba(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("repoButton").addEventListener("click", () => {
  abrirEmNovaAba("https://github.com/pefalne/cuida-pet");
});

document.getElementById("figmaButton").addEventListener("click", () => {
  abrirEmNovaAba(
    "https://www.figma.com/proto/EN3sk3hj8FlvtYPmqeGu8Y/Cuida-Pet---APP-MOBILE?node-id=0-1&t=YJtZDubDTFz4OdRe-1"
  );
});

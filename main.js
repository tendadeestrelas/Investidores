/* =======================================
   SISTEMA DE IDIOMAS (PT / EN / ES)
======================================= */

function setLang(lang) {
  // esconde tudo
  document.querySelectorAll("[data-lang]").forEach(el => {
    el.classList.add("lang-hidden");
  });

  // mostra somente a língua escolhida
  document.querySelectorAll(`[data-lang="${lang}"]`).forEach(el => {
    el.classList.remove("lang-hidden");
  });

  // salva na URL
  history.replaceState(null, null, "#lang=" + lang);
}

/* =======================================
   AUTO-DETECÇÃO
======================================= */

(function() {
  const hash = location.hash.replace("#lang=", "");

  if (["pt","en","es"].includes(hash)) {
    setLang(hash);
    return;
  }

  const nav = navigator.language.toLowerCase();

  if (nav.startsWith("en")) setLang("en");
  else if (nav.startsWith("es")) setLang("es");
  else setLang("pt"); // padrão Brasil
})();

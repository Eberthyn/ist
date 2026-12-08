/* <curso-destaque titulo="Leitura Complementar" icone="file-earmark-text">
     <p>Qualquer conteúdo HTML.</p>
   </curso-destaque>
   Caixa de destaque (leitura complementar, saiba mais, atenção…).
   "icone" é um nome do Bootstrap Icons. */
(function () {
  const { Componente, definir, esc, icone } = window.Curso;

  definir(
    "curso-destaque",
    class extends Componente {
      montar() {
        const corpo = document.createElement("div");
        corpo.className = "destaque__corpo";
        corpo.append(...this.childNodes);

        const caixa = document.createElement("aside");
        caixa.className = `destaque ${this.attr("cor") === "verde" ? "destaque--verde" : ""}`;
        const nomeIcone = this.attr("icone", "file-earmark-text");
        caixa.innerHTML = `
        <p class="destaque__titulo">${nomeIcone ? icone(nomeIcone) : ""} ${esc(this.attr("titulo", "Saiba mais"))}</p>`;
        caixa.append(corpo);
        this.append(caixa);
      }
    },
  );
})();

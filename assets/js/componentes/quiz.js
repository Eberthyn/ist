/* <curso-quiz>
     <p>Enunciado da questão…</p>
     <curso-item titulo="Texto da alternativa A">
       <p><strong>A alternativa A está incorreta.</strong> Feedback…</p>
     </curso-item>
     <curso-item correta titulo="Texto da alternativa B"> … </curso-item>
     …
   </curso-quiz>
   Questão de múltipla escolha com feedback por alternativa.
   - Tudo que não é <curso-item> vira o enunciado.
   - Cada <curso-item> é uma alternativa; o conteúdo dele é o feedback.
     Texto com itálico/negrito: use <curso-titulo> em vez do atributo.
   - "correta" marca o gabarito.
   - O número ("Questão 01") e as letras (A, B, C…) são automáticos.
   - Ao escolher, a alternativa fica verde (correta) ou vermelha (incorreta)
     e o feedback aparece logo abaixo. Dá para trocar a resposta. */
(function () {
  const { Componente, definir, novoId, lerItens, criar } = window.Curso;
  const LETRAS = 'ABCDEFGHIJ';

  definir('curso-quiz', class extends Componente {
    montar() {
      const itens = lerItens(this);
      itens.forEach(({ item }) => item.remove());
      const enunciado = [...this.childNodes];

      const numero = [...document.querySelectorAll('curso-quiz')].indexOf(this) + 1;
      const id = novoId('quiz');

      const questao = criar('fieldset', 'quiz');
      questao.innerHTML = `<legend class="quiz__numero">Questão ${String(numero).padStart(2, '0')}</legend>`;
      questao.append(criar('div', 'quiz__enunciado', enunciado));

      const lista = criar('ul', 'quiz__alternativas');
      const feedback = criar('div', 'quiz__feedback');
      feedback.setAttribute('aria-live', 'polite');
      feedback.hidden = true;

      itens.forEach(({ titulo, conteudo, item }, i) => {
        const correta = item.hasAttribute('correta');
        const letra = LETRAS[i];
        const li = criar('li', 'quiz__alternativa');
        li.innerHTML = `
          <label class="quiz__rotulo">
            <input class="quiz__opcao" type="radio" name="${id}" value="${letra}">
            <span>${letra}) ${titulo}</span>
          </label>`;
        const textoFeedback = criar('div', '', conteudo);

        li.querySelector('input').addEventListener('change', () => {
          lista.querySelectorAll('.quiz__alternativa').forEach((outra) =>
            outra.classList.remove('quiz__alternativa--correta', 'quiz__alternativa--incorreta'));
          li.classList.add(correta ? 'quiz__alternativa--correta' : 'quiz__alternativa--incorreta');
          feedback.className = `quiz__feedback quiz__feedback--${correta ? 'correta' : 'incorreta'}`;
          feedback.replaceChildren(...textoFeedback.cloneNode(true).childNodes);
          feedback.hidden = false;
        });
        lista.append(li);
      });

      questao.append(lista, feedback);
      this.replaceChildren(questao);
    }
  });
})();

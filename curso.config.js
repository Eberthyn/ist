/* =====================================================================
   CONFIGURAÇÃO DO CURSO
   Único arquivo que descreve a estrutura: título, módulos, aulas e links.
   Menu lateral, trilha (breadcrumb), botões Voltar/Avançar e cards da
   home são gerados a partir daqui.

   - "arquivo" é o caminho a partir da raiz do curso.
   - Página sem "arquivo" aparece no menu como texto (ainda não publicada).
   ===================================================================== */
window.CURSO_CONFIG = {
  titulo: {
    chamada: "Diretrizes para o diagnóstico de",
    destaque: ["Infecções Sexualmente", "Transmissíveis"],
  },

  home: "index.html",

  // Links da barra superior
  extras: [
    { rotulo: "Créditos", icone: "list-ul", arquivo: "creditos.html" },
    {
      rotulo: "Referências",
      icone: "file-earmark-text",
      arquivo: "referencias.html",
    },
  ],

  // emBreve: true mostra a etiqueta "Em breve" no card do módulo na home.
  modulos: [
    {
      numero: 1,
      titulo: "Diretrizes para o diagnóstico de infecção por HIV",
      introducao: { arquivo: "modulo1/introducao.html" },
      aulas: [
        {
          titulo:
            "Introdução ao HIV: o vírus, sua estrutura e dados epidemiológicos",
          arquivo: "modulo1/aula1.html",
        },
        {
          titulo: "Diagnóstico de infecção por HIV: métodos e tecnologias",
          arquivo: "modulo1/aula2.html",
        },
        { titulo: "Cuidados com o usuário", arquivo: "modulo1/aula3.html" },
      ],
      resumo: { arquivo: "modulo1/resumo.html" },
      atividade: { arquivo: "modulo1/atividade.html" },
    },
    {
      numero: 2,
      titulo: "Diretrizes para o diagnóstico da sífilis",
      introducao: { arquivo: "modulo2/introducao.html" },
      aulas: [
        {
          titulo:
            "Introdução à sífilis: o agente etiológico, formas de transmissão, manifestações clínicas e dados epidemiológicos",
          arquivo: "modulo2/aula1.html",
        },
        {
          titulo:
            "Diagnóstico laboratorial: testes e interpretação de resultados",
          arquivo: "modulo2/aula2.html",
        },
        {
          titulo: "Fluxogramas de diagnóstico: a investigação sequencial",
          arquivo: "modulo2/aula3.html",
        },
        {
          titulo: "Tratamento e acompanhamento",
          arquivo: "modulo2/aula4.html",
        },
      ],
      resumo: { arquivo: "modulo2/resumo.html" },
      atividade: { arquivo: "modulo2/atividade.html" },
    },
    {
      numero: 3,
      titulo: "Diagnósticos das hepatites A, B, C, D e E",
      tituloBanner:
        'Diagnósticos das hepatites A, B, C, D <span class="minuscula">e</span> E',
      introducao: { arquivo: "modulo3/introducao.html" },
      aulas: [
        {
          titulo:
            "Aspectos introdutórios: conceituação básica de hepatites virais e epidemiologia geral",
          arquivo: "modulo3/aula1.html",
        },
        { titulo: "Hepatite A", arquivo: "modulo3/aula2.html" },
        { titulo: "Hepatite B", arquivo: "modulo3/aula3.html" },
        { titulo: "Hepatite C", arquivo: "modulo3/aula4.html" },
        { titulo: "Hepatite D", arquivo: "modulo3/aula5.html" },
        { titulo: "Hepatite E", arquivo: "modulo3/aula6.html" },
        {
          titulo: "Investigação das Hepatites Virais: estratégias e desafios",
          arquivo: "modulo3/aula7.html",
        },
      ],
      resumo: { arquivo: "modulo3/resumo.html" },
      atividade: { arquivo: "modulo3/atividade.html" },
    },
    {
      numero: 4,
      titulo:
        "Diretrizes para o diagnóstico da gonorreia, da clamídia, HTLV e de outras IST",
      introducao: { arquivo: "modulo4/introducao.html" },
      aulas: [
        {
          titulo:
            "Introdução à gonorreia, clamídia e outras ISTs: agentes de infecções, sinais e sintomas",
          arquivo: "modulo4/aula1.html",
        },
        { titulo: "Diagnósticos sindrômicos", arquivo: "modulo4/aula2.html" },
        {
          titulo: "Testes para diagnóstico das ISTs bacterianas e tricomoníase",
          arquivo: "modulo4/aula3.html",
        },
        {
          titulo: "Testes para diagnóstico da infecção causada pelo HTLV",
          arquivo: "modulo4/aula4.html",
        },
      ],
      resumo: { arquivo: "modulo4/resumo.html" },
      atividade: { arquivo: "modulo4/atividade.html" },
    },
    {
      numero: 5,
      titulo:
        "Coleta de sangue para diagnóstico laboratorial do HIV, sífilis, hepatites virais e outras IST",
      introducao: { arquivo: "modulo5/introducao.html" },
      aulas: [
        {
          titulo:
            "Preparação para a coleta de amostras para diagnóstico de IST",
          arquivo: "modulo5/aula1.html",
        },
        { titulo: "Coleta de sangue", arquivo: "modulo5/aula2.html" },
        {
          titulo: "Do processamento das amostras à liberação do resultado",
          arquivo: "modulo5/aula3.html",
        },
        { titulo: "Tipos de exames e POP", arquivo: "modulo5/aula4.html" },
      ],
      resumo: { arquivo: "modulo5/resumo.html" },
      atividade: { arquivo: "modulo5/atividade.html" },
    },
  ],

  encerramento: { arquivo: "encerramento.html" },
};

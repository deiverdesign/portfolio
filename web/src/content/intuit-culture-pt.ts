/**
 * Conteúdo SÓ da versão em português do case Intuit: a camada cultural
 * ("Contexto EUA") para leitores brasileiros e a reflexão sobre pesquisar
 * em outro país. Não existe versão em inglês, então não entra no catálogo
 * `site-copy` (que exige texto nos dois idiomas por chave).
 * Os fatos sobre EUA vieram de College Board, StudentAid.gov, Intuit,
 * Serasa e Common App; as leituras sobre o Brasil são observação do autor.
 */
export interface IntuitCultureItem {
  title: string;
  /** Explicações "Contexto EUA", em blocos de citação. */
  context?: string[];
  body: string;
}

export const INTUIT_CULTURE_PT = {
  eyebrow: "Pesquisa fora de casa",
  title: "Pesquisar em um país que não é o meu",
  intro:
    "Um discovery fora de casa exige entender o sistema e, além dele, o que o sistema significa para quem vive nele. Estes são exemplos do que isso pediu.",
  contextLabel: "Contexto EUA",
  items: [
    {
      title: "Por que a Intuit quer estar presente aos 17 e 18 anos",
      context: [
        "A Intuit é a empresa do TurboTax (declaração de imposto de renda), do QuickBooks (contabilidade para pequenos negócios), do Credit Karma (consulta de score de crédito) e do Mailchimp (marketing por e-mail). Nos EUA, cada pessoa declara o próprio imposto todo ano, e muita gente usa software para isso.",
        "Aos 18 anos a pessoa é adulta perante a lei, e muitos jovens vão estudar em outra cidade ou outro estado, morando em alojamentos da universidade. Costuma ser a primeira vez que gerenciam dinheiro sozinhos.",
      ],
      body: "Sem esse pano de fundo, o briefing parece estranho. Com ele, faz sentido o público ser tão jovem: ser conhecida cedo é parte do plano.",
    },
    {
      title: "Instituições sem equivalente direto",
      context: [
        "No Brasil, a universidade pública é gratuita e há programas como ProUni e FIES. Nos EUA, mesmo universidades públicas cobram mensalidade: em 2025-26, a média para quem estuda no próprio estado foi de cerca de US$ 11.950 por ano, e o orçamento total com moradia e outros custos passa de US$ 30.000 (College Board).",
        "Boa parte dos alunos financia o estudo com ajuda do governo. Para isso, o aluno e, em geral, a família preenchem todo ano o FAFSA, um formulário federal gratuito. Depois, cada universidade envia uma carta de oferta (aid offer) com bolsas, auxílios e empréstimos. Os empréstimos podem ser recusados ou aceitos em valor menor, e uma parte dos alunos não sabe disso.",
      ],
      body: "O financial aid office, setor da universidade que explica tudo isso, é uma peça central do sistema e não tem espelho exato no Brasil. Foi por ele que chegamos aos estudantes.",
    },
    {
      title: "O número que organiza a vida adulta",
      context: [
        "Nos EUA, o score é um número (em geral de 300 a 850) calculado a partir do histórico de crédito. Ele pesa na hora de alugar um imóvel, abrir um cartão ou financiar um carro, e na maioria dos estados também influencia o preço do seguro de carro. Quem não tem histórico também não tem score, por isso começar cedo importa. Ele se constrói ao longo do tempo.",
        "No Brasil, a conversa do dia a dia para o jovem costuma ser outra: o nome está “limpo” ou “sujo” no Serasa ou no SPC? É uma condição de sim ou não, e não um número que se persegue. Essa é uma leitura minha, a partir de quem vive aqui, e não um dado de pesquisa.",
      ],
      body: "Nas entrevistas, um aluno já planejava compras para elevar o score e, anos depois, comprar carro e casa. Como brasileiro, isso me surpreendeu: na minha experiência, o jovem responsável aqui começa poupando no primeiro emprego, e o score raramente entra na conversa. O score aparecia também em decisões sobre amizade e moradia, como com quem aceitar morar, o que faz sentido onde proprietários costumam checar o crédito de cada pessoa em um aluguel em grupo. Para eles, o score é um meio para metas de longo prazo.",
    },
    {
      title: "A mesma frase, outro contexto",
      body: "O “eu mereço” que reconhecemos no Brasil apareceu lá também. Mas os gastos que o acompanham são outros: pedir comida por app (o DoorDash, equivalente ao iFood), sair com amigos, a vida social das irmandades (fraternities e sororities). Reconhecer a frase não bastava. Era preciso entender o custo e o código social de cada gasto.",
    },
    {
      title: "A família é um fator, e não uma só",
      context: [
        "Aluno de primeira geração (first-gen) é, na definição mais usada, aquele cujos pais não têm diploma de bacharelado.",
      ],
      body: "Nos EUA, um pai ou irmão mais velho que já passou pelo processo funciona como uma camada de confirmação: “sim, é assim mesmo”. Falar com filhos de imigrantes e com quem chegou mais tarde ao país mostrou que “o americano” não é um perfil único.",
    },
    {
      title: "Termos que parecem de outro idioma",
      body: "O jargão financeiro já era difícil para um jovem americano. Para quem pesquisa de fora, são duas camadas de tradução. Por isso estudantes, equipe de auxílio financeiro e coordenadores foram nossos intérpretes: eu não tinha como julgar sozinho o que um termo significava na prática.",
    },
  ] satisfies IntuitCultureItem[],
  /** Item extra só do PT em "O que ficou em aberto". */
  openExtra:
    "Se a nossa leitura de um sistema que não é o do nosso país era sempre a certa. Reduzimos o risco com intérpretes locais, mas não o eliminamos.",
};

import type { Landing } from "@/components/price/SeoLanding";

const guias = [
  { href: "/blog/como-saber-se-um-desconto-e-real", label: "Como saber se um desconto é real: 5 passos" },
  { href: "/blog/desconto-maquiado-como-identificar", label: "Desconto maquiado: como identificar" },
  { href: "/blog/como-comparar-precos-entre-lojas", label: "Como comparar preços entre lojas" },
  { href: "/metodologia", label: "Como julgamos cada preço (metodologia aberta)" },
];

export const BUSCADOR: Landing = {
  path: "/buscador-de-precos",
  eyebrow: "Buscador de preços · comparador com histórico",
  title: "Buscador de preços",
  titleSoft: "com histórico e veredito.",
  lead: "Busque qualquer produto pelo nome ou cole o link da loja. O Dopamina compara o menor preço entre as lojas, mostra quanto o produto costuma custar e diz se o preço de hoje está bom.",
  steps: [
    { title: "Busque o produto", text: "Digite o nome e o modelo ou cole o link da oferta de uma loja como Amazon, Mercado Livre, Magalu ou KaBuM!." },
    { title: "Compare as lojas", text: "Veja o menor preço de hoje entre as lojas que vendem o mesmo modelo, com a hora da consulta." },
    { title: "Confira o histórico", text: "O gráfico mostra o preço dia a dia e o veredito diz se é desconto real, preço comum ou maquiado." },
  ],
  listTitle: "Preços de hoje, com veredito.",
  order: "desconto",
  faq: [
    { question: "O que é um buscador de preços?", answer: "É uma ferramenta que procura o mesmo produto em várias lojas e mostra onde ele está mais barato. O Dopamina vai além do preço de hoje: guarda o histórico de cada produto e diz se o valor está abaixo, igual ou acima do que ele costuma custar." },
    { question: "Qual a diferença entre buscador de preços e histórico de preços?", answer: "O buscador mostra quem vende mais barato agora. O histórico mostra quanto o produto custou nos últimos dias. Juntos, respondem as duas perguntas: onde comprar e se vale comprar hoje." },
    { question: "De quais lojas vêm os preços?", answer: "Os preços vêm da fonte pública Buscapé, que reúne ofertas de lojas como Amazon, Mercado Livre, Magalu, KaBuM! e outras. Cada página mostra a data e a hora da consulta." },
    { question: "O buscador de preços é grátis?", answer: "Sim. É grátis, não precisa de cadastro e não tem links de afiliado: o Dopamina não ganha nada da loja em que você compra." },
    { question: "Posso ser avisado quando o preço baixar?", answer: "Sim. Na página do produto, ative o alerta de preço e escolha um valor. Você recebe um aviso quando o menor preço chegar nele." },
  ],
  related: [{ href: "/historico-de-precos", label: "Histórico de preços de qualquer produto" }, { href: "/desconto-real", label: "Verificar se um desconto é real" }, ...guias],
};

export const HISTORICO: Landing = {
  path: "/historico-de-precos",
  eyebrow: "Histórico de preços · gráfico dia a dia",
  title: "Histórico de preços",
  titleSoft: "de qualquer produto.",
  lead: "Veja quanto um produto custou nos últimos dias, o menor preço do período e o preço típico. Busque pelo nome ou cole o link da loja e confira o gráfico antes de comprar.",
  steps: [
    { title: "Menor preço do dia", text: "Registramos o menor preço entre as lojas que vendem o mesmo modelo, todos os dias." },
    { title: "Preço típico", text: "A mediana do período mostra quanto o produto costuma custar, sem se deixar levar por um dia fora da curva." },
    { title: "Veredito", text: "Comparamos o preço de hoje com o histórico e dizemos se é desconto real, preço comum, acima do normal ou maquiado." },
  ],
  listTitle: "Histórico ao vivo dos mais buscados.",
  order: "maquiado",
  faq: [
    { question: "Como ver o histórico de preço de um produto?", answer: "Busque o produto pelo nome ou cole o link da loja no campo acima. A página do produto mostra o gráfico de preços dia a dia, o menor preço do período e o preço típico." },
    { question: "Quantos dias de histórico aparecem?", answer: "O gráfico mostra até cerca de 40 dias. Para dar um veredito, o Dopamina precisa de pelo menos 14 dias de preços; com menos que isso, avisa que ainda não dá para afirmar." },
    { question: "Por que olhar o histórico antes de comprar?", answer: "Porque o preço riscado (\"de/por\") é escolhido pela loja. Só o histórico mostra se o produto subiu antes da promoção ou se o preço de hoje é mesmo menor do que o normal." },
    { question: "O histórico inclui frete e cupom?", answer: "Não. O histórico usa o menor preço anunciado entre as lojas. Frete, cupom e cashback ficam de fora, então confira o valor final no carrinho." },
  ],
  related: [{ href: "/buscador-de-precos", label: "Buscador de preços com comparação entre lojas" }, { href: "/desconto-real", label: "Verificar se um desconto é real" }, ...guias],
};

export const DESCONTO: Landing = {
  path: "/desconto-real",
  eyebrow: "Busca de descontos · desconto real ou falso",
  title: "Desconto real ou maquiado?",
  titleSoft: "Verifique antes de pagar.",
  lead: "Busque descontos com segurança: digite o produto ou cole o link da promoção e veja se o preço de hoje está mesmo abaixo do que ele costuma custar, com base no histórico.",
  steps: [
    { title: "Cole a promoção", text: "Digite o produto ou cole o link da oferta que você viu na loja, no Instagram ou no grupo de promoções." },
    { title: "Compare com o normal", text: "Mostramos o preço típico (mediana) e o menor preço do período para comparar com o \"desconto\" anunciado." },
    { title: "Veja o veredito", text: "Desconto real, abaixo do normal, preço comum, acima do normal ou desconto maquiado, com regras públicas." },
  ],
  listTitle: "Descontos de hoje, conferidos.",
  order: "desconto",
  faq: [
    { question: "Como saber se um desconto é real?", answer: "Compare o preço de hoje com o histórico do mesmo produto, e não com o preço riscado. No Dopamina, um desconto é real quando o preço é igual ou menor que o mínimo do período e está pelo menos 3% abaixo da mediana." },
    { question: "O que é desconto falso ou maquiado?", answer: "É quando o preço sobe nas semanas anteriores e depois \"cai\" de volta ao valor de antes. O Dopamina marca como maquiado quando o preço subiu 8% ou mais nas duas semanas anteriores e hoje voltou para perto do patamar normal." },
    { question: "Onde encontrar descontos de verdade hoje?", answer: "A lista acima mostra produtos muito buscados com o veredito de hoje. Os marcados como \"Desconto real\" ou \"Abaixo do normal\" estão abaixo do preço típico, segundo o histórico." },
    { question: "O Dopamina mostra cupons?", answer: "Não. O veredito usa o menor preço anunciado entre as lojas. Cupom, frete e cashback não entram no cálculo; confira o valor final na loja." },
  ],
  related: [{ href: "/buscador-de-precos", label: "Buscador de preços com comparação entre lojas" }, { href: "/historico-de-precos", label: "Histórico de preços de qualquer produto" }, ...guias],
};

export const LANDINGS = [BUSCADOR, HISTORICO, DESCONTO];

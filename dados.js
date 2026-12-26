// ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR.

const EMPRESA = {
  nome: "VIP Instalação Projetada",
  cidade: "São Paulo - Zona Norte",
  whatsapp: "5511982334485", // só números, com 55 e DDD. Exemplo de formato: 55DDDNUMERO
  email: "vipinstalacaoprojetada@gmail.com", // sem acentos nem ç
};

// Cada serviço vira um disjuntor no quadro da página inicial.
const SERVICOS = [
  "Projeto elétrico residencial",
  "Projeto de entrada de energia",
  "Laudos técnicos",
  "Vistoria",
  "Instalação completa",
  "Quadro e disjuntores",
  "Comandos elétricos",
  "Tomadas e interruptores",
  "Iluminação",
  "Chuveiro elétrico",
  "Ponto para ar-condicionado",
  "Carregador de carro elétrico",
  "Infra e fiação para rede de computador",
  "Instalação de câmeras",
  "Curto-circuito e reparos",
];

// Etapas de uma obra, na ordem.
const ETAPAS = ["Eletrodutos", "Cabos", "Quadro", "Acabamento", "Testes"];

// OBRAS
// situacao: "instalacao" ou "concluido"
// etapa:    em qual etapa está (1 a 5), só para obras em instalação
// foto:     coloque a imagem na pasta "fotos" e escreva, por exemplo, "fotos/quadro.jpg"
// exemplo:  true mostra o aviso "Exemplo, foto ilustrativa". Nas obras reais, apague
//           essa linha e troque a foto por uma sua.
// Os exemplos só aparecem no seu computador. No site publicado, ficam escondidos.
// Peça autorização ao cliente antes de publicar e não mostre o endereço.
const OBRAS = [
  {
    titulo: "Instalação elétrica de casa térrea",
    local: "Bairro da obra",
    situacao: "instalacao",
    etapa: 2,
    descricao: "Descreva o que está sendo feito: circuitos, pontos de tomada e iluminação.",
    foto: "fotos/instalador.jpg",
    exemplo: true,
  },
  {
    titulo: "Troca de quadro de distribuição",
    local: "Bairro da obra",
    situacao: "instalacao",
    etapa: 4,
    descricao: "Conte qual era o problema do quadro antigo e o que muda com o novo.",
    foto: "fotos/caixa.jpg",
    exemplo: true,
  },
  {
    titulo: "Iluminação de sala comercial",
    local: "Bairro da obra",
    situacao: "concluido",
    data: "Mês e ano",
    descricao: "Diga o que foi entregue e, se puder, mostre uma foto do resultado.",
    foto: "fotos/lampadas.jpg",
    exemplo: true,
  },
  {
    titulo: "Circuito exclusivo para chuveiro",
    local: "Bairro da obra",
    situacao: "concluido",
    data: "Mês e ano",
    descricao: "Explique o serviço em palavras simples, como contaria ao cliente.",
    foto: "fotos/multimetro.jpg",
    exemplo: true,
  },
];

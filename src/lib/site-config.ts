export const siteConfig = {
  name: "Josué Franco",
  brand: "JOSUÉ FRANCO",
  description:
    "Atuação jurídica pautada pela estratégia, responsabilidade e excelência profissional.",

  // Preencher após confirmação dos dados oficiais.
  lawyerName: "Josué Franco",
  oab: "",
  email: "",
  phone: "",
  whatsappNumber: "" as string,

  // Não publicar endereço sem confirmação.
  address: "",

  // Inserir fotografia e biografia reais na próxima etapa.
  portrait: "/images/josue-franco.jpg",

  navigation: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Contato", href: "#contato" },
  ],

  practiceAreas: [
    {
      number: "01",
      title: "Direito Civil",
      description:
        "Consultoria e atuação em questões relacionadas às relações civis e obrigações.",
      icon: "scale",
    },
    {
      number: "02",
      title: "Direito de Família",
      description:
        "Atuação em questões familiares, patrimoniais e relações pessoais.",
      icon: "users",
    },
    {
      number: "03",
      title: "Direito Empresarial",
      description:
        "Orientação jurídica para relações empresariais e questões societárias.",
      icon: "briefcase",
    },
    {
      number: "04",
      title: "Direito do Consumidor",
      description:
        "Atuação em relações de consumo e proteção dos direitos do consumidor.",
      icon: "shield-check",
    },
  ],
} as const;

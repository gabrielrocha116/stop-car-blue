import {
  Gauge,
  Wrench,
  ShieldCheck,
  Users,
  Sparkles,
  MessageCircleHeart,
  ScanSearch,
  ClipboardList,
  Hammer,
  CircleCheckBig,
  PackageCheck,
  Droplets,
  CarFront,
  Cog,
  Disc3,
  Waves,
  Snowflake,
  Radar,
  MoveHorizontal,
  Scale,
  Settings2,
  CircuitBoard,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Início", href: "#hero" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

export type Differential = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const differentials: Differential[] = [
  {
    icon: ScanSearch,
    title: "Diagnóstico computadorizado",
    description:
      "Scanners de última geração identificam cada falha com precisão antes de qualquer intervenção.",
  },
  {
    icon: Gauge,
    title: "Equipamentos modernos",
    description:
      "Elevadores, alinhadoras 3D e ferramental de alta performance para carros esportivos e importados.",
  },
  {
    icon: Users,
    title: "Mecânicos especializados",
    description:
      "Equipe treinada e certificada em marcas de alta performance, com atualização constante.",
  },
  {
    icon: PackageCheck,
    title: "Peças de qualidade",
    description:
      "Trabalhamos apenas com peças originais ou homologadas, sem atalhos que comprometam o resultado.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia dos serviços",
    description:
      "Cada serviço executado sai com garantia formal, por escrito, sem letras miúdas.",
  },
  {
    icon: MessageCircleHeart,
    title: "Atendimento transparente",
    description:
      "Orçamento detalhado, acompanhamento em tempo real e comunicação clara do início ao fim.",
  },
];

export type Service = {
  slug: string;
  icon: LucideIcon;
  image: string;
  title: string;
  short: string;
  description: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "troca-de-oleo",
    icon: Droplets,
    image: "/images/gallery/gallery-wheel-caliper.jpg",
    title: "Troca de óleo",
    short: "Lubrificação premium para máxima proteção do motor.",
    description:
      "Utilizamos óleos sintéticos de alta performance, homologados para motores esportivos e turbo, com troca de filtro e checagem completa de níveis.",
    highlights: ["Óleo 100% sintético", "Filtro original", "Checagem de 12 pontos"],
  },
  {
    slug: "revisao",
    icon: ClipboardList,
    image: "/images/gallery/gallery-workbench.jpg",
    title: "Revisão completa",
    short: "Checklist minucioso seguindo o padrão de fábrica.",
    description:
      "Revisão programada respeitando as especificações do fabricante, com relatório fotográfico e recomendações priorizadas por segurança.",
    highlights: ["Relatório fotográfico", "Padrão de fábrica", "Recomendações priorizadas"],
  },
  {
    slug: "motor",
    icon: Cog,
    image: "/images/gallery/gallery-shop-bay.jpg",
    title: "Motor",
    short: "Diagnóstico, reparo e otimização de performance.",
    description:
      "Da manutenção preventiva à retífica, cuidamos do coração do seu carro com ferramentas de medição de precisão e peças homologadas.",
    highlights: ["Retífica de precisão", "Ajuste de performance", "Teste dinamométrico"],
  },
  {
    slug: "freios",
    icon: Disc3,
    image: "/images/gallery/gallery-wheel-caliper.jpg",
    title: "Freios",
    short: "Segurança em primeiro lugar, sempre.",
    description:
      "Discos, pastilhas, fluido e sistemas ABS/EBD revisados com equipamentos que medem cada milímetro de desgaste.",
    highlights: ["Discos e pastilhas premium", "Sangria completa", "Diagnóstico ABS/EBD"],
  },
  {
    slug: "suspensao",
    icon: Waves,
    image: "/images/gallery/gallery-front-detail.jpg",
    title: "Suspensão",
    short: "Conforto e dirigibilidade sem abrir mão do esporte.",
    description:
      "Amortecedores, molas e braços revisados para devolver a estabilidade e o comportamento esportivo original do veículo.",
    highlights: ["Amortecedores esportivos", "Geometria original", "Teste em bancada"],
  },
  {
    slug: "ar-condicionado",
    icon: Snowflake,
    image: "/images/gallery/gallery-signage.jpg",
    title: "Ar-condicionado",
    short: "Climatização perfeita em qualquer estação.",
    description:
      "Higienização, recarga de gás e reparo de compressores com detecção de vazamento por câmera de UV.",
    highlights: ["Detecção de vazamento UV", "Recarga de gás", "Higienização completa"],
  },
  {
    slug: "scanner",
    icon: Radar,
    image: "/images/gallery/gallery-workbench.jpg",
    title: "Scanner automotivo",
    short: "Leitura completa de módulos eletrônicos.",
    description:
      "Diagnóstico multimarca com scanners profissionais, leitura de falhas ativas e histórico, e apagamento seguro após reparo.",
    highlights: ["Multimarca", "Leitura em tempo real", "Laudo detalhado"],
  },
  {
    slug: "alinhamento",
    icon: MoveHorizontal,
    image: "/images/gallery/gallery-wide-fascia.jpg",
    title: "Alinhamento",
    short: "Precisão a laser em cada roda.",
    description:
      "Alinhadora 3D de última geração para garantir estabilidade em alta velocidade e desgaste uniforme dos pneus.",
    highlights: ["Alinhadora 3D", "Ajuste de camber/cáster", "Relatório antes/depois"],
  },
  {
    slug: "balanceamento",
    icon: Scale,
    image: "/images/gallery/gallery-wheel-caliper.jpg",
    title: "Balanceamento",
    short: "Rodas equilibradas, direção sem vibração.",
    description:
      "Balanceamento eletrônico de alta precisão para rodas de qualquer aro, eliminando vibrações em qualquer velocidade.",
    highlights: ["Balanceadora eletrônica", "Rodas de qualquer aro", "Zero vibração"],
  },
  {
    slug: "cambio",
    icon: Settings2,
    image: "/images/gallery/gallery-shop-bay.jpg",
    title: "Câmbio",
    short: "Manual, automático ou dupla embreagem.",
    description:
      "Manutenção e reparo de câmbios manuais, automáticos e DSG, com fluido específico e diagnóstico eletrônico das trocas.",
    highlights: ["Fluido específico", "Diagnóstico eletrônico", "Manual e automático"],
  },
  {
    slug: "injecao-eletronica",
    icon: CircuitBoard,
    image: "/images/gallery/gallery-livery-badge.jpg",
    title: "Injeção eletrônica",
    short: "Performance e economia calibradas com precisão.",
    description:
      "Limpeza de bicos, teste de sondas e módulos, e calibração fina para devolver a resposta original — ou superior — do motor.",
    highlights: ["Limpeza de bicos", "Teste de sondas", "Calibração fina"],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico",
    description: "Avaliação computadorizada completa para identificar exatamente o que seu carro precisa.",
    icon: ScanSearch,
  },
  {
    number: "02",
    title: "Orçamento",
    description: "Proposta clara e detalhada, sem surpresas, para sua aprovação antes de qualquer serviço.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Execução",
    description: "Serviço realizado por especialistas, com peças de qualidade e acompanhamento em tempo real.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Testes",
    description: "Checagem rigorosa de cada intervenção antes da entrega, em bancada e em rodagem real.",
    icon: CircleCheckBig,
  },
  {
    number: "05",
    title: "Entrega",
    description: "Seu carro de volta com relatório completo, garantia formal e total transparência.",
    icon: CarFront,
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Anos de experiência" },
  { value: 8000, suffix: "+", label: "Clientes atendidos" },
  { value: 98, suffix: "%", label: "Satisfação" },
  { value: 4.9, suffix: "★", label: "Avaliação no Google" },
];

export type Testimonial = {
  name: string;
  car: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rafael Menezes",
    car: "Porsche 911 Carrera",
    rating: 5,
    quote:
      "Nunca vi uma oficina tão transparente. Cada peça trocada foi mostrada e explicada. Meu 911 nunca rodou tão bem.",
  },
  {
    name: "Camila Duarte",
    car: "BMW M3 Competition",
    rating: 5,
    quote:
      "Equipe extremamente técnica. O diagnóstico identificou um problema que duas outras oficinas não encontraram.",
  },
  {
    name: "Thiago Alencar",
    car: "Audi RS5",
    rating: 5,
    quote:
      "Atendimento de outro nível, do orçamento à entrega. Ambiente limpo, equipamento de ponta e prazo cumprido à risca.",
  },
  {
    name: "Bruno Ferraz",
    car: "Mercedes-AMG C63",
    rating: 5,
    quote:
      "Levo meu carro há três anos na Stop Car Blu. Confiança total — é raro encontrar isso quando o assunto é carro esportivo.",
  },
  {
    name: "Larissa Prado",
    car: "Golf GTI",
    rating: 5,
    quote:
      "Preço justo, comunicação excelente e o carro ficou pronto no prazo combinado. Recomendo de olhos fechados.",
  },
];

export const faqs = [
  {
    question: "Quais marcas a Stop Car Blu atende?",
    answer:
      "Somos especializados em carros esportivos e importados: Porsche, BMW, Mercedes-Benz, Audi, além de linhas de alta performance de marcas nacionais.",
  },
  {
    question: "Preciso agendar horário ou posso levar direto?",
    answer:
      "Recomendamos agendamento para garantir atendimento imediato, mas avaliações emergenciais podem ser encaixadas no mesmo dia — fale com a gente pelo WhatsApp.",
  },
  {
    question: "Os serviços têm garantia?",
    answer:
      "Sim. Todo serviço executado sai com garantia formal por escrito, com prazo definido de acordo com o tipo de intervenção.",
  },
  {
    question: "Vocês usam peças originais?",
    answer:
      "Trabalhamos com peças originais ou homologadas pelo fabricante. Nunca usamos peças paralelas sem qualidade comprovada.",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Após o diagnóstico computadorizado, enviamos um orçamento detalhado por item, com fotos e explicação técnica, para sua aprovação antes de iniciarmos qualquer serviço.",
  },
  {
    question: "Quanto tempo leva uma revisão completa?",
    answer:
      "Em média de 4 a 8 horas, dependendo do modelo e da quilometragem. Prazos maiores são sempre comunicados com antecedência.",
  },
  {
    question: "Vocês oferecem carro reserva ou leva-e-traz?",
    answer:
      "Sim, oferecemos serviço de leva-e-traz para a região metropolitana e carro reserva mediante disponibilidade — consulte condições.",
  },
  {
    question: "É possível acompanhar o serviço em tempo real?",
    answer:
      "Sim. Enviamos atualizações por WhatsApp com fotos e vídeos das etapas do serviço, do diagnóstico à entrega.",
  },
  {
    question: "Fazem manutenção preventiva ou só corretiva?",
    answer:
      "Ambas. Recomendamos fortemente planos de manutenção preventiva para reduzir custos e evitar panes em carros de alta performance.",
  },
  {
    question: "Como faço para agendar uma avaliação?",
    answer:
      "É simples: clique em qualquer botão de WhatsApp na página e nossa equipe confirma o melhor horário para você.",
  },
];

export const galleryImages = [
  {
    src: "/images/gallery/gallery-wide-fascia.jpg",
    alt: "Vista frontal do carro na oficina Stop Car Blu",
    span: "wide",
  },
  {
    src: "/images/gallery/gallery-livery-badge.jpg",
    alt: "Detalhe da lateral e grafismo do carro",
    span: "normal",
  },
  {
    src: "/images/gallery/gallery-wheel-caliper.jpg",
    alt: "Detalhe da roda e pinça de freio laranja",
    span: "tall",
  },
  {
    src: "/images/gallery/gallery-front-detail.jpg",
    alt: "Detalhe do farol e para-choque dianteiro",
    span: "normal",
  },
  {
    src: "/images/gallery/gallery-signage.jpg",
    alt: "Fachada iluminada Stop Car Blu",
    span: "normal",
  },
  {
    src: "/images/gallery/gallery-tool-wall.jpg",
    alt: "Parede de ferramentas da oficina",
    span: "tall",
  },
  {
    src: "/images/gallery/gallery-workbench.jpg",
    alt: "Bancada de trabalho e carrinho de ferramentas",
    span: "normal",
  },
  {
    src: "/images/gallery/gallery-shop-bay.jpg",
    alt: "Box de elevação com veículos em manutenção",
    span: "wide",
  },
] as const;

export { Sparkles, Wrench };

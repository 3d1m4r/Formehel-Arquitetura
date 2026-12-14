export const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=5563981567555&text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20projeto.';

export const INSTAGRAM_URL =
  'https://www.instagram.com/mullerformehel.arquiteto/';

export const MAPS_URL =
  'https://www.google.com/maps/place/Formehel+Arquitetura/@-7.1907745,-48.216778,17z/data=!3m1!4b1!4m6!3m5!1s0x92d90d7d30f88945:0xfa20e3bd0e61d309!8m2!3d-7.1907745!4d-48.216778!16s%2Fg%2F11vjr308v1!18m1!1e1?entry=tts&g_ep=EgoyMDI2MTIwOS4wIOC7DCoASAFQAw%3D%3D';

export const HERO_IMAGES = {
  desktop:
    '/assets/aistudio/474686715_18478978903036981_4725596983768999056_n_b19d7136.jpg',
  mobile:
    '/assets/aistudio/602784395_18542204623036981_3257456629290562088_n_699c5bde.jpg',
};

export const ARCHITECT_IMAGE =
  '/assets/aistudio/Mu_ller_Formehel_6afffd16.jpg';

export const EXECUTION_IMAGE =
  '/assets/aistudio/649931250_18564451867036981_4560672043308946611_n_290d1979.jpg';

export const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Acompanhamento', href: '#acompanhamento' },
  { label: 'Contato', href: '#contato' },
] as const;

export const SERVICES = [
  {
    number: '01.',
    title: 'Projetos Arquitetônicos',
    description:
      'Desenvolvimento de projetos arquitetônicos com foco em planejamento, funcionalidade e identidade.',
  },
  {
    number: '02.',
    title: 'Projetos de Interiores',
    description:
      'Concepção e organização de ambientes, buscando equilíbrio entre estética, conforto e funcionalidade.',
  },
  {
    number: '03.',
    title: 'Arquitetura e Interiores',
    description:
      'Integração entre o projeto arquitetônico e os espaços internos, criando soluções coerentes em todas as etapas.',
  },
  {
    number: '04.',
    title: 'Acompanhamento da Execução',
    description:
      'Acompanhamento próximo do desenvolvimento da obra, com atenção aos detalhes e à fidelidade ao planejamento.',
  },
] as const;

export interface PortfolioImage {
  src: string;
  alt: string;
  aspectClass: string;
  colClass: string;
}

export const PORTFOLIO_IMAGES: PortfolioImage[] = [
  {
    src: '/assets/aistudio/657889943_18570095269036981_6026259660104090107_n_01404a23.jpg',
    alt: 'Projeto arquitetônico desenvolvido pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-7',
  },
  {
    src: '/assets/aistudio/825320631_18623241403036981_8414491488488594454_n_4bc906d6.jpg',
    alt: 'Projeto de interiores desenvolvido pela Formehel Arquitetura',
    aspectClass: 'aspect-[4/3]',
    colClass: 'md:col-span-5 md:mt-24',
  },
  {
    src: '/assets/aistudio/862859811_18633984259036981_7943450379074167290_n_7915c7f8.jpg',
    alt: 'Projeto arquitetônico residencial da Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-5 md:col-start-2',
  },
  {
    src: '/assets/aistudio/642527823_18561085012036981_789572178512646442_n_1382f9b1.jpg',
    alt: 'Composição arquitetônica da Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-5 md:col-start-8 md:-mt-16',
  },
  {
    src: '/assets/aistudio/825320528_18624529288036981_7568298069089449954_n_49964c4e.jpg',
    alt: 'Projeto de interiores contemporâneo da Formehel Arquitetura',
    aspectClass: 'aspect-[4/3]',
    colClass: 'md:col-span-8',
  },
  {
    src: '/assets/aistudio/637002665_18560828035036981_1148251460028653586_n_8995aef1.jpg',
    alt: 'Detalhamento de interiores pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-4 md:mt-16',
  },
  {
    src: '/assets/aistudio/655268168_18566550025036981_4127198034512327834_n_a5fa6878.jpg',
    alt: 'Ambientação de interiores pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-5',
  },
  {
    src: '/assets/aistudio/696965542_18581021392036981_1325020628326098099_n_bcf869bf.jpg',
    alt: 'Arquitetura externa e área de convivência pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-6 md:col-start-7 md:mt-20',
  },
  {
    src: '/assets/aistudio/656474654_18568345369036981_5162418930531999915_n_613d52ad.jpg',
    alt: 'Integração de interiores pela Formehel Arquitetura',
    aspectClass: 'aspect-square',
    colClass: 'md:col-span-6 md:col-start-1',
  },
  {
    src: '/assets/aistudio/510435322_18507233722036981_3771886247350231435_n_2db9d326.jpg',
    alt: 'Projeto de ambiente corporativo pela Formehel Arquitetura',
    aspectClass: 'aspect-[4/5]',
    colClass: 'md:col-span-5 md:col-start-8 md:-mt-12',
  },
  {
    src: '/assets/aistudio/650776670_18565546612036981_3716339977064501175_n_d10b5d71.jpg',
    alt: 'Projeto de interiores residencial pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-5 md:col-start-2',
  },
  {
    src: '/assets/aistudio/681242168_18576320713036981_6394475684569837559_n_e9b594b0.jpg',
    alt: 'Espaço gourmet e interiores pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-5 md:col-start-8 md:mt-16',
  },
  {
    src: '/assets/aistudio/829123164_18624336709036981_6526658308290334174_n_79fbd714.jpg',
    alt: 'Composição de estar e iluminação pela Formehel Arquitetura',
    aspectClass: 'aspect-square',
    colClass: 'md:col-span-5',
  },
  {
    src: '/assets/aistudio/590412685_18540643813036981_3468519746879555482_n_ef2c032d.jpg',
    alt: 'Área externa e integração arquitetônica pela Formehel Arquitetura',
    aspectClass: 'aspect-[3/4]',
    colClass: 'md:col-span-6 md:col-start-7 md:-mt-10',
  },
];

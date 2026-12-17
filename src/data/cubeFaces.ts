export interface CubeFaceData {
  id: number;
  num: string;
  faceClass: string;
  badgeLabel: string;
  shortTitle: string;
  eyebrow: string;
  tech: string;
  title: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  rx: number;
  ry: number;
}

export const CUBE_FACES: CubeFaceData[] = [
  {
    id: 0,
    num: '01',
    faceClass: 'cube-face--front',
    badgeLabel: '01 • MANHÃ',
    shortTitle: 'O primeiro café',
    eyebrow: 'FACE 01 / 06 • NATAL 2026',
    tech: 'RITUAL MATINAL',
    title: 'O cheiro do café passado sem pressa',
    body: 'Nenhum algoritmo consegue simular o calor de uma xícara compartilhada na cozinha antes do dia começar. Que o seu Natal tenha tempo de sobra para o que não precisa de tela.',
    imageUrl: './src/assets/images/cube_face_01_cafe_1797530835917.jpg',
    imageAlt: 'Duas xícaras de café fumegando em uma mesa de madeira sob a luz dourada da manhã',
    rx: -10,
    ry: 16,
  },
  {
    id: 1,
    num: '02',
    faceClass: 'cube-face--right',
    badgeLabel: '02 • PRESENÇA',
    shortTitle: 'O abraço em si',
    eyebrow: 'FACE 02 / 06 • PRESENÇA',
    tech: 'DISTÂNCIA: 0.0M',
    title: 'Estar sozinho é um presente',
    body: 'A tecnologia aproxima milhares de pessoas o tempo todo, não importa as distâncias, mas só o encontro real consigo mesmo sabe a leveza exata da sua alma. Feliz Natal, que a sua presença consigo mesmo seja o seu melhor presente.',
    imageUrl: './src/assets/images/cube_face_02_ausencia_1797530837152.jpg',
    imageAlt: 'Pessoa serena sozinha junto à janela, de olhos fechados, em um abraço acolhedor consigo mesma sob a luz dourada da tarde',
    rx: -8,
    ry: -74,
  },
  {
    id: 2,
    num: '03',
    faceClass: 'cube-face--back',
    badgeLabel: '03 • MEMÓRIA',
    shortTitle: 'A mesa depois',
    eyebrow: 'FACE 03 / 06 • MEMÓRIA',
    tech: 'DESORDEM FELIZ',
    title: 'As migalhas de uma noite inteira',
    body: 'Copos pela metade, guardanapos amassados e histórias repetidas pela décima vez. É na bagunça honesta do fim da festa que a vida acontece de verdade.',
    imageUrl: './src/assets/images/cube_face_03_mesa_1797530837956.jpg',
    imageAlt: 'Mesa de madeira após a ceia com taças pela metade, guardanapos amassados, migalhas e velas acesas',
    rx: -10,
    ry: -164,
  },
  {
    id: 3,
    num: '04',
    faceClass: 'cube-face--left',
    badgeLabel: '04 • ALEGRIA',
    shortTitle: 'O riso espontâneo',
    eyebrow: 'FACE 04 / 06 • ALEGRIA',
    tech: 'RISADA ESPONTÂNEA',
    title: 'A risada que começa do nada',
    body: 'Nenhuma inteligência artificial entende por que pessoas riem até faltar o ar por causa de uma piada antiga. Que 2027 nos traga mais motivos bobos para sorrir.',
    imageUrl: './src/assets/images/cube_face_04_riso_1797530839418.jpg',
    imageAlt: 'Pessoas rindo espontaneamente juntas à mesa sob luzes douradas de festa ao entardecer',
    rx: -8,
    ry: 106,
  },
  {
    id: 4,
    num: '05',
    faceClass: 'cube-face--top',
    badgeLabel: '05 • SILÊNCIO',
    shortTitle: 'A chuva lá fora',
    eyebrow: 'FACE 05 / 06 • SILÊNCIO',
    tech: 'SINAL: QUIETUDE',
    title: 'O conforto de estar junto com o silêncio',
    body: 'Não precisamos preencher cada segundo com ruído. Às vezes, a maior prova de paz é ouvir o silêncio enquanto a chuva cai lá fora.',
    imageUrl: './src/assets/images/cube_face_05_silencio_1797530839393.jpg',
    imageAlt: 'Gotas de chuva escorrendo pela janela ao entardecer com reflexos quentes de luz e quietude',
    rx: -86,
    ry: 12,
  },
  {
    id: 5,
    num: '06',
    faceClass: 'cube-face--bottom',
    badgeLabel: '06 • RECOMEÇO',
    shortTitle: 'O primeiro passo',
    eyebrow: 'FACE 06 / 06 • ANO NOVO 2027',
    tech: 'CICLO: 2027.01',
    title: 'O primeiro passo do ano inteiro',
    body: 'Que a tecnologia nos sirva apenas como ponte, nunca como destino. Um Feliz Natal e um Ano Novo leve, humano e cheio de pequenos milagres cotidianos.',
    imageUrl: './src/assets/images/cube_face_06_amanhecer_1797530838780.jpg',
    imageAlt: 'Primeiro amanhecer dourado iluminando uma trilha serena entre a névoa da manhã',
    rx: 86,
    ry: -12,
  },
];

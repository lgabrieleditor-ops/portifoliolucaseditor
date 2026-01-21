// Mock data for Biel Zito Portfolio

export const translations = {
  en: {
    nav: {
      portfolio: 'Portfolio',
      clients: 'Clients',
      contact: 'Contact'
    },
    hero: {
      title: 'Video Editor',
      subtitle: 'Transforming ideas into visual stories',
      qualities: ['High Quality', 'Agility', 'Sound Editing'],
      scrollText: 'Scroll to explore'
    },
    portfolio: {
      title: 'Portfolio',
      subtitle: 'Selected works'
    },
    clients: {
      title: 'Clients',
      subtitle: 'Trusted by'
    },
    contact: {
      title: 'Let\'s work together',
      email: 'Email',
      social: 'Follow me'
    }
  },
  pt: {
    nav: {
      portfolio: 'Portfólio',
      clients: 'Clientes',
      contact: 'Contato'
    },
    hero: {
      title: 'Editor de Vídeo',
      subtitle: 'Transformando ideias em histórias visuais',
      qualities: ['Alta Qualidade', 'Agilidade', 'Edição de Som'],
      scrollText: 'Role para explorar'
    },
    portfolio: {
      title: 'Portfólio',
      subtitle: 'Trabalhos selecionados'
    },
    clients: {
      title: 'Clientes',
      subtitle: 'Confiança de'
    },
    contact: {
      title: 'Vamos trabalhar juntos',
      email: 'Email',
      social: 'Me siga'
    }
  }
};

export const portfolioVideos = [
  {
    id: 1,
    title: 'Video Project 1',
    titlePt: 'Projeto de Vídeo 1',
    youtubeId: 'VIDEO_ID_1', // Replace with your YouTube video ID from @Gabasa3 channel
    description: 'Professional video editing',
    descriptionPt: 'Edição de vídeo profissional'
  },
  {
    id: 2,
    title: 'Video Project 2',
    titlePt: 'Projeto de Vídeo 2',
    youtubeId: 'VIDEO_ID_2', // Replace with your YouTube video ID
    description: 'Creative video production',
    descriptionPt: 'Produção de vídeo criativa'
  },
  {
    id: 3,
    title: 'Video Project 3',
    titlePt: 'Projeto de Vídeo 3',
    youtubeId: 'VIDEO_ID_3', // Replace with your YouTube video ID
    description: 'High quality editing',
    descriptionPt: 'Edição de alta qualidade'
  },
  {
    id: 4,
    title: 'Video Project 4',
    titlePt: 'Projeto de Vídeo 4',
    youtubeId: 'VIDEO_ID_4', // Replace with your YouTube video ID
    description: 'Dynamic content creation',
    descriptionPt: 'Criação de conteúdo dinâmico'
  }
];

// To get your video IDs from YouTube:
// 1. Go to https://www.youtube.com/@Gabasa3/videos
// 2. Click on a video
// 3. The URL will be like: https://www.youtube.com/watch?v=XXXXXXXXXXX
// 4. Copy the XXXXXXXXXXX part (that's your video ID)

export const clients = [
  { id: 1, name: 'Client Name 1', logo: null },
  { id: 2, name: 'Client Name 2', logo: null },
  { id: 3, name: 'Client Name 3', logo: null },
  { id: 4, name: 'Client Name 4', logo: null },
  { id: 5, name: 'Client Name 5', logo: null },
  { id: 6, name: 'Client Name 6', logo: null }
];

export const socialLinks = [
  { platform: 'YouTube', url: 'https://youtube.com', icon: 'Youtube' },
  { platform: 'Instagram', url: 'https://instagram.com', icon: 'Instagram' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  { platform: 'Email', url: 'mailto:contact@bielzito.com', icon: 'Mail' }
];

export const logoVideoUrl = '/assets/logo.mp4';
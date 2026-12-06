export type VideoAspect = 'portrait' | 'landscape' | 'square';

export interface VenomVideo {
  id: string;
  title: string;
  src: string;
  poster: string;
  preview: string;
  tag: string;
  aspect: VideoAspect;
}

export interface ProjectData {
  number: string;
  name: string;
  category: string;
  subtitle: string;
  videos: VenomVideo[];
}

function videoUrl(relativePath: string): string {
  return encodeURI(`/videos/VENOM_/${relativePath}`);
}

function dataVideoUrl(relativePath: string): string {
  return encodeURI(`/videos/DATA/${relativePath}`);
}

function previewUrl(id: string): string {
  return `/previews/${id}.webp`;
}

export const VENOM_PROJECTS: ProjectData[] = [
  {
    number: '01',
    name: 'AI Series',
    category: 'AI & Motion',
    subtitle: 'AI-driven visual storytelling across episodic cuts, historical concepts, and explainers.',
    videos: [
      {
        id: 'data-ep41',
        title: 'BOD',
        src: dataVideoUrl('EP41 Copy 01_1.mp4'),
        poster: '/posters/data-ep41.webp',
        preview: previewUrl('data-ep41'),
        tag: 'Episode · 1:1',
        aspect: 'square',
      },
      {
        id: 'ai-finlit',
        title: 'Financial Literacy',
        src: videoUrl('AI SERIES/Financial Literacy-_8.mp4'),
        poster: '/posters/ai-finlit.webp',
        preview: previewUrl('ai-finlit'),
        tag: 'Explainer · 16:9',
        aspect: 'landscape',
      },
      {
        id: 'ai-hissa',
        title: 'HISSA',
        src: videoUrl('AI SERIES/HISSA.mp4'),
        poster: '/posters/ai-hissa.webp',
        preview: previewUrl('ai-hissa'),
        tag: 'AI Visual · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'ai-1985',
        title: '1985',
        src: videoUrl('AI SERIES/1985 .mp4'),
        poster: '/posters/ai-1985.webp',
        preview: previewUrl('ai-1985'),
        tag: 'Retro AI · 9:16',
        aspect: 'portrait',
      },
    ],
  },
  {
    number: '02',
    name: 'Product Videos',
    category: 'Commercial',
    subtitle: 'High-impact product spots and brand commercials crafted to drive conversions.',
    videos: [
      {
        id: 'ai-technotask',
        title: 'Technotask',
        src: videoUrl('AI SERIES/Technotask.mp4'),
        poster: '/posters/ai-technotask.webp',
        preview: previewUrl('ai-technotask'),
        tag: 'Product Film · 16:9',
        aspect: 'landscape',
      },
      {
        id: 'ugc-xeny',
        title: 'Xeny',
        src: videoUrl('UGC/Xeny.mp4'),
        poster: '/posters/ugc-xeny.webp',
        preview: previewUrl('ugc-xeny'),
        tag: 'Product Spot · 16:9',
        aspect: 'landscape',
      },
      {
        id: 'data-longhorn-9',
        title: 'Long Horn',
        src: dataVideoUrl('LONG_HORN_9.mp4'),
        poster: '/posters/data-longhorn-9.webp',
        preview: previewUrl('data-longhorn-9'),
        tag: 'Brand Reel · 9:16',
        aspect: 'portrait',
      },
    ],
  },
  {
    number: '03',
    name: 'Fashion',
    category: 'Editorial & Lookbook',
    subtitle: 'Editorial fashion films blending crisp pacing, texture, and stylized motion edits.',
    videos: [
      {
        id: 'fashion-rab1',
        title: 'RAB — Lookbook 01',
        src: videoUrl('FASHION/RAB_1.MP4'),
        poster: '/posters/fashion-rab1.webp',
        preview: previewUrl('fashion-rab1'),
        tag: 'Editorial · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'fashion-rab2',
        title: 'RAB — Lookbook 02',
        src: videoUrl('FASHION/RAB_2.mp4'),
        poster: '/posters/fashion-rab2.webp',
        preview: previewUrl('fashion-rab2'),
        tag: 'Campaign · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'ai-edit1',
        title: 'Indo Fashion',
        src: videoUrl('AI SERIES/edit_1.mp4'),
        poster: '/posters/ai-edit1.webp',
        preview: previewUrl('ai-edit1'),
        tag: 'Fashion Edit · 9:16',
        aspect: 'portrait',
      },
    ],
  },
  {
    number: '04',
    name: 'UGC',
    category: 'UGC / Reels',
    subtitle: 'Creator-style UGC reels, campaign spots, and high-retention vertical edits.',
    videos: [
      {
        id: 'oneder-main',
        title: 'ONEDER — Hero Campaign',
        src: videoUrl('ONEDER.mp4'),
        poster: '/posters/oneder-main.webp',
        preview: previewUrl('oneder-main'),
        tag: 'UGC Campaign · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'oneder-fizz',
        title: 'ONEDER — First Sip Fizz',
        src: videoUrl('ONEDER_FirstSip_Fizz_1.mp4'),
        poster: '/posters/oneder-fizz.webp',
        preview: previewUrl('oneder-fizz'),
        tag: 'UGC Spot · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'ugc-bitcoin',
        title: 'Bitcoin Quantum Reel',
        src: videoUrl('UGC/Bitcoin Quantum Reel - Edit v3.mp4'),
        poster: '/posters/ugc-bitcoin.webp',
        preview: previewUrl('ugc-bitcoin'),
        tag: 'Motion Hook · 9:16',
        aspect: 'portrait',
      },
      {
        id: 'ugc-negative',
        title: 'Negative Reinforcement Reel',
        src: videoUrl('UGC/Negative Reinforcement Reel - Edit v7.mp4'),
        poster: '/posters/ugc-negative.webp',
        preview: previewUrl('ugc-negative'),
        tag: 'Story Edit · 9:16',
        aspect: 'portrait',
      },
    ],
  },
  {
    number: '05',
    name: 'Podcast',
    category: 'Podcast / Long-Form',
    subtitle: 'Multi-cam podcast editing, dynamic pacing, and clean audio-visual cuts.',
    videos: [
      {
        id: 'ugc-sample1',
        title: 'Podcast 01',
        src: videoUrl('UGC/SAMPLE_1.mp4'),
        poster: '/posters/ugc-sample1.webp',
        preview: previewUrl('ugc-sample1'),
        tag: 'Podcast · 16:9',
        aspect: 'landscape',
      },
      {
        id: 'ugc-sample2',
        title: 'Podcast 02',
        src: videoUrl('UGC/SAMPLE_2.mp4'),
        poster: '/posters/ugc-sample2.webp',
        preview: previewUrl('ugc-sample2'),
        tag: 'Podcast · 16:9',
        aspect: 'landscape',
      },
    ],
  },
  {
    number: '06',
    name: 'Government of India',
    category: 'Public Initiative',
    subtitle: 'Official motion & visual communication piece crafted for national outreach.',
    videos: [
      {
        id: 'goi-1',
        title: 'GOI — Official Film',
        src: videoUrl('GOVERNMENT OF INDIA/GOI_1.mp4'),
        poster: '/posters/goi-1.webp',
        preview: previewUrl('goi-1'),
        tag: 'Documentary · 16:9',
        aspect: 'landscape',
      },
    ],
  },
];

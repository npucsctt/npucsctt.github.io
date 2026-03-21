import { useState, useEffect, ReactNode } from "react";
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  NavLink, 
  useLocation 
} from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  School, 
  Code, 
  Megaphone, 
  Focus, 
  Compass, 
  Sparkles, 
  Layers, 
  Brain, 
  Cloud, 
  Grid3X3,
  CircleHelp,
  Cpu,
  Linkedin,
  ExternalLink,
  ChevronRight,
  Languages,
  Moon,
  Sun
} from "lucide-react";

const translations = {
  en: {
    brand: "Scholarly Synthesis",
    nav: {
      home: "Home",
      about: "About",
      research: "Research",
      publications: "Publications",
      experience: "Experience",
    },
    hero: {
      subtitle: "PhD Researcher @ Computer Vision Lab",
      title: "Alexandros",
      surname: "Vaughan.",
      description: "Advancing the frontiers of Multimodal Learning and Generative Models to decode visual complexity.",
      scholar: "Google Scholar",
      linkedin: "LinkedIn",
      sota: "Current SOTA",
      quote: "Bridging the gap between pixel-level restoration and semantic reasoning.",
    },
    news: "Latest News",
    home: {
      researchTitle: "Latest Research",
      researchDesc: "Exploring the boundaries of generative AI and visual understanding.",
      researchBtn: "Explore Research",
      pubTitle: "Recent Publications",
      pubDesc: "Peer-reviewed contributions to top-tier AI conferences.",
      pubBtn: "View Publications",
    },
    about: {
      title: "About Me",
      desc: "I am a PhD researcher dedicated to solving complex visual problems through the lens of machine learning and mathematical modeling.",
      focus: "Current Focus",
      focusDesc: "My doctoral research explores the intersection of image restoration and uncertainty-aware learning. I develop denoising architectures that utilize fuzzy modeling to preserve high-frequency details in low-light environments.",
      vision: "Future Vision",
      visionDesc: "I am pivotally moving towards Remote Sensing Agents—designing multimodal systems that don't just \"see\" but \"reason\" about geospatial shifts for environmental intelligence.",
    },
    research: {
      title: "Research Domains",
      subtitle: "Core specializations and active investigations in computer vision.",
      domains: [
        { title: "Diffusion-based Generative Modeling", desc: "Leveraging latent diffusion for high-fidelity synthesis and inverse problems in vision, specifically focused on structural consistency.", tags: ["Inverse Problems", "Latent Spaces"], icon: <Sparkles size={48} /> },
        { title: "Image Restoration", desc: "State-of-the-art denoising, deblurring, and super-resolution using hybrid CNN-Transformer backbones.", icon: <Layers size={48} /> },
        { title: "Multimodal Systems", desc: "Vision-Language alignment for zero-shot reasoning and complex scene understanding.", icon: <Brain size={40} /> },
        { title: "Remote Sensing", desc: "Agentic frameworks for satellite imagery analysis and rapid change detection.", icon: <Cloud size={40} /> },
        { title: "Uncertainty Logic", desc: "Fuzzy-aware visual learning to handle noise and out-of-distribution data safely.", icon: <Grid3X3 size={40} /> }
      ],
      projects: {
        diffublur: {
          title: "Project: DiffuBlur v2",
          subtitle: "Latent Diffusion for Dynamic Deblurring",
          steps: [
            { l: 'P', t: 'The Problem', d: 'Conventional deblurring methods often produce "waxy" artifacts and lose micro-textures in fast-motion sports sequences.' },
            { l: 'M', t: 'The Method', d: 'A novel iterative refinement process within the latent space of a pre-trained VAE, guided by a fuzzy edge-preservation loss.' },
            { l: 'R', t: 'The Results', d: '2.4dB PSNR improvement over baseline SOTA on the GoPro Dataset with 40% fewer parameters.' }
          ]
        },
        earthagent: {
          title: "Project: EarthAgent",
          subtitle: "VLM-driven Remote Sensing Reasoning",
          steps: [
            { l: 'P', t: 'The Problem', d: 'Remote sensing datasets lack descriptive labels, making it hard for traditional models to answer \'why\' a change occurred.' },
            { l: 'M', t: 'The Method', d: 'Fine-tuning a CLIP-based encoder on 500k satellite-caption pairs with a multi-step chain-of-thought decoder.' },
            { l: 'R', t: 'The Results', d: 'Zero-shot classification accuracy of 82% on novel tropical deforestation tasks.' }
          ]
        }
      }
    },
    publications: {
      title: "Selected Publications",
      subtitle: "A curation of research output exploring generative AI, latent space architectures, and human-machine interaction models.",
      journal: "Journal Articles",
      conference: "Conference Papers",
      preprint: "Preprints & Working Papers",
      status: {
        accepted: "Accepted",
        published: "Published",
        review: "Under Review"
      }
    },
    experience: {
      title: "Experience & Service",
      explorations: "Current Explorations",
      service: "Academic Service",
      items: [
        { title: "The \"Hallucination\" Gap", desc: "How do we constrain generative models to never invent artifacts in medical or satellite data?" },
        { title: "Memory-Efficient VLMs", desc: "Running large vision-language models on edge hardware for real-time disaster response." }
      ],
      academic: [
        { label: "Reviewer", desc: "CVPR, ICCV, NeurIPS, ICLR (2022-Present)" },
        { label: "Organizer", desc: "Workshop on Uncertainty in Generative AI @ ICML 2024" }
      ]
    },
    footer: {
      desc: "The Editorial Researcher",
      copy: "© 2024 Alexandros Vaughan. All rights reserved. Built with precision for academic excellence.",
    }
  },
  zh: {
    brand: "学术综合",
    nav: {
      home: "首页",
      about: "关于",
      research: "研究",
      publications: "论文",
      experience: "经历",
    },
    hero: {
      subtitle: "计算机视觉实验室博士研究员",
      title: "亚历山德罗斯",
      surname: "沃恩",
      description: "推进多模态学习和生成模型的前沿，解码视觉复杂性。",
      scholar: "谷歌学术",
      linkedin: "领英",
      sota: "当前 SOTA",
      quote: "弥合像素级修复与语义推理之间的鸿沟。",
    },
    news: "最新动态",
    home: {
      researchTitle: "最新研究",
      researchDesc: "探索生成式人工智能和视觉理解的边界。",
      researchBtn: "探索研究",
      pubTitle: "近期论文",
      pubDesc: "在顶级人工智能会议上发表的同行评审成果。",
      pubBtn: "查看论文",
    },
    about: {
      title: "关于我",
      desc: "我是一名致力于通过机器学习和数学建模解决复杂视觉问题的博士研究员。",
      focus: "当前研究重点",
      focusDesc: "我的博士研究探索了图像修复与不确定性感知学习的交集。我开发了利用模糊建模在低光环境下保留高频细节的去噪架构。",
      vision: "未来愿景",
      visionDesc: "我正转向遥感智能体领域——设计不仅能“看到”而且能“推理”地理空间变化的多模态系统，以实现环境智能。",
    },
    research: {
      title: "研究领域",
      subtitle: "计算机视觉领域的核心专业化和活跃调查。",
      domains: [
        { title: "基于扩散的生成建模", desc: "利用潜扩散进行高保真合成和视觉逆问题研究，特别关注结构一致性。", tags: ["逆问题", "潜空间"], icon: <Sparkles size={48} /> },
        { title: "图像修复", desc: "使用混合 CNN-Transformer 骨干网络的最先进去噪、去模糊和超分辨率技术。", icon: <Layers size={48} /> },
        { title: "多模态系统", desc: "视觉-语言对齐，用于零样本推理和复杂场景理解。", icon: <Brain size={40} /> },
        { title: "遥感", desc: "用于卫星图像分析和快速变化检测的智能体框架。", icon: <Cloud size={40} /> },
        { title: "不确定性逻辑", desc: "模糊感知视觉学习，安全处理噪声和分布外数据。", icon: <Grid3X3 size={40} /> }
      ],
      projects: {
        diffublur: {
          title: "项目：DiffuBlur v2",
          subtitle: "用于动态去模糊的潜扩散",
          steps: [
            { l: 'P', t: '问题', d: '传统的去模糊方法在快速运动的运动序列中经常产生“蜡状”伪影并丢失微观纹理。' },
            { l: 'M', t: '方法', d: '在预训练 VAE 的潜空间内采用新颖的迭代细化过程，由模糊边缘保留损失引导。' },
            { l: 'R', t: '结果', d: '在 GoPro 数据集上比基准 SOTA 提高了 2.4dB PSNR，且参数减少了 40%。' }
          ]
        },
        earthagent: {
          title: "项目：EarthAgent",
          subtitle: "VLM 驱动的遥感推理",
          steps: [
            { l: 'P', t: '问题', d: '遥感数据集缺乏描述性标签，使得传统模型难以回答变化发生的“原因”。' },
            { l: 'M', t: '方法', d: '在 50 万个卫星标题对上微调基于 CLIP 的编码器，并配备多步思维链解码器。' },
            { l: 'R', t: '结果', d: '在新型热带森林砍伐任务中，零样本分类准确率达到 82%。' }
          ]
        }
      }
    },
    publications: {
      title: "精选论文",
      subtitle: "探索生成式人工智能、潜空间架构和人机交互模型的精选研究成果。",
      journal: "期刊论文",
      conference: "会议论文",
      preprint: "预印本与工作论文",
      status: {
        accepted: "已接收",
        published: "已发表",
        review: "审稿中"
      }
    },
    experience: {
      title: "经历与服务",
      explorations: "当前探索",
      service: "学术服务",
      items: [
        { title: "“幻觉”差距", desc: "我们如何约束生成模型，使其在医疗或卫星数据中永不发明伪影？" },
        { title: "内存高效的 VLM", desc: "在边缘硬件上运行大型视觉语言模型，用于实时灾难响应。" }
      ],
      academic: [
        { label: "审稿人", desc: "CVPR, ICCV, NeurIPS, ICLR (2022-至今)" },
        { label: "组织者", desc: "ICML 2024 生成式 AI 不确定性研讨会" }
      ]
    },
    footer: {
      desc: "编辑式研究员",
      copy: "© 2024 亚历山德罗斯·沃恩。版权所有。为卓越学术而精准打造。",
    }
  }
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Nav = ({ lang, setLang, theme, setTheme }: { 
  lang: 'en' | 'zh', 
  setLang: (l: 'en' | 'zh') => void,
  theme: 'light' | 'dark',
  setTheme: (t: 'light' | 'dark') => void
}) => {
  const t = translations[lang];
  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.research, path: '/research' },
    { name: t.nav.publications, path: '/publications' },
    { name: t.nav.experience, path: '/experience' },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full glass-nav">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <NavLink to="/" className="text-xl font-headline italic text-on-surface tracking-tight">
          {t.brand}
        </NavLink>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                ${isActive 
                  ? "text-primary font-bold border-b-2 border-primary" 
                  : "text-on-surface-variant hover:text-on-surface border-b-2 border-transparent"
                } pb-1 transition-all text-sm font-medium tracking-tight cursor-pointer
              `}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="p-2 hover:bg-surface-variant/50 rounded-lg transition-all duration-300 text-primary"
            title="Switch Language"
          >
            <Languages size={20} />
          </button>
          <button 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2 hover:bg-surface-variant/50 rounded-lg transition-all duration-300 text-primary"
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

const PageWrapper = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-full"
  >
    {children}
  </motion.div>
);

const Hero = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].hero;
  return (
    <section className="py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="lg:col-span-7 space-y-8"
      >
        <div className="relative">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">{t.subtitle}</span>
          <h1 className="text-6xl md:text-8xl font-headline font-bold text-on-surface leading-none tracking-tight">
            {t.title} <br/><span className="serif-italic font-normal text-primary">{t.surname}</span>
          </h1>
        </div>
        <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
          {t.description}
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <a className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary font-medium rounded-full hover:bg-primary-dim transition-all shadow-md" href="#">
            <School size={18} /> {t.scholar}
          </a>
          <a className="flex items-center gap-2 px-6 py-3 bg-surface-container-low border border-outline-variant font-medium rounded-full hover:bg-surface-container transition-colors" href="#">
            <Linkedin size={18} /> {t.linkedin}
          </a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="lg:col-span-5 relative aspect-square"
      >
        <div className="absolute inset-0 bg-primary/10 rounded-2xl overflow-hidden shadow-2xl border-4 border-surface-variant">
          <img 
            alt="Abstract Research Figure" 
            className="w-full h-full object-cover mix-blend-multiply opacity-80" 
            src="https://picsum.photos/seed/research/800/800"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10"></div>
        </div>
        <div className="absolute -bottom-6 -left-6 bg-surface-container/90 backdrop-blur-md p-6 shadow-xl max-w-[220px] border border-outline-variant/30 rounded-xl">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2">{t.sota}</p>
          <p className="text-sm font-medium leading-snug italic text-on-surface">"{t.quote}"</p>
        </div>
      </motion.div>
    </section>
  );
};

const NewsTicker = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang];
  const news = lang === 'en' 
    ? [
        "[Dec 2024] Paper accepted at CVPR 2025.",
        "[Nov 2024] Keynote speaker at Global Vision Summit.",
        "[Oct 2024] New open-source release: Fuzzy-Diffusion v1.0."
      ]
    : [
        "[2024年12月] 论文被 CVPR 2025 接收。",
        "[2024年11月] 全球视觉峰会主旨演讲嘉宾。",
        "[2024年10月] 新开源发布：Fuzzy-Diffusion v1.0。"
      ];

  return (
    <div className="mb-24 flex items-center gap-6 overflow-hidden py-6 border-y border-outline-variant/10">
      <span className="whitespace-nowrap flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-primary bg-primary px-4 py-1.5 rounded-full shadow-lg">
        <Megaphone size={14} /> {t.news}
      </span>
      <div className="flex gap-12 text-sm text-on-surface-variant font-medium italic overflow-hidden">
        {news.map((item, i) => (
          <span key={i} className="animate-pulse whitespace-nowrap">{item}</span>
        ))}
      </div>
    </div>
  );
};

const HomePage = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].home;
  return (
    <PageWrapper>
      <Hero lang={lang} />
      <NewsTicker lang={lang} />
      <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
          <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">{t.researchTitle}</h3>
          <p className="text-on-surface-variant mb-6">{t.researchDesc}</p>
          <NavLink to="/research" className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all">
            {t.researchBtn} <ChevronRight size={16} />
          </NavLink>
        </div>
        <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/10">
          <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">{t.pubTitle}</h3>
          <p className="text-on-surface-variant mb-6">{t.pubDesc}</p>
          <NavLink to="/publications" className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all">
            {t.pubBtn} <ChevronRight size={16} />
          </NavLink>
        </div>
      </div>
    </PageWrapper>
  );
};

const AboutPage = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].about;
  return (
    <PageWrapper>
      <section className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <h2 className="text-5xl font-headline font-bold text-on-surface mb-6">{t.title}</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
            <p className="mt-8 text-on-surface-variant leading-relaxed">
              {t.desc}
            </p>
          </div>
          <div className="md:col-span-8 space-y-12">
            <div className="bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 shadow-xl shadow-primary/5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
                <Focus size={16} /> {t.focus}
              </h3>
              <p className="text-xl font-headline leading-relaxed text-on-surface">
                {t.focusDesc}
              </p>
            </div>
            <div className="p-10 border-l-4 border-primary/20 bg-surface-container-lowest rounded-r-2xl">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                <Compass size={16} /> {t.vision}
              </h3>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                {t.visionDesc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const ResearchPage = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].research;
  return (
    <PageWrapper>
      <section className="py-20">
        <div className="mb-16">
          <h2 className="text-5xl font-headline font-bold text-on-surface">{t.title}</h2>
          <p className="text-on-surface-variant mt-4 text-lg">{t.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="md:col-span-2 bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 shadow-xl shadow-primary/5 group transition-all">
            <div className="text-5xl text-primary mb-6">{t.domains[0].icon}</div>
            <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">{t.domains[0].title}</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">{t.domains[0].desc}</p>
            <div className="flex flex-wrap gap-2">
              {t.domains[0].tags?.map((tag, i) => (
                <span key={i} className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">{tag}</span>
              ))}
            </div>
          </div>
          <div className="bg-surface-container-highest text-on-surface p-10 rounded-2xl shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="text-5xl text-primary mb-6">{t.domains[1].icon}</div>
              <h3 className="text-2xl font-headline font-bold mb-4">{t.domains[1].title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{t.domains[1].desc}</p>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform">
              <div className="text-[140px]"><Grid3X3 size={140} /></div>
            </div>
          </div>
          {t.domains.slice(2).map((domain, i) => (
            <div key={i} className="bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 hover:border-primary/30 transition-colors shadow-lg">
              <div className="text-4xl text-primary mb-6">{domain.icon}</div>
              <h3 className="text-xl font-headline font-bold text-on-surface mb-4">{domain.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{domain.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-32">
          {/* Project 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <h3 className="text-3xl font-headline font-bold text-on-surface mb-2">{t.projects.diffublur.title}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-xs">{t.projects.diffublur.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-8">
                {t.projects.diffublur.steps.map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full ${i === 0 ? 'bg-surface-container-highest' : i === 1 ? 'bg-primary' : 'bg-secondary'} flex items-center justify-center font-bold text-xs text-on-primary shadow-lg`}>{item.l}</div>
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-2">{item.t}</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-surface-container-low rounded-2xl p-2 shadow-2xl border border-outline-variant/10 aspect-video overflow-hidden">
                <img 
                  alt="Research Visualization" 
                  className="w-full h-full object-cover rounded-xl" 
                  src="https://picsum.photos/seed/diffublur/800/450"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          {/* Project 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="bg-surface-container-low rounded-2xl p-2 shadow-2xl border border-outline-variant/10 aspect-video overflow-hidden">
              <img 
                alt="Remote Sensing Visualization" 
                className="w-full h-full object-cover rounded-xl" 
                src="https://picsum.photos/seed/earthagent/800/450"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-headline font-bold text-on-surface mb-2">{t.projects.earthagent.title}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-xs">{t.projects.earthagent.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-8">
                {t.projects.earthagent.steps.map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full ${i === 0 ? 'bg-surface-container-highest' : i === 1 ? 'bg-primary' : 'bg-secondary'} flex items-center justify-center font-bold text-xs text-on-primary shadow-lg`}>{item.l}</div>
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-2">{item.t}</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const PublicationsPage = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].publications;
  const pubs = [
    { year: '2024', venue: 'Nature Machine Intelligence', status: t.status.accepted, title: 'Latent Trajectory Mapping: A New Frontier in Generative Temporal Models', desc: 'Synthesis of temporal dynamics within high-dimensional latent spaces, proposing a novel curriculum for stable generation across long sequences.', tags: ['Diffusion Models', 'Temporal Coherence'], icon: 'description' },
    { year: '2023', venue: 'IEEE Transactions on PAMI', status: t.status.published, title: 'The Architectural Grammar of Synthetic Environments', desc: 'Formalizing the structural constraints of generated 3D scenes using graph-based neural architectures.', tags: ['Graph Neural Networks', '3D Vision'], icon: 'open_in_new' }
  ];

  const confs = [
    { venue: 'CVPR 2024', title: 'Neural Manifold Alignment for Zero-Shot Image Translation', desc: 'A radical approach to cross-domain translation without paired datasets, utilizing intrinsic manifold geometry.', highlight: 'Oral Presentation' },
    { venue: 'NeurIPS 2023', title: 'Semantic Drift in Continuous Learning Loops', stats: '42 Citations' },
    { venue: 'ICML 2023', title: 'Differentiable Rendering of Neural Radiance Fields', stats: 'Paper #241' },
    { venue: 'SIGGRAPH 2023', title: 'Procedural Mesh Generation via Latent Diffusion', stats: 'Top 5% paper' }
  ];

  const preprints = [
    { id: '01', title: 'Towards a Universal Theory of Creative Latents', meta: 'arXiv:2403.1123v1 [cs.AI]', status: t.status.review },
    { id: '02', title: 'Entropy Minimization in Cross-Modal Generation', meta: 'arXiv:2402.0984v2 [cs.LG]', status: t.status.review }
  ];

  return (
    <PageWrapper>
      <section className="py-20">
        <header className="mb-20">
          <h1 className="font-headline text-5xl md:text-7xl text-on-surface mb-6 leading-tight">
            Selected <span className="italic text-primary">Publications</span>
          </h1>
          <p className="font-body text-on-surface-variant max-w-2xl text-lg leading-relaxed">
            {t.subtitle}
          </p>
        </header>

        {/* Journal Articles */}
        <section className="mb-24">
          <div className="flex items-baseline gap-4 mb-10 border-b border-outline-variant/10 pb-4">
            <h2 className="font-headline text-3xl text-on-surface">{t.journal}</h2>
          </div>
          <div className="space-y-6">
            {pubs.map((pub, i) => (
              <div key={i} className="group relative bg-surface-container-low hover:bg-surface-container transition-all duration-500 rounded-xl p-8 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-1/4">
                  <div className="text-primary font-headline italic text-xl mb-1">{pub.year}</div>
                  <div className="text-on-surface-variant text-sm font-label uppercase tracking-tighter">{pub.venue}</div>
                  {pub.status && (
                    <div className="mt-4 inline-flex items-center px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] text-primary font-bold tracking-widest uppercase">
                      {pub.status}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-headline text-2xl text-on-surface mb-3 group-hover:text-primary transition-colors leading-snug">{pub.title}</h3>
                  <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{pub.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {pub.tags.map((tag, j) => (
                      <span key={j} className="text-xs font-label text-on-surface-variant px-3 py-1 bg-surface-container-highest rounded-lg">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="md:self-center">
                  <a className="w-12 h-12 flex items-center justify-center rounded-full border border-outline-variant/30 hover:border-primary hover:bg-primary/5 transition-all" href="#">
                    <ExternalLink size={20} className="text-primary" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Conference Papers */}
        <section className="mb-24">
          <div className="flex items-baseline gap-4 mb-10 border-b border-outline-variant/10 pb-4">
            <h2 className="font-headline text-3xl text-on-surface">{t.conference}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-surface-container-low p-10 rounded-xl relative overflow-hidden group">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-primary font-headline italic text-2xl">{confs[0].venue}</span>
                    <span className="px-3 py-1 bg-secondary-container/30 text-secondary text-[10px] font-bold tracking-widest uppercase rounded-full border border-secondary/20">{confs[0].highlight}</span>
                  </div>
                  <h3 className="font-headline text-3xl text-on-surface mb-4 leading-tight">{confs[0].title}</h3>
                  <p className="text-on-surface-variant text-md max-w-xl mb-8">{confs[0].desc}</p>
                </div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 text-primary font-label text-sm hover:gap-3 transition-all">
                    <span>PDF</span> <ExternalLink size={14} />
                  </button>
                </div>
              </div>
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-colors duration-700"></div>
            </div>
            {confs.slice(1).map((conf, i) => (
              <div key={i} className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between hover:bg-surface-container transition-colors">
                <div>
                  <div className="text-primary font-headline italic text-xl mb-2">{conf.venue}</div>
                  <h4 className="font-headline text-xl text-on-surface mb-4">{conf.title}</h4>
                </div>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-xs text-on-surface-variant">{conf.stats}</span>
                  <ExternalLink size={16} className="text-outline" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Preprints */}
        <section>
          <div className="flex items-baseline gap-4 mb-10 border-b border-outline-variant/10 pb-4">
            <h2 className="font-headline text-3xl text-on-surface">{t.preprint}</h2>
          </div>
          <div className="space-y-4">
            {preprints.map((paper, i) => (
              <div key={i} className="group flex items-center justify-between p-6 rounded-xl border border-outline-variant/5 bg-surface-container-lowest hover:bg-surface-container-low transition-all">
                <div className="flex items-center gap-6">
                  <div className="text-outline font-label text-sm tracking-widest px-3 border-r border-outline-variant/20">{paper.id}</div>
                  <div>
                    <h4 className="font-headline text-lg text-on-surface group-hover:text-primary transition-colors">{paper.title}</h4>
                    <p className="text-on-surface-variant text-xs mt-1 italic">{paper.meta}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-error font-bold text-[10px] tracking-widest uppercase px-3 py-1 bg-error-container/10 border border-error-container/20 rounded-md">{paper.status}</span>
                  <ChevronRight size={16} className="text-outline group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </PageWrapper>
  );
};

const ExperiencePage = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].experience;
  return (
    <PageWrapper>
      <section className="py-20">
        <h2 className="text-5xl font-headline font-bold text-on-surface mb-16">{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-headline font-bold text-on-surface mb-10 italic">{t.explorations}</h3>
            <ul className="space-y-8">
              {t.items.map((item, i) => (
                <li key={i} className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                    {i === 0 ? <CircleHelp size={24} /> : <Cpu size={24} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">{item.title}</h4>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-bold text-on-surface mb-10 italic">{t.service}</h3>
            <div className="space-y-6">
              {t.academic.map((item, i) => (
                <div key={i} className="p-6 bg-surface-container-low border-l-4 border-primary rounded-r-xl shadow-sm border border-outline-variant/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">{item.label}</p>
                  <p className="font-bold text-on-surface">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const Footer = ({ lang }: { lang: 'en' | 'zh' }) => {
  const t = translations[lang].footer;
  return (
    <footer className="w-full py-12 mt-20 bg-surface-container-low">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 max-w-7xl mx-auto gap-6">
        <div className="font-sans text-xs tracking-wider uppercase text-on-surface-variant">
          {t.copy}
        </div>
        <div className="flex gap-8">
          {['Google Scholar', 'GitHub', 'LinkedIn'].map((link, i) => (
            <a key={i} className="font-sans text-xs tracking-wider uppercase text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">{link}</a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'zh'>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-on-surface selection:bg-primary/30">
        <div className="mesh-bg"></div>
        <Nav lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        <main className="max-w-7xl mx-auto px-8 relative pt-24">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage lang={lang} />} />
              <Route path="/about" element={<AboutPage lang={lang} />} />
              <Route path="/research" element={<ResearchPage lang={lang} />} />
              <Route path="/publications" element={<PublicationsPage lang={lang} />} />
              <Route path="/experience" element={<ExperiencePage lang={lang} />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer lang={lang} />
      </div>
    </Router>
  );
}


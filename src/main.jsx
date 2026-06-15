import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BadgeCheck,
  Droplets,
  Factory,
  FlaskConical,
  Layers3,
  Mail,
  MapPin,
  Microscope,
  PackageCheck,
  Phone,
  Play,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import './styles.css';

const heroVideo = '/videos/factory-hero.mp4';

const factoryImages = [
  {
    title: '高洁净生产车间',
    tag: 'Production',
    src: '/images/production-line-clean.png',
  },
  {
    title: '自动化复合产线',
    tag: 'Lamination',
    src: '/images/lamination-detail-clean.png',
  },
  {
    title: '定制包装与出货',
    tag: 'Packaging',
    src: '/images/warehouse-storage-clean.png',
  },
];

const stats = [
  ['20年', '行业经验'],
  ['12000平方', '厂房面积'],
  ['8台', '自动化产线'],
  ['12000万片', '稳定产能'],
];

const innovations = [
  {
    icon: Layers3,
    title: '系统化结构研发',
    text: '基于应用场景与目标价格带，优化表层、导流层、吸收芯体与防漏底膜组合，兼顾吸收效率、锁水表现与量产稳定性。',
  },
  {
    icon: Droplets,
    title: '性能指标定制',
    text: '围绕吸水速度、扩散面积、反渗控制和承压表现建立定制方案，满足宠物尿垫、宠物尿裤及护理床垫的差异化需求。',
  },
  {
    icon: Ruler,
    title: '品牌化产品落地',
    text: '支持尺寸、压纹、颜色、香型、包装规格与视觉系统打样，帮助客户形成更具识别度和渠道竞争力的产品系列。',
  },
];

const inspections = [
  ['01', '原料入库', '核对表层、绒毛浆、高分子、底膜等核心材料批次与基础指标。'],
  ['02', '过程抽检', '生产中跟进克重、尺寸、封边、压纹、平整度和包装一致性。'],
  ['03', '性能测试', '重点测试吸水速度、扩散面积、反渗量、承压和防漏表现。'],
  ['04', '出厂复核', '按订单要求完成装箱、标签、唛头与外观复查后安排出货。'],
];

const advantages = [
  {
    icon: Factory,
    title: '源头工厂',
    text: '从吸收芯体、表层材料到包装出货，全链路协同管理，响应更直接。',
  },
  {
    icon: FlaskConical,
    title: '定制研发',
    text: '支持尺寸、克重、吸水量、压纹、香型、包装规格和品牌视觉定制。',
  },
  {
    icon: ShieldCheck,
    title: '品质管控',
    text: '围绕吸水速度、反渗、拉伸、封边和包装一致性建立批次检测。',
  },
  {
    icon: Truck,
    title: '稳定交付',
    text: '面向跨境、电商、商超和品牌客户，提供稳定排产和出口配合。',
  },
  {
    icon: PackageCheck,
    title: '品牌服务',
    text: '自有品牌宠百思沉淀市场反馈，也能为客户提供私域品牌落地经验。',
  },
  {
    icon: BadgeCheck,
    title: '长期合作',
    text: '以透明沟通、柔性起订和持续优化，陪伴客户完成产品迭代。',
  },
];

function App() {
  const rootRef = useRef(null);
  const [isNavFloating, setIsNavFloating] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = rootRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!root || prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const easeOut = 'power4.out';
      const cinematicEase = 'expo.out';

      gsap.set('.nav', { y: -34, autoAlpha: 0 });
      gsap.set('.hero-video', { scale: 1.12, filter: 'blur(8px)' });
      gsap.set('.hero-overlay', { autoAlpha: 0.94 });
      gsap.set('.hero-title-block .eyebrow', {
        yPercent: 120,
        clipPath: 'inset(0 0 100% 0)',
      });
      gsap.set('.hero h1 span', {
        yPercent: 118,
        scaleY: 0.68,
        transformOrigin: '50% 100%',
        clipPath: 'inset(0 0 100% 0)',
      });
      gsap.set('.hero-side > *', { x: 84, autoAlpha: 0 });
      gsap.set('.hero-bottom-bar', {
        y: 72,
        scaleX: 0.92,
        autoAlpha: 0,
        transformOrigin: '50% 50%',
      });

      gsap
        .timeline({ defaults: { ease: easeOut } })
        .to('.hero-video', {
          scale: 1,
          filter: 'blur(0px)',
          duration: 2.2,
          ease: cinematicEase,
        })
        .to('.hero-overlay', { autoAlpha: 1, duration: 1.4 }, 0)
        .to('.nav', { y: 0, autoAlpha: 1, duration: 1.05 }, 0.18)
        .to(
          '.hero-title-block .eyebrow',
          {
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.0,
          },
          0.48,
        )
        .to(
          '.hero h1 span',
          {
            yPercent: 0,
            scaleY: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.45,
            stagger: 0.16,
            ease: 'expo.out',
          },
          0.62,
        )
        .to(
          '.hero-side > *',
          {
            x: 0,
            autoAlpha: 1,
            duration: 1.18,
            stagger: 0.16,
          },
          1.04,
        )
        .to(
          '.hero-bottom-bar',
          {
            y: 0,
            scaleX: 1,
            autoAlpha: 1,
            duration: 1.28,
            ease: 'expo.out',
          },
          1.28,
        );

      const sectionConfigs = [
        {
          section: '#about',
          title: '#about .section-kicker',
          image: '#about .about-media',
          imageInner: '#about .about-media img',
          items: '#about .about-copy h2, #about .about-copy p:not(.section-kicker), #about .contact-strip, #about .stat',
        },
        {
          section: '#projects',
          title: '#projects .section-kicker',
          image: '#projects .project-card',
          imageInner: '#projects .project-card img',
          items: '#projects .project-card',
        },
        {
          section: '#innovation',
          title: '#innovation .section-kicker',
          items: '#innovation .innovation-copy h2, #innovation .innovation-copy p:not(.section-kicker), #innovation .innovation-card',
        },
        {
          section: '#quality',
          title: '#quality .section-kicker',
          image: '#quality .quality-visual',
          imageInner: '#quality .quality-visual img',
          items: '#quality .quality-content h2, #quality .quality-content > p, #quality .inspection-item',
        },
        {
          section: '#advantages',
          title: '#advantages .section-kicker',
          items: '#advantages .section-head h2, #advantages .advantage-card',
        },
        {
          section: '#contact',
          title: '#contact .section-kicker',
          items: '#contact h2 span, #contact .contact-panel > *',
        },
      ];

      sectionConfigs.forEach(({ section, title, image, imageInner, items }) => {
        gsap.fromTo(
          title,
          {
            x: -180,
            scaleX: 1.55,
            transformOrigin: '0% 50%',
            clipPath: 'inset(0 100% 0 0)',
            autoAlpha: 0,
          },
          {
            x: 0,
            scaleX: 1,
            clipPath: 'inset(0 0% 0 0)',
            autoAlpha: 1,
            duration: 1.35,
            ease: cinematicEase,
            scrollTrigger: {
              trigger: section,
              start: 'top 74%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          items,
          {
            y: 72,
            scale: 0.97,
            autoAlpha: 0,
            clipPath: 'inset(18% 0 0 0)',
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.12,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 66%',
              once: true,
            },
          },
        );

        if (image) {
          gsap.fromTo(
            image,
            {
              clipPath: 'inset(0 0 100% 0)',
              y: 54,
            },
            {
              clipPath: 'inset(0 0 0% 0)',
              y: 0,
              duration: 1.45,
              ease: cinematicEase,
              scrollTrigger: {
                trigger: section,
                start: 'top 70%',
                once: true,
              },
            },
          );
        }

        if (imageInner) {
          gsap.fromTo(
            imageInner,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            },
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateNavState = () => {
      setIsNavFloating(window.scrollY > window.innerHeight * 0.82);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);

    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  return (
    <main ref={rootRef}>
      <nav className={`nav${isNavFloating ? ' is-floating' : ''}`}>
        <a className="brand" href="#home" aria-label="南通锦程臻护科技有限公司首页">
          <span>
            <strong>南通锦程臻护科技有限公司</strong>
            <small>Nantong JINCHENG ZENCARE Technology Company</small>
          </span>
        </a>
        <div className="nav-links" aria-label="主导航">
          <a href="#about">工厂简介</a>
          <a href="#projects">精选项目</a>
          <a href="#innovation">产品创新</a>
          <a href="#quality">产品质检</a>
          <a href="#advantages">工厂优势</a>
          <a href="#contact">联系合作</a>
        </div>
        <a className="nav-cta" href="#contact">
          联系我们
          <ArrowUpRight size={18} strokeWidth={1.8} />
        </a>
      </nav>

      <section className="hero" id="home">
        <video className="hero-video" src={heroVideo} autoPlay muted loop playsInline />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-main">
            <div className="hero-title-block">
              <p className="eyebrow">PET PADS OEM / ODM MANUFACTURER</p>
              <h1>
                <span>宠物尿垫</span>
                <span>源头工厂</span>
              </h1>
            </div>
            <div className="hero-side">
              <p className="hero-side-title">20年专注宠物护理用品制造</p>
              <p className="hero-copy">
                为品牌商、跨境卖家和渠道客户提供宠物尿垫、宠物尿裤及护理床垫的OEM/ODM定制开发与稳定交付。
              </p>
              <a className="hero-video-link" href="#projects">
                <span className="play-ring">
                  <Play size={24} fill="currentColor" strokeWidth={1.5} />
                </span>
                <span>查看工厂实景与生产能力</span>
              </a>
            </div>
          </div>
          <div className="hero-bottom-bar" aria-label="工厂核心实力">
            <div>
              <strong>20年</strong>
              <span>行业经验</span>
            </div>
            <div>
              <strong>12000平方</strong>
              <span>现代化厂房</span>
            </div>
            <div>
              <strong>8台</strong>
              <span>自动化产线</span>
            </div>
            <a href="#contact">
              获取定制方案
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="container about-grid">
          <div className="about-media">
            <img
              src="/images/factory-campus.jpeg"
              alt="南通锦程臻护科技有限公司工厂外景"
            />
            <div className="media-note">
              <Sparkles size={18} />
              <span>OEM / ODM / 宠百思自有品牌</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="section-kicker">Factory Profile</p>
            <h2>
              南通锦程臻护科技有限公司
              <span>Nantong JINCHENG ZENCARE Technology Company</span>
            </h2>
            <p>
              20年行业经验，专注于宠物尿垫、宠物尿裤和护理床垫等研发、生产与销售。
            </p>
            <p>
              厂房面积12000平方，自动化产线8台，稳定产能12000万片。
            </p>
            <div className="contact-strip">
              <span><Phone size={18} /> +86 15162883729</span>
              <span><Mail size={18} /> hengtuo@nthegntuo.com</span>
            </div>
            <div className="stats-grid">
              {stats.map(([value, label]) => (
                <div className="stat" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="section-kicker">Selected Projects</p>
              <h2>用大画面呈现工厂现场与制造能力。</h2>
            </div>
          </div>
          <div className="project-grid">
            {factoryImages.map((item, index) => (
              <article className={`project-card project-${index + 1}`} key={item.title}>
                <img src={item.src} alt={item.title} />
                <div className="project-content">
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section innovation" id="innovation">
        <div className="container innovation-grid">
          <div className="innovation-copy">
            <p className="section-kicker">Product Innovation</p>
            <h2>以研发能力驱动产品升级，让每一款护理用品更具市场认可度。</h2>
            <p>
              我们将20年行业经验沉淀为可复用的产品开发体系，从材料选型、结构设计、性能测试到包装呈现，协助客户打造稳定、专业且具备长期销售价值的产品方案。
            </p>
          </div>
          <div className="innovation-cards">
            {innovations.map(({ icon: Icon, title, text }) => (
              <article className="innovation-card" key={title}>
                <div className="icon-box">
                  <Icon size={26} strokeWidth={1.7} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section quality" id="quality">
        <div className="container quality-layout">
          <div className="quality-visual">
            <img
              src="/images/quality-inspection-lab-mask.png"
              alt="宠物尿垫产品质检与实验测试"
            />
            <div className="quality-badge">
              <Microscope size={20} />
              <span>Batch Inspection</span>
            </div>
          </div>
          <div className="quality-content">
            <p className="section-kicker">Quality Inspection</p>
            <h2>把质检前置到每一个批次，让交付更稳定。</h2>
            <p>
              产品质检围绕原料、生产过程、性能测试和出厂复核展开。基础版本先预留质检流程展示，后续可以替换为你的实验室、检测仪器、质检表和报告实拍。
            </p>
            <div className="inspection-list">
              {inspections.map(([step, title, text]) => (
                <article className="inspection-item" key={title}>
                  <strong>{step}</strong>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section advantages" id="advantages">
        <div className="container">
          <div className="section-head compact">
            <div>
              <p className="section-kicker">Why Petbasi</p>
              <h2>工厂优势</h2>
            </div>
          </div>
          <div className="advantage-grid">
            {advantages.map(({ icon: Icon, title, text }) => (
              <article className="advantage-card" key={title}>
                <div className="icon-box">
                  <Icon size={26} strokeWidth={1.7} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-page" id="contact">
        <div className="container contact-inner">
          <p className="section-kicker">Start Your Custom Order</p>
          <h2>
            <span>正在寻找宠物尿垫OEM/ODM工厂？</span>
            <span>欢迎与我们共创你的定制产品。</span>
          </h2>
          <div className="contact-panel">
            <a href="tel:+8615162883729">
              <Phone size={22} />
              <span>+86 15162883729</span>
            </a>
            <a href="mailto:hengtuo@nthegntuo.com">
              <Mail size={22} />
              <span>hengtuo@nthegntuo.com</span>
            </a>
            <span>
              <MapPin size={22} />
              <span>Nantong JINCHENG ZENCARE Technology Company</span>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

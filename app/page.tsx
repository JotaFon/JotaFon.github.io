'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Copy, Check, Download } from 'lucide-react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { usePortfolioMotion } from '@/components/portfolio/use-portfolio-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LanguageSwitcher } from '@/components/portfolio/language-switcher';
import { contactLinks } from '@/lib/contact';
import { SocialIcon } from '@/components/portfolio/social-icon';
import { PageLoader } from '@/components/portfolio/page-loader';
import { Sculpture } from '@/components/portfolio/sculpture';
import i18n from '@/lib/i18n';

type WorkItem = { company: string; type: string; role: string; date: string; title: string; description: string; details: string; stack: string[]; steps: { role: string; date: string }[] };
type SkillGroup = { title: string; items: string };

function Portfolio() {
  const { t, i18n: { resolvedLanguage } } = useTranslation('portfolio');
  const rootRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [sceneSettled, setSceneSettled] = useState(false);
  const onSceneSettled = useCallback(() => setSceneSettled(true), []);
  const onLoadingComplete = useCallback(() => setLoading(false), []);
  const items = t('work.items', { returnObjects: true }) as WorkItem[];
  const groups = t('about.groups', { returnObjects: true }) as SkillGroup[];
  const year = new Date().getFullYear();

  usePortfolioMotion({ rootRef, enabled: !loading, language: resolvedLanguage });

  useEffect(() => {

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(t('contact.email'));
      setCopyStatus('copied');
    } catch {
      setCopyStatus('copyError');
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => setCopyStatus(''), 3000);
  }

  return (
    <>
      {loading && <PageLoader sceneSettled={sceneSettled} contentRef={rootRef} onComplete={onLoadingComplete} />}
      <div ref={rootRef} className="portfolio-root" aria-busy={loading}>
      <div className="reading-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">{t('nav.skip')}</a>
<header className="site-header">
  <a href="#home" className="brand" aria-label={t('nav.home')}>
    <span className="monogram">
      <img
        src={t('brand.initials')}
        alt={t('brand.name')}
        className="w-18 h-18 object-contain"
      />
    </span>
    <span className="brand-name">
      {t('brand.shortName')}
      <br />
      {t('brand.surname')}
    </span>
  </a>

  <div className="header-actions">
    <nav aria-label={t('nav.label')}>
      <a href="#work">{t('nav.work')}</a>
      <a href="#about">{t('nav.about')}</a>
      <a className="nav-contact" href="#contact">
        {t('nav.contact')}
        <ArrowUpRight size={16} />
      </a>
    </nav>
    <LanguageSwitcher />
  </div>
</header>
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-top mono"><span className="hero-location"><i className="status-dot" />{t('hero.location')}</span></div>
          <div className="hero-main"><div className="hero-copy"><p className="eyebrow">{t('hero.eyebrow')}</p><h1><span>{t('hero.line1')}</span><span className="accent">{t('hero.line2')}</span></h1></div><div className="hero-summary"><p>{t('hero.intro')}</p><a className="round-link" href="#work">{t('hero.cta')}<span data-magnetic><ArrowDown size={20} /></span></a></div><Sculpture onSettled={onSceneSettled}/></div>
          <div className="hero-bottom mono"><span suppressHydrationWarning>{t('hero.edition', { year })}</span></div>
        </section>
        <section id="work" className="section work">
          <div className="section-heading"><div><h2 data-heading>{t('work.title')}</h2><p className="section-intro">{t('work.intro')}</p></div><ArrowDown className="heading-arrow" size={42} strokeWidth={1}/></div>
          <Accordion type="single" collapsible className="experience-list">
            {items.map(({ company, type, role, date, title, description, details, stack, steps }, index) => (
              <AccordionItem key={`${company}-${index}`} value={`work-${index}`} className="experience">
                <AccordionTrigger className="experience-trigger">
                  <span className="experience-company"><span className="company-name">{company}</span><span className="experience-role">{role}</span></span>
                  <span className="experience-date mono">{date}</span>
                  <span className="experience-plus" aria-hidden="true">+</span>
                </AccordionTrigger>
                <AccordionContent className="experience-content"><div className="experience-details"><p className="eyebrow">{type}</p><h3>{title}</h3><p>{description}</p>{steps.length > 0 && <ol className="career-steps">{steps.map((step) => <li key={step.date}><span className="mono">{step.date}</span><span>{step.role}</span></li>)}</ol>}<p>{details}</p><div className="tag-list" aria-label={t('work.stack')}>{stack.map((name) => <span key={name}>{name}</span>)}</div></div></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section id="about" className="section about">
          <div className="about-heading"><h2 data-heading>{t('about.title1')}<br /><span className="accent">{t('about.title2')}</span></h2></div>
          <div className="about-grid"><div className="about-art" data-reveal><div className="art-code" aria-hidden="true"><span>{t('about.badgeTop')}</span><span>{t('about.badgeBottom')}</span></div><p className="mono">{t('about.connection')}</p><div className="stat-row"><div><span>{t('about.years')}</span><p className="mono">{t('about.yearsLabel')}</p></div><div><span>{t('about.areas')}</span><p className="mono">{t('about.areasLabel')}</p></div></div></div>
          <div className="about-copy"><h3 className="reading-statement" aria-label={t('about.lead')}><span aria-hidden="true">{t('about.lead').split(' ').map((word, index) => <span className="reading-word" key={`${word}-${index}`}>{word}{' '}</span>)}</span></h3><p>{t('about.paragraph1')}</p><p>{t('about.paragraph2')}</p><div className="about-facts"><div><p className="eyebrow">{t('about.education')}</p><p>{t('about.degree')}</p><span>{t('about.school')}</span></div><div><p className="eyebrow">{t('about.languages')}</p><p>{t('about.languageList')}</p></div></div><a className="text-link" href={resolvedLanguage === 'en' ? '/joao-victor-fonseca-portfolio-en.pdf' : '/joao-victor-fonseca-portfolio.pdf'} download={t('about.pdfFile')}>{t('about.pdf')}<Download size={17}/></a></div></div>
          <div id="ai" className="ai-text">
            <h3>{t('ai.title')}</h3>
            <div><p>{t('ai.paragraph1')}</p><p>{t('ai.paragraph2')}</p><p className="ai-tools mono"><span>{t('ai.toolsLabel')}</span>{t('ai.tools')}</p></div>
          </div>
          <div className="skills"><p className="eyebrow">{t('about.stack')}</p>{groups.map(({ title, items: technologies }) => <div className="skill-group" key={title}><h3>{title}</h3><p>{technologies}</p></div>)}</div>
        </section>
        <section id="contact" className="section contact contact-hub">
          <div className="contact-main">
            <h2>{t('contact.title')}</h2>
            <p className="eyebrow">{t('contact.emailLabel')}</p>
            <a className="contact-email" href={contactLinks.gmail}>{t('contact.email')}</a>
            <div className="contact-actions">
              <button className="copy-email" onClick={copyEmail}>{copyStatus === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{t(copyStatus === 'copied' ? 'contact.copied' : 'contact.copy')}</button>
              <span className="contact-location mono"><i className="status-dot" />{t('contact.location')}</span>
            </div>
            <p className={copyStatus === 'copyError' ? 'copy-status copy-error' : 'copy-status sr-only'} role="status">{copyStatus ? t('contact.' + copyStatus) : ''}</p>
          </div>
          <ul className="contact-list" aria-label={t('contact.channels')}>
            {(['linkedin', 'github', 'whatsapp'] as const).map((channel) => (
              <li key={channel}>
                <a className="contact-row" href={contactLinks[channel]} target="_blank" rel="noreferrer">
                  <SocialIcon name={channel} />
                  <span className="contact-row-name">{t('contact.' + channel)}</span>
                  <span className="contact-row-detail mono">{t('contact.' + channel + 'Detail')}</span>
                  <span className="contact-row-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

      </main>
      <footer className="footer mono"><span suppressHydrationWarning>{t('contact.copyright', { year })}</span><a className="cursor-credit" href="http://www.rw-designer.com/cursor-set/handmickeymd" target="_blank" rel="noreferrer">{t('contact.cursorCredit')}</a><a href="#home" aria-label={t('contact.top')}><ArrowUp size={18}/></a></footer>
      </div>
    </>
  );
}

export default function Home() {

  return <I18nextProvider i18n={i18n}><Portfolio /></I18nextProvider>;
}

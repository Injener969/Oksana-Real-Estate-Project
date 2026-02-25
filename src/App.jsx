import { useState, useEffect, useMemo, useCallback, memo } from 'react'
import { motion, useSpring, useTransform, useMotionValue, AnimatePresence } from 'framer-motion'


// --- i18n Dictionary ---
const translations = {
  ru: {
    nav: { about: 'ОБО МНЕ', services: 'УСЛУГИ', contact: 'КОНТАКТЫ' },
    hero: {
      badge: 'КАРЕЛИЯ И ПЕТРОЗАВОДСК',
      title: 'Честный подход к',
      titleAccent: 'вашей недвижимости',
      subtitle: 'Помогаю людям находить дом мечты — просто и надежно. Работаю по всей Республике Карелия и городу Петрозаводску.',
      cta: 'ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ'
    },
    about: {
      title: 'Опыт и Гарантии',
      experience: 'ЛЕТ',
      desc: 'Сделки любой сложности и индивидуальный подход к каждому случаю в Карелии.',
      cardTitle: 'Безопасность сделки',
      cardDesc: 'Юридическое сопровождение до момента передачи ключей и подписания акта приема-передачи объекта.'
    },
    services: {
      title: 'Как мы будем работать',
      subtitle: 'Ваш доверенный человек в мире недвижимости Карелии',
      items: [
        { id: 1, h: 'ПРОДАЖА ОБЪЕКТА', p: 'Оценю, подготовлю и продам вашу недвижимость по максимально рыночной цене.' },
        { id: 2, h: 'ПОКУПКА ЖИЛЬЯ', p: 'Найду идеальный вариант в Петрозаводске или районе, проверю каждый угол.' },
        { id: 3, h: 'ИПОТЕКА ПОД КЛЮЧ', p: 'Беру на себя всю бумажную работу и помогу получить одобрение.' }
      ]
    },
    form: {
      title: 'Защищенная связь',
      subtitle: 'Оставьте заявку, и Оксана свяжется с вами лично',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: 'Телефон',
      legalLabel: 'Я согласен на обработку персональных данных',
      legalLink: 'Политика конфиденциальности',
      submit: 'ОТПРАВИТЬ ЗАПРОС',
      submitting: 'ОТПРАВКА...',
      successTitle: 'Спасибо, ',
      successDesc: 'Ваша заявка принята. Оксана перезвонит вам в ближайшее время.',
      reset: 'ОТПРАВИТЬ ЕЩЁ ОДНУ ЗАЯВКУ'
    }
  }
};

const ServiceCard3D = memo(({ title, text, mouseX, mouseY }) => {
  const rotateX = useSpring(useTransform(mouseY, [-500, 500], [10, -10]), { stiffness: 60, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-500, 500], [-10, 10]), { stiffness: 60, damping: 20 });

  return (
    <div className="card-wrapper" style={{ perspective: '1000px' }}>
      <motion.div
        style={{ rotateX, rotateY, willChange: 'transform' }}
        className="modern-card service-card"
      >
        <div className="card-content">
          <h3 className="card-h3">{title}</h3>
          <p className="card-text">{text}</p>
        </div>
      </motion.div>
    </div>
  );
});

ServiceCard3D.displayName = 'ServiceCard3D';

function App() {
  const [lang] = useState('ru');
  const t = useMemo(() => translations[lang], [lang]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', legal: true });
  const [displayName, setDisplayName] = useState('');

  useEffect(() => {
    const hasSent = localStorage.getItem('oksana_lead_sent');
    if (hasSent) {
      setDisplayName(localStorage.getItem('last_lead_name') || '');
      setSubmitted(true);
    }
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback((e) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  }, [mouseX, mouseY]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.legal) return setError('Необходимо согласие на обработку данных');
    setError('');

    if (formData.name.length < 2) return setError('Введите корректное имя');
    if (!/^[\d\+\-\(\) ]{10,20}$/.test(formData.phone)) return setError('Введите корректный телефон');

    setIsSubmitting(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      localStorage.setItem('oksana_lead_sent', 'true');
      localStorage.setItem('last_lead_name', formData.name);
      setDisplayName(formData.name);
      setSubmitted(true);
    } catch {
      setError('Ошибка при отправке.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="app-wrapper" onMouseMove={handleMouseMove} style={{ position: 'relative' }}>

      {/* Social Float (Скилл №41) */}
      <div className="social-float">
        <a href="https://t.me/OksanaS_Fortuna" target="_blank" rel="noreferrer" className="social-icon telegram" title="Написать в Telegram">
          <span>TG</span>
        </a>
        {/* Кнопка звонка: номер скрыт в тексте, активен при клике (tel:) */}
        <a href="tel:+79637477727" className="social-icon phone" title="Позвонить Оксане">
          <span>📞</span>
        </a>
      </div>

      <div className="aurora-bg" aria-hidden="true">
        <motion.div className="aurora-blur" style={{ background: '#0ea5e9', top: '5%', left: '5%' }} />
        <motion.div className="aurora-blur" style={{ background: '#6366f1', bottom: '5%', right: '5%' }} />
      </div>

      <header role="banner" className="site-header">
        <div className="container header-container" style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 0' }}>
          <div className="logo" style={{ fontWeight: '800' }}>ОКСАНА <span className="gradient-text">| ЭКСПЕРТ</span></div>
          <nav className="desktop-only" aria-label="Навигация">
            <ul style={{ display: 'flex', gap: '24px', listStyle: 'none' }}>
              <li><a href="#ОБО МНЕ" className="nav-link">{t.nav.about}</a></li>
              <li><a href="#УСЛУГИ" className="nav-link">{t.nav.services}</a></li>
              <li><a href="#КОНТАКТЫ" className="nav-link">{t.nav.contact}</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container hero-grid">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="badge">{t.hero.badge}</div>
            <h1 className="hero-h1" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: '1.2' }}>
              {t.hero.title} <br /><span className="gradient-text">{t.hero.titleAccent}</span>
            </h1>
            <p className="hero-sub" style={{ margin: '20px 0 40px', color: 'var(--text-secondary)' }}>{t.hero.subtitle}</p>
            <a href="#КОНТАКТЫ" className="btn-modern">{t.hero.cta}</a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <img src="/realtor.png" alt="Оксана" className="hero-img" style={{ maxWidth: '100%', borderRadius: '24px' }} />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="ОБО МНЕ" className="section-padding">
        <div className="container about-grid">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="section-h2" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{t.about.title}</h2>
            <div className="expr-counter" style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--accent-blue)' }}>
              13+ {t.about.experience}
            </div>
            <p className="about-text" style={{ marginTop: '20px' }}>{t.about.desc}</p>
          </motion.div>
          <article className="modern-card">
            <h3 style={{ marginBottom: '16px' }}>{t.about.cardTitle}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{t.about.cardDesc}</p>
          </article>
        </div>
      </section>

      {/* Services Section */}
      <section id="УСЛУГИ" className="section-padding">
        <div className="container">
          <h2 className="section-h2" style={{ textAlign: 'center', marginBottom: '60px' }}>{t.services.title}</h2>
          <div className="services-grid">
            {t.services.items.map(srv => (
              <ServiceCard3D key={srv.id} title={srv.h} text={srv.p} mouseX={mouseX} mouseY={mouseY} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="КОНТАКТЫ" className="section-padding">
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="modern-card" style={{ textAlign: 'center' }}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 style={{ color: 'var(--accent-blue)', fontSize: '2rem' }}>{t.form.successTitle}{displayName}!</h3>
                  <p style={{ margin: '20px 0' }}>{t.form.successDesc}</p>
                  <button onClick={() => setSubmitted(false)} className="btn-modern">{t.form.reset}</button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3>{t.form.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>{t.form.subtitle}</p>
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
                    <input type="text" placeholder={t.form.namePlaceholder} required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', color: '#fff' }} />
                    <input type="tel" placeholder={t.form.phonePlaceholder} required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', color: '#fff' }} />

                    <div className="legal-box">
                      <input type="checkbox" id="legal" checked={formData.legal} onChange={e => setFormData({ ...formData, legal: e.target.checked })} />
                      <label htmlFor="legal">
                        {t.form.legalLabel} <br /><a href="#">{t.form.legalLink}</a>
                      </label>
                    </div>

                    {error && <p style={{ color: '#ff4d4d', fontSize: '0.8rem' }}>{error}</p>}
                    <button type="submit" disabled={isSubmitting} className="btn-modern">
                      {isSubmitting ? t.form.submitting : t.form.submit}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <footer className="section-padding" style={{ textAlign: 'center', borderTop: '1px solid var(--border-light)' }}>
        <p><strong>Оксана | ВАШ ЭКСПЕРТ</strong></p>
        <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Петрозаводск, Республика Карелия</p>
        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.9rem' }}>
          <a href="tel:+79637477727" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>+7 (963) 747-77-27</a>
          <a href="https://t.me/OksanaS_Fortuna" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>@OksanaS_Fortuna</a>
        </div>
        <p style={{ fontSize: '0.8rem', marginTop: '20px', opacity: 0.5 }}>© {new Date().getFullYear()} Все права защищены</p>
      </footer>

    </main>
  )
}

export default App

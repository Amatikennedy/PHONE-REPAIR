import { useState } from 'react'
import {
  ArrowRight, BatteryCharging, Check, ChevronDown, Clock3, Headphones,
  Mail, MapPin, Menu, MessageCircle, Monitor, Phone,
  ShieldCheck, Smartphone, Users, Wrench, X, Zap,
} from 'lucide-react'

const phoneNumber = '256795887245'
const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello AMATI:K! I'd like to ask about a phone repair.")}`

const values = [
  { icon: ShieldCheck, title: 'Trusted & reliable' },
  { icon: Zap, title: 'Fast service' },
  { icon: Check, title: 'Affordable prices' },
  { icon: Headphones, title: 'Here to help' },
  { icon: Users, title: 'Customer first' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <a className="top-item location" href="https://maps.google.com/?q=Kampala+Uganda"><MapPin size={17} /> Kampala, Uganda</a>
          <span className="top-divider" />
          <a className="top-item" href="tel:+256795887245"><Phone size={16} /> 0795 887 245</a>
          <span className="top-divider" />
          <a className="top-item email-top" href="mailto:amatikphonerepair@gmail.com"><Mail size={17} /> amatikphonerepair@gmail.com</a>
          <span className="top-promise">Your phone, our priority.</span>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="AMATI:K Phone Repair home">
          <span className="brand-mark"><Smartphone size={35} strokeWidth={2.6} /><Wrench size={19} className="brand-wrench" /></span>
          <span className="brand-name"><strong>AMATI<span>:K</span></strong><small>PHONE REPAIR</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a className="nav-link active" href="#home" onClick={() => setMenuOpen(false)}><Smartphone size={17} /> Home</a>
          <a className="nav-link" href="#services" onClick={() => setMenuOpen(false)}><Wrench size={17} /> Services <ChevronDown className="nav-chevron" size={14} /></a>
          <a className="nav-link" href="#brands" onClick={() => setMenuOpen(false)}><Monitor size={17} /> Brands</a>
          <a className="nav-link" href="#about" onClick={() => setMenuOpen(false)}><Users size={17} /> About us</a>
          <a className="nav-link" href="#contact" onClick={() => setMenuOpen(false)}><Mail size={17} /> Contact</a>
          <a className="button button-yellow nav-book" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Book a repair</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="hero-content">
            <div className="eyebrow"><span /> KAMPALA'S PHONE REPAIR SPECIALIST</div>
            <h1>Broken phone?<br /><span>We’ll make it</span><br />good as new.</h1>
            <p className="hero-description">Screen cracked? Battery giving up? Get expert, dependable repairs for your phone, right here in Kampala.</p>
            <div className="hero-actions">
              <a className="button button-yellow" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Chat with us on WhatsApp <ArrowRight size={17} /></a>
              <a className="button button-outline" href="tel:+256795887245"><Phone size={17} /> Call 0795 887 245</a>
            </div>
            <div className="hero-points"><span><Check size={16} /> All major brands</span><span><Check size={16} /> Friendly local service</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of a phone ready for repair">
            <div className="art-ring ring-one" /><div className="art-ring ring-two" />
            <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
            <div className="repair-card"><div className="phone-frame"><div className="phone-island" /><div className="phone-screen"><div className="screen-shine" /><div className="screen-bolt"><Zap size={45} fill="currentColor" /></div><div className="screen-caption">BACK IN ACTION</div></div><div className="phone-home" /></div>
              <div className="repair-tool tool-one"><Wrench size={30} /></div><div className="repair-tool tool-two"><span>+</span></div>
            </div>
            <div className="art-tag"><span className="tag-icon"><Check size={16} /></span><span><strong>Ready when you are</strong><small>Repairs you can rely on</small></span></div>
            <div className="art-decoration deco-one" /><div className="art-decoration deco-two" />
          </div>
          <div className="hero-index"><span>01</span><i /> KAMPALA · UGANDA</div>
        </section>

        <section className="trust-strip" aria-label="What you can expect">
          {values.map(({ icon: Icon, title }) => <div className="trust-item" key={title}><Icon size={25} strokeWidth={2.1} /><span>{title}</span></div>)}
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading"><div><span className="section-kicker">CARE FOR YOUR DEVICE</span><h2>Let’s get your phone <span>fixed.</span></h2></div><a href={whatsappLink} target="_blank" rel="noreferrer" className="text-link">Ask about a repair <ArrowRight size={17} /></a></div>
          <div className="service-grid">
            <article className="service-card featured-card"><div className="service-icon"><Monitor size={24} /></div><span className="card-number">01 / SCREEN</span><h3>Screen & display</h3><p>Cracked glass or a stubborn display? Let’s bring your screen back to life.</p><a href={`${whatsappLink}&service=screen`} target="_blank" rel="noreferrer">Get it fixed <ArrowRight size={16} /></a></article>
            <article className="service-card"><div className="service-icon"><Smartphone size={24} /></div><span className="card-number">02 / TOUCH</span><h3>Touch repair</h3><p>Get your touchscreen responding smoothly and reliably again.</p><a href={whatsappLink} target="_blank" rel="noreferrer">Get it fixed <ArrowRight size={16} /></a></article>
            <article className="service-card"><div className="service-icon"><BatteryCharging size={24} /></div><span className="card-number">03 / BATTERY</span><h3>Battery replacement</h3><p>Running out of charge too soon? Get more life out of every day.</p><a href={whatsappLink} target="_blank" rel="noreferrer">Get it fixed <ArrowRight size={16} /></a></article>
            <article className="service-card"><div className="service-icon"><Zap size={24} /></div><span className="card-number">04 / WATER DAMAGE</span><h3>Water damage</h3><p>Accidents happen. Reach out and find out what we can do to help.</p><a href={whatsappLink} target="_blank" rel="noreferrer">Get help <ArrowRight size={16} /></a></article>
          </div>
        </section>

        <section className="brand-section" id="brands"><div className="brand-section-inner"><div className="brand-copy"><span className="section-kicker">YOUR DEVICE IS IN GOOD HANDS</span><h2>Great with the brands <span>you love.</span></h2><p>We work with all major smartphone brands. Tell us what you have and we’ll help with the next step.</p><a href={whatsappLink} target="_blank" rel="noreferrer" className="text-link">Ask us about your phone <ArrowRight size={17} /></a></div><div className="brand-list"><span className="brand-pill brand-apple">● Apple</span><span className="brand-pill">SAMSUNG</span><span className="brand-pill brand-xiaomi">mi <b>Xiaomi</b></span><span className="brand-pill brand-tecno">TECNO</span><span className="brand-pill brand-infinix">Infinix</span><span className="brand-pill brand-huawei">HUAWEI</span></div></div></section>

        <section className="about-section section-wrap" id="about"><div className="about-symbol"><div className="symbol-circle"><Smartphone size={50} /><span><Wrench size={23} /></span></div><div className="symbol-label">LOCAL EXPERTS<br />KAMPALA, UGANDA</div></div><div className="about-copy"><span className="section-kicker">A FRIENDLY REPAIR PARTNER</span><h2>Good service.<br /><span>Good as new.</span></h2><p>At AMATI:K, we know how much your phone matters. We’re here in Kampala to make getting it repaired straightforward, with friendly support from your first message.</p><div className="about-facts"><span><Check size={16} /> Clear, helpful advice</span><span><Check size={16} /> Support for all major brands</span></div></div><div className="about-note"><Clock3 size={21} /><div><strong>Need a hand?</strong><span>We’re just a message away.</span></div></div></section>

        <section className="contact-banner" id="contact"><div className="contact-dot" /><div className="contact-copy"><span className="section-kicker">LET’S GET YOU CONNECTED</span><h2>Ready to get your phone back?</h2><p>Tell us what happened and we’ll help you figure out what’s next.</p></div><div className="contact-actions"><a className="button button-yellow" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp us</a><a href="tel:+256795887245" className="contact-number"><Phone size={16} /> 0795 887 245</a></div></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Smartphone size={30} /><Wrench size={16} className="brand-wrench" /></span><span className="brand-name"><strong>AMATI<span>:K</span></strong><small>PHONE REPAIR</small></span></a><span className="footer-copy">A little care goes a long way. <b> Kampala, Uganda</b></span><a href="mailto:amatikphonerepair@gmail.com" className="footer-email"><Mail size={15} /> amatikphonerepair@gmail.com</a></footer>
      <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={23} /><span>Chat with us</span></a>
    </>
  )
}

export default App

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowRight, BatteryCharging, Check, Clock3, Headphones, Mail,
  MapPin, Menu, MessageCircle, Monitor, Phone, ShieldCheck,
  Smartphone, Users, Wrench, X, Zap,
} from 'lucide-react'

const phoneNumber = '256795887245'
const phoneLabel = '0795 887 245'
const email = 'amatikphonerepair@gmail.com'
const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello AMATI:K! I'd like to ask about a phone repair.")}`
const branchLocations = ['Koboko', 'Yumbe', 'Masaka', 'Wakiso', 'Luweero', 'Kawempe']

type Page = 'home' | 'brands' | 'about' | 'contact' | 'book-repair'
const pages: { id: Page; title: string }[] = [
  { id: 'home', title: 'Home' },
  { id: 'brands', title: 'Brands' },
  { id: 'about', title: 'About us' },
  { id: 'contact', title: 'Contact' },
  { id: 'book-repair', title: 'Book repair' },
]

const values = [
  { icon: ShieldCheck, title: 'Trusted & reliable' },
  { icon: Zap, title: 'Fast service' },
  { icon: Check, title: 'Affordable prices' },
  { icon: Headphones, title: 'Here to help' },
  { icon: Users, title: 'Customer first' },
]

const services = [
  { icon: Monitor, number: '01 / SCREEN', title: 'Screen & display', description: 'Cracked glass or a stubborn display? Let’s bring your screen back to life.' },
  { icon: Smartphone, number: '02 / TOUCH', title: 'Touch repair', description: 'Get your touchscreen responding smoothly and reliably again.' },
  { icon: BatteryCharging, number: '03 / BATTERY', title: 'Battery replacement', description: 'Running out of charge too soon? Get more life out of every day.' },
  { icon: Zap, number: '04 / WATER DAMAGE', title: 'Water damage', description: 'Accidents happen. Reach out and find out what we can do to help.' },
]

const brandNames = ['Apple', 'SAMSUNG', 'Xiaomi', 'TECNO', 'Infinix', 'HUAWEI']

function currentPage(): Page {
  const slug = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0]
  return pages.some(({ id }) => id === slug) ? slug as Page : 'home'
}

function App() {
  const [page, setPage] = useState<Page>(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHashChange = () => {
      setPage(currentPage())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <a className="top-item location" href="https://maps.google.com/?q=Arua+Uganda"><MapPin size={17} /> Arua, Uganda</a>
          <span className="top-divider" />
          <a className="top-item" href={`tel:+${phoneNumber}`}><Phone size={16} /> {phoneLabel}</a>
          <span className="top-divider" />
          <a className="top-item email-top" href={`mailto:${email}`}><Mail size={17} /> {email}</a>
          <span className="top-promise">Your phone, our priority.</span>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="#/home" aria-label="AMATI:K Phone Repair home">
          <span className="brand-mark"><Smartphone size={35} strokeWidth={2.6} /><Wrench size={19} className="brand-wrench" /></span>
          <span className="brand-name"><strong>AMATI<span>:K</span></strong><small>PHONE REPAIR</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {pages.map(({ id, title }) => <a key={id} className={`nav-link ${page === id ? 'active' : ''}`} href={`#/${id}`} onClick={() => setMenuOpen(false)}>{title}</a>)}
          <a className="button button-yellow nav-book" href="#/book-repair" onClick={() => setMenuOpen(false)}><MessageCircle size={17} /> Book a repair</a>
        </nav>
      </header>

      <main key={page}>
        {page === 'home' && <HomePage />}
        {page === 'brands' && <BrandsPage />}
        {page === 'about' && <AboutPage />}
        {page === 'contact' && <ContactPage />}
        {page === 'book-repair' && <BookRepairPage />}
      </main>

      <Footer />
      <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={23} /><span>Chat with us</span></a>
    </>
  )
}

function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-glow" />
      <div className="hero-content">
        <div className="eyebrow"><span /> ARUA'S PHONE REPAIR SPECIALIST</div>
        <h1>Broken phone?<br /><span>We’ll make it</span><br />good as new.</h1>
        <p className="hero-description">Screen cracked? Battery giving up? Get expert, dependable repairs in Arua and at our branches across Uganda.</p>
        <div className="hero-actions">
          <a className="button button-yellow" href="#/book-repair"><MessageCircle size={19} /> Book your repair <ArrowRight size={17} /></a>
          <a className="button button-outline" href={`tel:+${phoneNumber}`}><Phone size={17} /> Call {phoneLabel}</a>
        </div>
        <div className="hero-points"><span><Check size={16} /> All major brands</span><span><Check size={16} /> Friendly local service</span></div>
      </div>
      <PhoneIllustration />
      <div className="hero-index"><span>01</span><i /> ARUA · UGANDA</div>
    </section>

    <section className="trust-strip" aria-label="What you can expect">
      {values.map(({ icon: Icon, title }) => <div className="trust-item" key={title}><Icon size={25} strokeWidth={2.1} /><span>{title}</span></div>)}
    </section>

    <section className="services-section section-wrap">
      <div className="section-heading"><div><span className="section-kicker">CARE FOR YOUR DEVICE</span><h2>Let’s get your phone <span>fixed.</span></h2></div><a href="#/book-repair" className="text-link">Book a repair <ArrowRight size={17} /></a></div>
      <ServiceGrid />
    </section>
    <section className="home-cta"><span className="section-kicker">NEED A HAND WITH YOUR PHONE?</span><h2>Serving Arua and six branches across Uganda.</h2><a className="button button-yellow" href="#/contact">Find a branch <ArrowRight size={17} /></a></section>
  </>
}

function PhoneIllustration() {
  return <div className="hero-art" aria-label="Illustration of a phone ready for repair">
    <div className="art-ring ring-one" /><div className="art-ring ring-two" />
    <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
    <div className="repair-card"><div className="phone-frame"><div className="phone-island" /><div className="phone-screen"><div className="screen-shine" /><div className="screen-bolt"><Zap size={45} fill="currentColor" /></div><div className="screen-caption">BACK IN ACTION</div></div><div className="phone-home" /></div>
      <div className="repair-tool tool-one"><Wrench size={30} /></div><div className="repair-tool tool-two"><span>+</span></div>
    </div>
    <div className="art-tag"><span className="tag-icon"><Check size={16} /></span><span><strong>Ready when you are</strong><small>Repairs you can rely on</small></span></div>
    <div className="art-decoration deco-one" /><div className="art-decoration deco-two" />
  </div>
}

function ServiceGrid() {
  return <div className="service-grid">{services.map(({ icon: Icon, number, title, description }, index) => <article className={`service-card ${index === 0 ? 'featured-card' : ''}`} key={number}>
    <div className="service-icon"><Icon size={24} /></div><span className="card-number">{number}</span><h3>{title}</h3><p>{description}</p><a href="#/book-repair">Get it fixed <ArrowRight size={16} /></a>
  </article>)}</div>
}

function PageShell({ kicker, title, subtitle, children }: { kicker: string; title: ReactNode; subtitle: string; children: ReactNode }) {
  return <div className="inner-page"><div className="page-heading"><span className="section-kicker">{kicker}</span><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>
}

function BrandsPage() {
  return <PageShell kicker="REPAIRS FOR YOUR DEVICE" title={<>Great with the brands <span>you love.</span></>} subtitle="We work with all major smartphone brands. Tell us what you have and we’ll help with the next step.">
    <div className="brand-page-grid">{brandNames.map((brand, index) => <article className="brand-feature" key={brand}><span className={`brand-pill brand-pill-${index}`}>{brand}</span><h2>{brand}</h2><p>Get in touch about your {brand} phone. We’ll help you find the right repair for your device.</p><a className="text-link" href="#/book-repair">Ask about your {brand} <ArrowRight size={17} /></a></article>)}</div>
    <div className="page-callout"><Smartphone size={27} /><p>Don’t see your brand? <strong>We work with all major brands.</strong></p><a className="button button-yellow" href="#/contact">Ask us <ArrowRight size={17} /></a></div>
  </PageShell>
}

function AboutPage() {
  return <PageShell kicker="A FRIENDLY REPAIR PARTNER" title={<>Good service.<br /><span>Good as new.</span></>} subtitle="Your phone matters. Based in Arua, we make getting it repaired straightforward, with branches across Uganda.">
    <div className="about-page-grid">
      <div className="about-symbol"><div className="symbol-circle"><Smartphone size={50} /><span><Wrench size={23} /></span></div><div className="symbol-label">MAIN LOCATION<br />ARUA, UGANDA</div></div>
      <div className="about-page-copy"><h2>Here to help you get connected again.</h2><p>At AMATI:K Phone Repair, we know how much you depend on your phone every day. We offer friendly support from your first message and help you figure out the best next step for your device.</p><div className="about-facts"><span><Check size={16} /> Clear, helpful advice</span><span><Check size={16} /> Support for all major brands</span><span><Check size={16} /> Main location in Arua</span></div></div>
    </div>
    <div className="values-grid">{values.map(({ icon: Icon, title }) => <div className="value-card" key={title}><Icon size={25} /><strong>{title}</strong></div>)}</div>
    <div className="page-callout"><Clock3 size={25} /><p>Have a question about a repair? <strong>We’re just a message away.</strong></p><a className="button button-yellow" href="#/contact">Contact us <ArrowRight size={17} /></a></div>
  </PageShell>
}

function ContactPage() {
  return <PageShell kicker="LET’S GET YOU CONNECTED" title={<>We’re here to <span>help.</span></>} subtitle="Tell us what happened to your phone and we’ll help you figure out what’s next.">
    <div className="contact-page-grid">
      <a className="contact-detail-card" href={`tel:+${phoneNumber}`}><span className="contact-detail-icon"><Phone size={24} /></span><span className="contact-card-kicker">CALL US</span><strong>{phoneLabel}</strong><small>Tap to call AMATI:K</small><ArrowRight className="contact-card-arrow" size={18} /></a>
      <a className="contact-detail-card" href={`mailto:${email}`}><span className="contact-detail-icon"><Mail size={24} /></span><span className="contact-card-kicker">EMAIL US</span><strong>{email}</strong><small>Send us your repair question</small><ArrowRight className="contact-card-arrow" size={18} /></a>
      <a className="contact-detail-card" href="https://maps.google.com/?q=Arua+Uganda" target="_blank" rel="noreferrer"><span className="contact-detail-icon"><MapPin size={24} /></span><span className="contact-card-kicker">MAIN LOCATION</span><strong>Arua, Uganda</strong><small>Open the map for directions</small><ArrowRight className="contact-card-arrow" size={18} /></a>
    </div>
    <section className="branches-panel" aria-labelledby="branches-title"><div><span className="section-kicker">OUR LOCATIONS</span><h2 id="branches-title">Visit one of our branches</h2><p>AMATI:K Phone Repair serves customers from Arua and these branch locations.</p></div><div className="branch-list"><span className="branch-chip branch-main"><MapPin size={15} /> Arua <small>Main</small></span>{branchLocations.map((location) => <span className="branch-chip" key={location}><MapPin size={15} /> {location}</span>)}</div></section>
    <div className="contact-whatsapp"><div><span className="section-kicker">THE QUICK WAY TO REACH US</span><h2>Message us on WhatsApp.</h2><p>Share your phone brand and what needs fixing. We’ll be glad to help.</p></div><a className="button button-yellow" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Chat on WhatsApp</a></div>
  </PageShell>
}

function BookRepairPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const customerName = String(data.get('name') || '').trim()
    const customerPhone = String(data.get('phone') || '').trim()
    const brand = String(data.get('brand') || '').trim()
    const service = String(data.get('service') || '').trim()
    const details = String(data.get('details') || '').trim()
    const text = `Hello AMATI:K! I'd like to book a repair.\nName: ${customerName}\nMy phone: ${customerPhone}\nBrand: ${brand}\nRepair needed: ${service}\nDetails: ${details}`
    const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`
    const popup = window.open(link, '_blank')
    if (popup) {
      popup.opener = null
      setSubmitted(true)
    }
    else setFormError('Your browser blocked the WhatsApp tab. Please allow pop-ups or message us directly using the WhatsApp button.')
  }

  return <PageShell kicker="BOOK A PHONE REPAIR" title={<>Let’s get your phone <span>fixed.</span></>} subtitle="Share a few details about your device and repair. We’ll open WhatsApp so you can send your request to our team.">
    <div className="booking-layout">
      <form className="booking-form" onSubmit={submitBooking}>
        <div className="form-heading"><span>REPAIR REQUEST</span><small>We’ll confirm the details with you on WhatsApp.</small></div>
        <div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="e.g. Alex" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="e.g. 07xx xxx xxx" required /></label></div>
        <div className="form-row"><label>Phone brand<select name="brand" defaultValue="" required><option value="" disabled>Select your brand</option>{brandNames.map((brand) => <option key={brand}>{brand}</option>)}<option>Other</option></select></label><label>Repair needed<select name="service" defaultValue="" required><option value="" disabled>Select a repair</option>{services.map(({ title }) => <option key={title}>{title}</option>)}<option>Other / not sure</option></select></label></div>
        <label>What happened?<textarea name="details" rows={4} placeholder="Tell us a little about the issue..." required /></label>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        {submitted && <p className="form-success" role="status">Your repair request is ready in WhatsApp. Send the message to reach us.</p>}
        <button type="submit" className="button button-yellow booking-submit"><MessageCircle size={19} /> Continue to WhatsApp <ArrowRight size={17} /></button>
        <p className="form-footnote">Your details are added to a WhatsApp message for AMATI:K.</p>
      </form>
      <aside className="booking-aside"><span className="section-kicker">NEED HELP FIRST?</span><h2>Talk it through with us.</h2><p>Not sure which repair to choose? Give us a call or send a WhatsApp message and we’ll help you figure out what’s next.</p><a href={`tel:+${phoneNumber}`} className="booking-phone"><Phone size={17} /> {phoneLabel}</a><a href={whatsappLink} target="_blank" rel="noreferrer" className="text-link">Message us directly <ArrowRight size={17} /></a></aside>
    </div>
  </PageShell>
}

function Footer() {
  return <footer className="footer"><a className="brand footer-brand" href="#/home"><span className="brand-mark"><Smartphone size={30} /><Wrench size={16} className="brand-wrench" /></span><span className="brand-name"><strong>AMATI<span>:K</span></strong><small>PHONE REPAIR</small></span></a><span className="footer-copy">A little care goes a long way. <b>Arua, Uganda</b></span><a href={`mailto:${email}`} className="footer-email"><Mail size={15} /> {email}</a></footer>
}

export default App

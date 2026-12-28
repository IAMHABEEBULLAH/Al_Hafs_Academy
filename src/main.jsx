import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight, BookOpen, GraduationCap, BookMarked, Star, ShieldCheck, HeartHandshake, Users, MapPin, Phone, Mail, Clock, ChevronRight, Send, Instagram, Facebook, MessageCircle, Quote, Sparkles } from 'lucide-react';
import './styles.css';

const phoneNumbers = ['08063919992', '08059988500', '0703953909'];
const programmes = [
  { icon: Star, title: 'Nursery', text: 'A warm start for curious young minds, with care, play and foundational learning.', tag: 'Early years' },
  { icon: BookOpen, title: 'Primary', text: 'Strong foundations in literacy, numeracy, discovery and positive character.', tag: 'Core foundations' },
  { icon: GraduationCap, title: 'Secondary', text: 'A supportive environment for deeper learning, confidence and future readiness.', tag: 'Future ready' },
  { icon: BookMarked, title: 'Tahfiz & Qur’anic Education', text: 'A dedicated pathway for Qur’an learning, recitation, memorisation and revision.', tag: 'Faith & knowledge' },
];
const features = [
  { icon: GraduationCap, title: 'Balanced education', text: 'Nigerian academic learning alongside Islamic education.' },
  { icon: HeartHandshake, title: 'Character development', text: 'Encouraging respect, responsibility, discipline and kindness.' },
  { icon: Users, title: 'Supportive community', text: 'A school community where learners are guided to grow.' },
  { icon: ShieldCheck, title: 'A purposeful environment', text: 'Learning with knowledge, values and a sense of direction.' },
];

function ImagePlaceholder({ title, hint, className = '' }) {
  return <div className={`image-placeholder ${className}`}><div className="placeholder-icon"><Sparkles size={20}/></div><strong>{title}</strong><span>{hint}</span><small>IMAGE NEEDED</small></div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const nav = [['Home','#home'],['About','#about'],['Academics','#academics'],['Tahfiz','#tahfiz'],['Admissions','#admissions'],['Gallery','#gallery'],['Contact','#contact']];
  const closeMenu = () => setMenuOpen(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return <div>
    <div className="topline"><div className="container topline-inner"><span><MapPin size={13}/> No. 7 Ashiru Road, Unguwan Dosa, Kaduna</span><span className="top-email"><Mail size={13}/> alhafsacademy@gmail.com</span></div></div>
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          <div className="brand-mark"> <img src="/images/school-logo.png" alt="Al-Hafs Academy Logo" /></div>
          <div><strong>AL-HAFS <em>ACADEMY</em></strong><small>KNOWLEDGE • CHARACTER • EXCELLENCE</small></div>
        </a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([label,href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#admissions" onClick={closeMenu}>Enquire now <ArrowUpRight size={15}/></a></nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-photo"></div><div className="hero-shade"></div><div className="hero-red-edge"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow light"><span></span> NURSERY • PRIMARY • SECONDARY • TAHFIZ</div>
            <h1>Building knowledge.<br/><em>Nurturing character.</em></h1>
            <p className="hero-lead">A balanced educational journey where academic learning and Islamic values come together to inspire excellence.</p>
            <div className="hero-actions"><a className="btn btn-red" href="#admissions">Explore admissions <ArrowUpRight size={17}/></a><a className="btn btn-glass" href="#about">Discover our school <ChevronRight size={17}/></a></div>
            <div className="hero-note"><span className="note-line"></span><span>Knowledge is the key to success.</span></div>
          </div>
          <div className="hero-caption"><span className="caption-dot"></span> OUR SCHOOL • UNGUWAN DOSA, KADUNA</div>
        </div>
      </section>

      <section className="quick-strip"><div className="container quick-grid"><div><span className="quick-number">01</span><div><b>Academic learning</b><small>Nursery to Secondary</small></div></div><div><span className="quick-number">02</span><div><b>Islamic education</b><small>Tahfiz & Qur’anic learning</small></div></div><div><span className="quick-number">03</span><div><b>Whole-child growth</b><small>Knowledge and character</small></div></div></div></section>

      <section className="section about-section" id="about"><div className="container about-grid">
        <div className="about-visual"><img src="/images/school-building-hero.png" alt="Al-Hafs Academy school building and entrance"/><div className="photo-label"><span>AL-HAFS ACADEMY</span><small>UNGuwan DOSA, KADUNA</small></div><div className="red-corner"></div></div>
        <div className="about-copy"><div className="eyebrow"><span></span> WELCOME TO AL-HAFS</div><h2>Education for the mind.<br/><em>Values for life.</em></h2><p>At Al-Hafs Academy, we believe education should do more than prepare learners for examinations. It should help them build knowledge, develop good character and find purpose in what they learn.</p><p>Our educational approach brings together the Nigerian curriculum and Islamic learning, with pathways from Nursery and Primary through Secondary education, alongside Tahfiz and Qur’anic education.</p><a className="text-link" href="#academics">Explore our learning pathways <ArrowUpRight size={17}/></a></div>
      </div></section>

      <section className="section programmes-section" id="academics"><div className="container"><div className="section-head"><div><div className="eyebrow"><span></span> LEARNING PATHWAYS</div><h2>Room to learn.<br/><em>Space to become.</em></h2></div><p>Different stages, one shared commitment: helping every learner build a strong foundation for the future.</p></div>
        <div className="programme-grid">{programmes.map((item,i)=>{const Icon=item.icon;return <article className={`programme-card card-${i+1}`} key={item.title}><div className="card-top"><span className="card-icon"><Icon size={23}/></span><span className="card-index">0{i+1}</span></div><small className="card-tag">{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p><a href={i===3?'#tahfiz':'#admissions'} aria-label={`Learn about ${item.title}`}><ArrowUpRight size={19}/></a></article>})}</div>
      </div></section>

      <section className="tahfiz-section" id="tahfiz"><div className="tahfiz-pattern"></div><div className="container tahfiz-grid"><div className="tahfiz-copy"><div className="eyebrow light"><span></span> ISLAMIC & QUR’ANIC EDUCATION</div><h2>Rooted in faith.<br/><em>Growing in knowledge.</em></h2><p>Our Tahfiz and Qur’anic education pathway reflects the importance of learning, understanding and maintaining a meaningful relationship with the Qur’an.</p><a className="btn btn-white" href="#admissions">Ask about Tahfiz <ArrowUpRight size={17}/></a></div><div className="tahfiz-image"><ImagePlaceholder title="Qur’anic learning photograph" hint="Add a real photo of a Tahfiz lesson or Qur’an class."/></div></div></section>

      <section className="section values-section"><div className="container"><div className="section-head centered"><div><div className="eyebrow"><span></span> THE AL-HAFS EXPERIENCE</div><h2>More than lessons.<br/><em>A foundation for life.</em></h2></div><p>We want learners to grow academically, socially and morally, supported by a purposeful school environment.</p></div><div className="values-grid">{features.map((f,i)=>{const Icon=f.icon;return <div className="value-item" key={f.title}><div className="value-icon"><Icon size={22}/></div><span className="value-no">0{i+1}</span><h3>{f.title}</h3><p>{f.text}</p></div>})}</div></div></section>

      <section className="campus-section" id="gallery"><div className="container"><div className="section-head"><div><div className="eyebrow"><span></span> LIFE AT AL-HAFS</div><h2>A place to learn.<br/><em>A community to grow.</em></h2></div><p>Get a closer look at our learning spaces, people and everyday school experiences.</p></div><div className="gallery-grid"><ImagePlaceholder title="Classroom & learning" hint="Add a bright classroom photograph." className="gallery-large"/><ImagePlaceholder title="Students & teachers" hint="Add a school activity photograph."/><ImagePlaceholder title="School facilities" hint="Add library, ICT or facilities photo."/></div></div></section>

      <section className="admission-section" id="admissions"><div className="container admission-inner"><div><div className="eyebrow light"><span></span> TAKE THE NEXT STEP</div><h2>Give your child a<br/><em>stronger foundation.</em></h2><p>Interested in Al-Hafs Academy? Speak with the school to learn about available classes, admission requirements and the application process.</p></div><div className="admission-action"><a className="btn btn-red btn-large" href="https://wa.me/2348063991992?text=Hello%20Al-Hafs%20Academy%2C%20I%20would%20like%20to%20make%20an%20admission%20enquiry." target="_blank" rel="noreferrer"><MessageCircle size={18}/> Make an admission enquiry</a><small>WhatsApp enquiry • Please confirm the official admission line before launch.</small></div></div></section>

      <section className="section contact-section" id="contact"><div className="container contact-grid"><div><div className="eyebrow"><span></span> GET IN TOUCH</div><h2>We’d love to<br/><em>hear from you.</em></h2><p>Contact Al-Hafs Academy for enquiries about admissions, programmes and school visits.</p><div className="contact-details"><div><MapPin/><span><b>Visit us</b><small>No. 7 Ashiru Road, Behind Legislative Quarters,<br/>Unguwan Dosa, Kaduna, Nigeria.</small></span></div><div><Mail/><span><b>Email</b><a href="mailto:alhafsacademy@gmail.com">alhafsacademy@gmail.com</a></span></div><div><Phone/><span><b>Phone</b>{phoneNumbers.map(n=><a key={n} href={`tel:${n.replaceAll(' ','')}`}>{n}</a>)}</span></div></div></div>
        <form className="enquiry-form" onSubmit={submit}><div className="form-title"><span>ADMISSION & GENERAL ENQUIRIES</span><h3>Send us a message</h3><p>Complete the form and your email app will open with your enquiry.</p></div>{sent ? <div className="form-success">Thank you. Your enquiry details are ready. Please use the email link below to send them.<br/><a href="mailto:alhafsacademy@gmail.com">Email Al-Hafs Academy</a></div> : <><label>Your name<input required placeholder="Enter your full name"/></label><label>Phone number<input required type="tel" placeholder="e.g. 080..."/></label><label>What is your enquiry about?<select defaultValue="Admissions"><option>Admissions</option><option>Academic programmes</option><option>Tahfiz / Qur’anic education</option><option>School visit</option><option>Other</option></select></label><label>Message<textarea required rows="4" placeholder="How can we help you?"></textarea></label><button className="btn btn-blue" type="submit">Prepare enquiry <Send size={16}/></button></>}</form>
      </div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><div className="brand-mark"><BookOpen size={25}/><i>AH</i></div><div><strong>AL-HAFS <em>ACADEMY</em></strong><small>KNOWLEDGE • CHARACTER • EXCELLENCE</small></div></a><p>Knowledge is the key to success.</p></div><div><b>Explore</b><a href="#about">About us</a><a href="#academics">Academics</a><a href="#tahfiz">Tahfiz education</a><a href="#admissions">Admissions</a></div><div><b>Contact</b><span>No. 7 Ashiru Road,<br/>Unguwan Dosa, Kaduna.</span><a href="mailto:alhafsacademy@gmail.com">alhafsacademy@gmail.com</a><a href="tel:08063919992">08063919992</a></div><div><b>School enquiries</b><p>For admission and programme enquiries, contact the school directly.</p><a className="footer-whatsapp" href="https://wa.me/2348063991992" target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Al-Hafs Academy. All rights reserved.</span><span>Built with care for learning and growth.</span></div></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);

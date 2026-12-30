"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./heavenlybraids.module.css";

const email = "nay.rxse12@gmail.com";

const stylesList = [
  { name: "Knotless braids", note: "A clean, lightweight finish with room to make it your own.", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=88", alt: "Close detail of a braided hairstyle" },
  { name: "Boho braids", note: "Soft texture and a little movement through the lengths.", image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=88", alt: "Textured braided hair styling" },
  { name: "Fulani braids", note: "Expressive parting and detail-led protective styling.", image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=88", alt: "Detailed braided hair look" },
  { name: "Cornrows", note: "A timeless look shaped by neat lines and precision.", image: "https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&w=1200&q=88", alt: "Cornrow-inspired braided hairstyle" },
];

const faqs = [
  { q: "Not sure which style to choose?", a: "Send the studio a reference photo and a note about the look you have in mind. They can help you work out the right style, length and finish before you arrange a visit." },
  { q: "How should I prepare my hair?", a: "Preparation can vary by style. Ask the studio what they need you to do before your appointment so you arrive with the right preparation." },
  { q: "How do I confirm a price or deposit?", a: "Pricing and any deposit requirements are confirmed directly with the studio once your preferred style and details are understood." },
  { q: "Where are appointments based?", a: "HeavenlyBraids serves clients in South London. The exact appointment location is confirmed directly before your visit." },
];

function enquiryHref(style: string) {
  const subject = encodeURIComponent(`HeavenlyBraids appointment enquiry — ${style}`);
  const body = encodeURIComponent(`Hello HeavenlyBraids,

I'm interested in booking ${style.toLowerCase()}.

Could you let me know the next available appointment and the details I should know before booking?

Thank you.`);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export default function HeavenlyBraids() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState("Knotless braids");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const selectedStyle = stylesList.find((item) => item.name === selected) ?? stylesList[0];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    items.forEach((item) => item.classList.add(styles.revealReady));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.revealed);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <div className={styles.topline}>
        <span>HEAVENLYBRAIDS</span>
        <span className={styles.toplineCentre}>BRAIDING · PROTECTIVE STYLING</span>
        <span>SOUTH LONDON</span>
      </div>

      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="HeavenlyBraids home" onClick={closeMenu}>
          <span className={styles.brandMark} aria-hidden="true">H<span>.</span></span>
          <span className={styles.brandName}>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span>
        </a>
        <button className={styles.menuToggle} type="button" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span>{menuOpen ? "Close" : "Menu"}</span><i aria-hidden="true">{menuOpen ? "−" : "+"}</i>
        </button>
        <nav id="site-navigation" className={menuOpen ? styles.navOpen : styles.nav} aria-label="Main navigation">
          <a href="#looks" onClick={closeMenu}>The looks</a>
          <a href="#services" onClick={closeMenu}>Find your style</a>
          <a href="#studio" onClick={closeMenu}>The experience</a>
          <a href="#faq" onClick={closeMenu}>Good to know</a>
        </nav>
        <a className={styles.headerCta} href={enquiryHref(selected)}>Enquire to book </a>
      </header>

      <div id="main-content">
        <section className={styles.hero} id="home" aria-labelledby="hero-title">
          <div className={styles.heroVisual} data-reveal>
            <img className={styles.heroImage} src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1900&q=90" alt="A considered beauty and hair styling scene" fetchPriority="high" />
            <div className={styles.heroImageNote}><span>THE ART OF THE FINISH</span><span>01 / 04</span></div>
            <div className={styles.heroSeal}><span>H</span><small>HEAVENLY<br />BRAIDS</small></div>
          </div>
          <div className={styles.heroCopy} data-reveal>
            <p className={styles.eyebrow}><span className={styles.eyebrowDash} /> A LITTLE TIME, WELL SPENT</p>
            <h1 id="hero-title">A style that<br />feels like <em>you.</em></h1>
            <p className={styles.heroText}>Braids with character, considered detail and a finish that lets your own style lead.</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#looks">Explore the looks </a>
              <a className={styles.quietLink} href={enquiryHref(selected)}>Make an enquiry </a>
            </div>
            <div className={styles.heroFootnote}><span>PERSONAL STYLE</span><span>THOUGHTFUL DETAIL</span><span>MADE TO FEEL YOURS</span></div>
          </div>
        </section>

        <section className={styles.manifesto} aria-label="Our point of view">
          <p className={styles.eyebrow}>THE HEAVENLYBRAIDS POINT OF VIEW</p>
          <p className={styles.manifestoLine} data-reveal>Good braids do more than complete a look. <em>They change how you carry it.</em></p>
          <span className={styles.manifestoSign}>A NOTE ON PERSONAL STYLE — HB / 01</span>
        </section>

        <section className={styles.looks} id="looks">
          <div className={styles.sectionIntro} data-reveal>
            <div><p className={styles.eyebrow}>A FEW WAYS TO WEAR IT</p><h2>Find your<br /><em>kind of beautiful.</em></h2></div>
            <p>Start with a look that catches your eye. The details can be shaped around the finish you want.</p>
          </div>
          <div className={styles.lookGrid}>
            {stylesList.map((item, index) => (
              <button type="button" key={item.name} className={selected === item.name ? styles.lookCardSelected : styles.lookCard} data-reveal style={{ transitionDelay: `${index * 65}ms` }} onClick={() => setSelected(item.name)} aria-pressed={selected === item.name}>
                <span className={styles.lookImageWrap}><img src={item.image} alt={item.alt} loading="lazy" /><span className={styles.lookNumber}>0{index + 1}</span><span className={styles.lookSelect}>{selected === item.name ? "Selected" : "Explore style"} </span></span>
                <span className={styles.lookInfo}><strong>{item.name}</strong><small>{item.note}</small></span>
              </button>
            ))}
          </div>
          <div className={styles.selectionBar}><span>YOUR CURRENT PICK</span><strong>{selected}</strong><a href={enquiryHref(selected)}>Enquire about this look </a></div>
        </section>

        <section className={styles.services} id="services">
          <div className={styles.servicesCopy} data-reveal>
            <p className={styles.eyebrow}>MAKE IT YOURS</p>
            <h2>The details<br />make the <em>difference.</em></h2>
            <p>Length, size, parting and finish all shape the final look. Tell the studio what you have in mind and work through the details together.</p>
            <a className={styles.textLink} href={enquiryHref(selected)}>Talk through your style </a>
          </div>
          <div className={styles.styleSelector} data-reveal>
            <div className={styles.selectorTop}><span>STYLE GUIDE</span><span>SELECT A LOOK</span></div>
            {stylesList.map((item, index) => (
              <button type="button" key={item.name} className={selected === item.name ? styles.styleActive : styles.styleRow} onClick={() => setSelected(item.name)} aria-pressed={selected === item.name}>
                <span className={styles.styleIndex}>0{index + 1}</span><span className={styles.styleName}>{item.name}</span><span className={styles.styleAction}>{selected === item.name ? "Your selection" : "Choose"} </span>
              </button>
            ))}
            <div className={styles.selectorDetail}><span>SELECTED LOOK</span><strong>{selectedStyle.name}</strong><p>{selectedStyle.note}</p></div>
          </div>
        </section>

        <section className={styles.studio} id="studio">
          <div className={styles.studioImage} data-reveal>
            <img src="https://images.unsplash.com/photo-1592647420148-bfcc177e2117?auto=format&fit=crop&w=1500&q=88" alt="Close-up hair styling detail" loading="lazy" />
            <span>CARE IN EVERY PART</span>
          </div>
          <div className={styles.studioCopy} data-reveal>
            <p className={styles.eyebrow}>THE EXPERIENCE</p>
            <h2>Come as you are.<br /><em>Leave feeling good.</em></h2>
            <p>We want the experience to feel personal from the first conversation to the final look. Clear details, considered styling and space to get the finish right.</p>
            <div className={styles.studioPrinciples}><div><span>01</span><strong>Listen first</strong><small>Your ideas set the direction.</small></div><div><span>02</span><strong>Mind the detail</strong><small>The finish matters as much as the style.</small></div><div><span>03</span><strong>Keep it personal</strong><small>A look that feels like your own.</small></div></div>
            <a className={styles.lightButton} href={enquiryHref(selected)}>Start a conversation </a>
          </div>
        </section>

        <section className={styles.booking} id="booking">
          <div className={styles.bookingIntro} data-reveal><p className={styles.eyebrow}>WHEN YOU’RE READY</p><h2>Let’s talk<br /><em>about your look.</em></h2><p>Tell us what you’re thinking and we’ll take it from there. Your style selection will be included in the enquiry.</p><div className={styles.bookingChoice}><span>YOUR SELECTED STYLE</span><strong>{selected}</strong></div></div>
          <div className={styles.bookingPanel} data-reveal>
            <div className={styles.bookingPanelHead}><span>THE FIRST STEP</span><span>01 — 03</span></div>
            <div className={styles.bookingStep}><span>01</span><div><strong>Choose your look</strong><p>Pick a style or send a reference photo.</p></div></div>
            <div className={styles.bookingStep}><span>02</span><div><strong>Share the details</strong><p>Let the studio know your preferred length and finish.</p></div></div>
            <div className={styles.bookingStep}><span>03</span><div><strong>Confirm your appointment</strong><p>Check availability, pricing and any deposit directly.</p></div></div>
            <a className={styles.primaryButton} href={enquiryHref(selected)}>Enquire about {selected} </a>
            <p className={styles.bookingNote}>This opens an email enquiry. Your appointment is only confirmed once the studio replies.</p>
          </div>
        </section>

        <section className={styles.faq} id="faq">
          <div className={styles.faqIntro} data-reveal><p className={styles.eyebrow}>BEFORE YOU GET IN TOUCH</p><h2>A few little<br /><em>details.</em></h2><p>Some helpful things to know before arranging your visit.</p></div>
          <div className={styles.faqList} data-reveal>{faqs.map((faq, index) => <div className={styles.faqItem} key={faq.q}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span className={styles.faqIndex}>0{index + 1}</span><span>{faq.q}</span><i aria-hidden="true">{openFaq === index ? "−" : "+"}</i></button>{openFaq === index && <p>{faq.a}</p>}</div>)}</div>
        </section>

        <section className={styles.lastWord} data-reveal>
          <p className={styles.eyebrow}>HEAVENLYBRAIDS · SOUTH LONDON</p>
          <h2>Your next look<br />starts with <em>a hello.</em></h2>
          <p>Have a style in mind? We’d love to hear about it.</p>
          <a href={enquiryHref(selected)} className={styles.lastWordButton}>Write to HeavenlyBraids </a>
        </section>
      </div>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#home" aria-label="HeavenlyBraids home"><span className={styles.brandMark}>H<span>.</span></span><span className={styles.brandName}>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span></a>
        <div className={styles.footerLinks}><a href="#looks">The looks</a><a href="#services">Find your style</a><a href="#faq">FAQs</a><a href={enquiryHref(selected)}>Enquiries</a></div>
        <span className={styles.footerArea}>SOUTH LONDON</span>
      </footer>
      <div className={styles.bottomLine}><span>© HEAVENLYBRAIDS</span><span>MADE PERSONAL, ALWAYS.</span></div>
    </main>
  );
}

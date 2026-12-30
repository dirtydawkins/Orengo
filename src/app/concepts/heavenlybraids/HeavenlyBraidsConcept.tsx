"use client";

import { useState } from "react";
import styles from "./heavenlybraids.module.css";

const services = [
  { name: "Knotless braids", detail: "Lightweight, seamless braids with a natural finish.", image: "one" },
  { name: "Boho braids", detail: "A softer look with texture and movement.", image: "two" },
  { name: "Fulani braids", detail: "Expressive patterns with beautiful detail.", image: "three" },
  { name: "Cornrows", detail: "Clean parts and classic protective styling.", image: "four" },
];

const faqs = [
  { q: "How do I choose the right style?", a: "Browse the styles and choose the look you have in mind. The studio can help confirm the best option for your hair length, texture and preferred finish." },
  { q: "How should I prepare for my appointment?", a: "Arrive with your hair clean and detangled unless the studio has advised otherwise. Any specific preparation instructions can be confirmed when arranging your appointment." },
  { q: "Is a deposit required?", a: "Deposit requirements and payment instructions should be confirmed with the studio when your appointment is arranged." },
  { q: "Where are appointments based?", a: "HeavenlyBraids serves clients in South London. Please confirm the appointment location directly with the studio before travelling." },
];

export default function HeavenlyBraidsConcept() {
  const [selected, setSelected] = useState("Knotless braids");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className={styles.page}>
      <div className={styles.topline}><span>HEAVENLYBRAIDS</span><span>BEAUTY IN EVERY DETAIL</span><span>SOUTH LONDON</span></div>
      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="HeavenlyBraids home">
          <span className={styles.brandMark}>H<span>.</span></span>
          <span className={styles.brandName}>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#styles">Styles</a><a href="#services">Services</a><a href="#about">Our approach</a><a href="#faq">FAQs</a>
        </nav>
        <a className={styles.headerCta} href="#booking">Book an appointment</a>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroImage}>
          <span className={styles.heroImageTag}>THE HEAVENLYBRAIDS EXPERIENCE</span>
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>BRAIDED WITH INTENTION</p>
          <h1>Your hair.<br /><em>Your moment.</em></h1>
          <p className={styles.heroText}>Beautiful protective styles, thoughtful detail and a look that feels entirely your own.</p>
          <div className={styles.heroActions}><a className={styles.primaryButton} href="#styles">Explore the styles</a><a className={styles.secondaryButton} href="#booking">Plan your visit</a></div>
          <div className={styles.heroMeta}><span>01 — PERSONAL STYLE</span><span>02 — CAREFUL DETAIL</span><span>03 — CONFIDENT FINISH</span></div>
        </div>
      </section>

      <section className={styles.intro} id="about">
        <p className={styles.eyebrow}>WELCOME TO HEAVENLYBRAIDS</p>
        <h2>More than a style.<br /><em>It’s how you feel.</em></h2>
        <p>From timeless classics to a fresh new look, every braid is an opportunity to express your style. Find inspiration, explore the services and make space for a little self-care.</p>
        <span className={styles.introRule}>A GOOD LOOK STARTS WITH THE DETAILS</span>
      </section>

      <section className={styles.stylesSection} id="styles">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>THE STYLE JOURNAL</p><h2>Find your <em>signature.</em></h2></div><p>Explore a selection of braided looks and find the one that feels right for you.</p></div>
        <div className={styles.gallery}>
          <article className={styles.galleryCard + " " + styles.galleryOne}><div className={styles.galleryPhoto} /><div className={styles.galleryCaption}><span>01 / EVERYDAY ELEGANCE</span><h3>Knotless braids</h3><p>Light, neat and effortlessly versatile.</p></div></article>
          <article className={styles.galleryCard + " " + styles.galleryTwo}><div className={styles.galleryPhoto} /><div className={styles.galleryCaption}><span>02 / SOFT TEXTURE</span><h3>Boho braids</h3><p>Movement, texture and a relaxed finish.</p></div></article>
          <article className={styles.galleryCard + " " + styles.galleryThree}><div className={styles.galleryPhoto} /><div className={styles.galleryCaption}><span>03 / ROOTED IN DETAIL</span><h3>Fulani braids</h3><p>Beautiful patterns with personality.</p></div></article>
          <article className={styles.galleryCard + " " + styles.galleryFour}><div className={styles.galleryPhoto} /><div className={styles.galleryCaption}><span>04 / TIMELESS CLASSIC</span><h3>Cornrows</h3><p>Clean lines and a confident finish.</p></div></article>
        </div>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.servicesIntro}><p className={styles.eyebrow}>MADE FOR YOUR MOMENT</p><h2>The right style<br /><em>starts here.</em></h2><p>Choose the look you love. We can confirm the length, finish and appointment details with you before your visit.</p><a className={styles.textLink} href="#booking">Find your appointment</a></div>
        <div className={styles.serviceList}>{services.map((service, index) => <button key={service.name} type="button" className={selected === service.name ? styles.serviceActive : styles.serviceItem} onClick={() => setSelected(service.name)}><span className={styles.serviceNumber}>0{index + 1}</span><span className={styles.serviceText}><strong>{service.name}</strong><small>{service.detail}</small></span><span className={styles.serviceMark}>{selected === service.name ? "Selected" : "View style"}</span></button>)}</div>
      </section>

      <section className={styles.aboutBand}>
        <div className={styles.aboutPhoto} role="img" aria-label="Braided hair styling detail" />
        <div className={styles.aboutCopy}><p className={styles.eyebrow}>THE HEAVENLYBRAIDS DIFFERENCE</p><h2>Time for you.<br /><em>Made personal.</em></h2><p>Your appointment should feel as good as the finished look. We believe in thoughtful styling, clear communication and taking the time to get the details right.</p><a href="#booking" className={styles.lightButton}>Make an enquiry</a></div>
      </section>

      <section className={styles.booking} id="booking">
        <div className={styles.bookingCopy}><p className={styles.eyebrow}>YOUR NEXT LOOK STARTS HERE</p><h2>Let’s find<br /><em>your style.</em></h2><p>Tell the studio what you have in mind and confirm the best appointment option for you.</p><div className={styles.bookingSelected}><span>YOUR STYLE</span><strong>{selected}</strong></div></div>
        <div className={styles.bookingSteps}><div className={styles.bookingStep}><span>01</span><div><strong>Choose your look</strong><p>Explore the styles and select the one you love.</p></div></div><div className={styles.bookingStep}><span>02</span><div><strong>Confirm the details</strong><p>Discuss length, finish, timing and any preparation.</p></div></div><div className={styles.bookingStep}><span>03</span><div><strong>Arrange your appointment</strong><p>The studio will confirm availability and any deposit requirements.</p></div></div><a className={styles.primaryButton} href="#contact">Continue with {selected}</a><p className={styles.bookingNote}>Appointment availability and deposit details are confirmed directly with the studio.</p></div>
      </section>

      <section className={styles.faq} id="faq"><div className={styles.faqHeading}><p className={styles.eyebrow}>GOOD TO KNOW</p><h2>A few things<br /><em>you may wonder.</em></h2></div><div className={styles.faqList}>{faqs.map((faq, i) => <div className={styles.faqItem} key={faq.q}><button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{faq.q}</span><i>{openFaq === i ? "−" : "+"}</i></button>{openFaq === i && <p>{faq.a}</p>}</div>)}</div></section>

      <section className={styles.contact} id="contact"><p className={styles.eyebrow}>HEAVENLYBRAIDS · SOUTH LONDON</p><h2>Ready for a look<br /><em>that feels like you?</em></h2><p>Choose your style and get in touch with the studio to arrange your appointment.</p><a href="#booking" className={styles.contactButton}>Explore booking details</a></section>
      <footer className={styles.footer}><a className={styles.brand} href="#home"><span className={styles.brandMark}>H<span>.</span></span><span className={styles.brandName}>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span></a><div className={styles.footerLinks}><a href="#styles">Styles</a><a href="#services">Services</a><a href="#faq">FAQs</a><a href="#booking">Appointments</a></div><span className={styles.footerArea}>SOUTH LONDON</span></footer>
      <div className={styles.bottomLine}>HEAVENLYBRAIDS <span>BEAUTY IN EVERY DETAIL</span></div>
    </main>
  );
}

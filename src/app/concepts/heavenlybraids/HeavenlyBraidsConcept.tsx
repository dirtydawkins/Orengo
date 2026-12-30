"use client";

import { useMemo, useState } from "react";
import styles from "./heavenlybraids.module.css";

const services = [
  { name: "Knotless braids", note: "A lightweight, versatile protective style", tag: "MOST REQUESTED" },
  { name: "Boho braids", note: "Soft texture with a little extra movement", tag: "SIGNATURE LOOK" },
  { name: "Fulani braids", note: "A detailed look with expressive patterns", tag: "TIMELESS" },
  { name: "Cornrows", note: "Clean lines, classic finish, made to suit you", tag: "CLASSIC" },
];
const dates = ["Fri 01 Jan", "Sat 02 Jan", "Mon 04 Jan", "Tue 05 Jan"];
const times = ["10:00", "12:30", "14:00", "16:00"];

export default function HeavenlyBraidsConcept() {
  const [service, setService] = useState(services[0].name);
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState(times[0]);
  const [notice, setNotice] = useState("");
  const selected = useMemo(() => services.find((item) => item.name === service)!, [service]);

  function showPreview() {
    setNotice(`Preview only: ${service} · ${date} at ${time}. The live version would collect the £10 deposit and send an automatic confirmation. No payment or booking has been made.`);
  }

  return (
    <main className={`${styles.page} heavenly-braids-concept`}>
      <div className={styles.previewBar}>
        <span><i /> CONCEPT PREVIEW</span>
        <span>DESIGNED BY LAMECK ORENGO</span>
      </div>
      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="HeavenlyBraids home">
          <span className={styles.brandMark}>H<span>.</span></span>
          <span>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#styles">STYLES</a>
          <a href="#experience">THE EXPERIENCE</a>
          <a href="#booking">BOOKING</a>
        </nav>
        <a className={styles.headerCta} href="#booking">BOOK AN APPOINTMENT <span>↗</span></a>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroImage} role="img" aria-label="Editorial portrait celebrating braided hairstyles">
          <div className={styles.heroImageOverlay} />
          <span className={styles.imageLabel}>PROTECTIVE STYLING · SOUTH LONDON</span>
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>THE ART OF THE FINISH</p>
          <h1>Good hair.<br /><em>Good energy.</em></h1>
          <p className={styles.heroText}>Thoughtful braiding, beautiful detail, and a style that feels like you. Your next look starts here.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#booking">FIND YOUR APPOINTMENT <span>↗</span></a>
            <a className={styles.textButton} href="#styles">EXPLORE THE STYLES ↓</a>
          </div>
          <div className={styles.heroFoot}><span>01 / PERSONAL STYLE</span><span>02 / CAREFUL DETAIL</span><span>03 / CONFIDENT FINISH</span></div>
        </div>
      </section>

      <section className={styles.intro} id="experience">
        <p className={styles.eyebrow}>A LITTLE ABOUT THE EXPERIENCE</p>
        <h2>Not just a hairstyle.<br /><em>A whole feeling.</em></h2>
        <p>From the first conversation to the final touch, the experience should feel considered, personal, and easy. Choose a look, tell us what you have in mind, and let’s plan your appointment.</p>
      </section>

      <section className={styles.stylesSection} id="styles">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>THE STYLE EDIT / 01</p><h2>Find your <em>look.</em></h2></div>
          <p>A starting point for your next style. Final details and suitability can be confirmed during your consultation.</p>
        </div>
        <div className={styles.gallery}>
          <article className={styles.galleryCard + " " + styles.galleryOne}>
            <div className={styles.galleryPhoto} />
            <div><span>01 / PROTECTIVE</span><h3>Knotless braids</h3><p>Light, neat and effortlessly versatile.</p></div>
          </article>
          <article className={styles.galleryCard + " " + styles.galleryTwo}>
            <div className={styles.galleryPhoto} />
            <div><span>02 / TEXTURE</span><h3>Boho braids</h3><p>Soft detail with a relaxed finish.</p></div>
          </article>
          <article className={styles.galleryCard + " " + styles.galleryThree}>
            <div className={styles.galleryPhoto} />
            <div><span>03 / DETAIL</span><h3>Fulani braids</h3><p>Pattern, personality and precision.</p></div>
          </article>
        </div>
      </section>

      <section className={styles.bookingSection} id="booking">
        <div className={styles.bookingIntro}>
          <p className={styles.eyebrow}>YOUR NEXT APPOINTMENT / 02</p>
          <h2>Let’s get<br /><em>you booked.</em></h2>
          <p>Choose a service and a preferred time. This preview shows how a simple booking journey could work before connecting the live calendar.</p>
          <div className={styles.depositNote}><span className={styles.depositIcon}>£</span><div><strong>£10 booking deposit</strong><small>Proposed deposit flow · payment is not active in this concept</small></div></div>
        </div>
        <div className={styles.bookingPanel}>
          <div className={styles.step}><span>01</span><div><strong>Choose your style</strong><small>What are we creating?</small></div></div>
          <div className={styles.serviceChoices}>
            {services.map((item) => <button key={item.name} type="button" className={service === item.name ? styles.selectedService : ""} onClick={() => { setService(item.name); setNotice(""); }}>
              <span><strong>{item.name}</strong><small>{item.note}</small></span><i>{service === item.name ? "✓" : "+"}</i>
            </button>)}
          </div>
          <div className={styles.step}><span>02</span><div><strong>Choose a preferred date</strong><small>Sample dates for this demonstration</small></div></div>
          <div className={styles.choiceGrid}>{dates.map((item) => <button key={item} type="button" onClick={() => { setDate(item); setNotice(""); }} className={date === item ? styles.activeChoice : ""}>{item}</button>)}</div>
          <div className={styles.step}><span>03</span><div><strong>Choose a time</strong><small>Sample times · live availability not connected</small></div></div>
          <div className={styles.choiceGrid}>{times.map((item) => <button key={item} type="button" onClick={() => { setTime(item); setNotice(""); }} className={time === item ? styles.activeChoice : ""}>{item}</button>)}</div>
          <div className={styles.summary}>
            <div><small>YOUR SELECTION</small><strong>{selected.name}</strong><span>{date} · {time}</span></div>
            <span className={styles.summaryPrice}>£10<small>DEPOSIT</small></span>
          </div>
          <button type="button" className={styles.confirmButton} onClick={showPreview}>CONTINUE TO DEPOSIT PREVIEW <span>↗</span></button>
          {notice && <p className={styles.notice} role="status">{notice}</p>}
          <p className={styles.finePrint}>Concept interaction only. No appointment is reserved and no payment is collected.</p>
        </div>
      </section>

      <section className={styles.automation}>
        <div><p className={styles.eyebrow}>THE DETAILS, HANDLED / 03</p><h2>Less admin.<br /><em>More time for the craft.</em></h2><p>A proposed booking flow that keeps clients informed and helps protect valuable appointment time.</p></div>
        <div className={styles.automationList}>
          <article><span>01</span><div><strong>Deposit verification</strong><p>Payment confirmation is matched to the booking automatically.</p></div><b>PROPOSED</b></article>
          <article><span>02</span><div><strong>Booking confirmation</strong><p>A clear confirmation is sent once the deposit is verified.</p></div><b>PROPOSED</b></article>
          <article><span>03</span><div><strong>Appointment reminders</strong><p>Clients receive timely reminders and the details they need.</p></div><b>PROPOSED</b></article>
        </div>
      </section>

      <section className={styles.finalCta}>
        <p className={styles.eyebrow}>A CONCEPT BY LAMECK ORENGO</p>
        <h2>Ready for a website<br />that works as <em>beautifully as you do?</em></h2>
        <p>This is a first visual direction. We can tailor the design, service details, booking rules and payment flow around HeavenlyBraids.</p>
        <a href="mailto:elorengo26@gmail.com?subject=HeavenlyBraids%20website%20concept&body=Hi%20Lameck%2C%0A%0AI%27d%20like%20to%20discuss%20the%20HeavenlyBraids%20website%20concept." className={styles.primaryButton}>DISCUSS THIS CONCEPT <span>↗</span></a>
      </section>
      <footer className={styles.footer}><a href="#home" className={styles.brand}><span className={styles.brandMark}>H<span>.</span></span><span>HEAVENLY<span>BRAIDS</span><small>YOUR HAIR, YOUR CROWN.</small></span></a><span>CONCEPT PRESENTATION · BUILT BY LAMECK ORENGO</span><a href="https://lamecorengo.vercel.app" target="_blank" rel="noreferrer">DEVELOPER PORTFOLIO ↗</a></footer>
      <div className={styles.disclaimer}>DESIGN CONCEPT ONLY · IMAGERY AND SAMPLE CONTENT ARE PLACEHOLDERS FOR DISCUSSION · NO LIVE BOOKINGS OR PAYMENTS</div>
    </main>
  );
}

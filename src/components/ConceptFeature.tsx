import Link from "next/link";
import styles from "./ConceptFeature.module.css";

export function ConceptFeature() {
  return (
    <section className={styles.feature} aria-labelledby="concept-feature-title">
      <div className={styles.visual} aria-hidden="true">
        <span>HB.</span>
        <i>HEAVENLYBRAIDS</i>
        <b>GOOD HAIR.<br />GOOD ENERGY.</b>
        <small>WEBSITE + BOOKING EXPERIENCE</small>
      </div>
      <div className={styles.copy}>
        <p className="mono">FEATURED CONCEPT / 01</p>
        <h2 id="concept-feature-title">A better booking<br /><em>experience.</em></h2>
        <p>A bespoke website concept for a South London braiding studio, pairing a considered brand experience with a clearer appointment and deposit journey.</p>
        <div className={styles.tags}><span>BUSINESS WEBSITE</span><span>BOOKING UX</span><span>PAYMENT FLOW</span></div>
        <Link href="/concepts/heavenlybraids/" className={styles.link}>EXPLORE THE CONCEPT <span>↗</span></Link>
        <small className={styles.note}>Independent concept presentation · not a live client website.</small>
      </div>
    </section>
  );
}

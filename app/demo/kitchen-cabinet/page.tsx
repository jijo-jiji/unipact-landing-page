import type { Metadata } from "next";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/site/JsonLd";
import { providerRef } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import ui from "@/components/site/ui.module.css";
import styles from "./demo.module.css";

// The page our kitchen-cabinet outreach emails link to (it replaced a link straight to the .mp4, which Gmail
// put behind a "Redirect Notice"). The claims follow the vault's offer.md: an app the company's own salespeople
// use, a free trial for their team, no monthly price on the page.
const PATH = "/demo/kitchen-cabinet";
const TITLE = "Static Trace: the kitchen visualizer app (demo) | UniPact";
const DESCRIPTION =
  "Static Trace is an app for kitchen cabinet salespeople: photograph the client's kitchen and, about a minute later, show it with new cabinets in the colour and style they pick. Measure, design in 3D and send the quote on WhatsApp.";
const VIDEO = "/videos/kitchen-cabinet-visualizer.mp4";
const POSTER = "/videos/kitchen-cabinet-visualizer.webp";

// The founder's business line, the same number as in every UniPact email signature.
const WHATSAPP = `https://wa.me/60133474009?text=${encodeURIComponent(
  "Hi UniPact, I watched the Static Trace demo. I'd like a free trial for our team.",
)}`;
const EMAIL = "mailto:azizi.sahari@unipact.com.my?subject=Static%20Trace%20trial";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "video.other",
    url: `${SITE_URL}${PATH}`,
    images: [{ url: POSTER, width: 720, height: 1280 }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Static Trace: kitchen visualizer app demo",
  description: DESCRIPTION,
  thumbnailUrl: `${SITE_URL}${POSTER}`,
  contentUrl: `${SITE_URL}${VIDEO}`,
  uploadDate: "2026-12-04T09:00:00+08:00",
  duration: "PT1M23S",
  publisher: providerRef,
};

const STEPS = [
  "Your salesperson takes a photo of the client's old kitchen.",
  "About a minute later the client sees the same kitchen with new cabinets, in the colour and style they pick.",
  "From the same app, measure the wall, design the cabinets in 3D and send the quote on WhatsApp.",
];

export default function KitchenCabinetDemoPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteNav />
      <main id="main" className={styles.page}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.videoWrap}>
            <video
              className={styles.video}
              src={VIDEO}
              poster={POSTER}
              controls
              playsInline
              preload="metadata"
              width={720}
              height={1280}
            >
              <a href={VIDEO}>Watch the demo video</a>
            </video>
          </div>

          <div className={styles.copy}>
            <p className={`${ui.badge} ${ui.badgeInfo}`}>Static Trace · 83-second demo</p>
            <h1 className={styles.title}>Show your client their new kitchen before they leave the showroom</h1>
            <p className={styles.lead}>
              Static Trace is an app your own salespeople use on their phone. No designer, no waiting
              days for drawings.
            </p>
            <ol className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className={styles.offer}>
              Try it free with your sales team. We can show it in 15 minutes at your showroom or on a call.
            </p>
            <div className={styles.actions}>
              <a href={WHATSAPP} className={`${ui.btn} ${ui.btnCyan} ${ui.btnLg}`} target="_blank" rel="noopener noreferrer">
                WhatsApp us for a free trial
              </a>
              <a href={EMAIL} className={`${ui.btn} ${ui.btnSecondary} ${ui.btnLg}`}>
                Email us
              </a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

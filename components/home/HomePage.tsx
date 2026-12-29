import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, CircleCheck, Globe, Store, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import DemoVideo, { type Demo } from "./DemoVideo";
import ProtectionsRow from "./ProtectionsRow";
import VideoStill from "./VideoStill";
import SplitWords from "@/components/motion/SplitWords";
import { LINKS } from "@/lib/site";
import type { CaseStudy } from "@/lib/sanity/queries";
import ui from "@/components/site/ui.module.css";
import styles from "./home.module.css";
import { HOME_FAQS as FAQS } from "@/lib/faqs";

type Point = { title: string; text: string };

// Each service under a picture of real work: the CRM a team delivered, and frames
// from the team's own on-site shoot.
const SERVICES: { stage: "software" | "video"; name: string; text: string; points: string[] }[] = [
  {
    stage: "software",
    name: "Software development",
    text: "Websites and landing pages, CRM, ERP and HR systems, and internal automation tools.",
    points: [
      "Tech stack and skills agreed for each project",
      "Code repository, staging link and handover documents",
      "Hosting and a domain for 12 months from go-live",
      "30 days of free bug fixes after you accept the work",
    ],
  },
  {
    stage: "video",
    name: "Digital marketing and video",
    text: "Short videos for TikTok, Instagram Reels and YouTube Shorts, plus copywriting and campaign content.",
    points: [
      "Campaign objective and platforms set up front",
      "Raw footage and brand assets shared in your files vault",
      "Edited videos and a performance summary",
      "One-off campaigns or a monthly retainer",
    ],
  },
];

const AUDIENCES: {
  icon: LucideIcon;
  tone: string;
  name: string;
  text: string;
  points: string[];
  href: string;
  cta: string;
}[] = [
  {
    icon: Store,
    tone: ui.iconTileCyan,
    name: "Malaysian SMEs and brands",
    text: "Short videos and social content for cafés, clinics and online shops, filmed on site.",
    points: [
      "Monthly video packages, from 8 videos a month",
      "On-site shoots, edited within 48–72 hours",
      "450k organic TikTok views in 3 weeks for one F&B client",
    ],
    href: "/sme",
    cta: "See the SME page",
  },
  {
    icon: Globe,
    tone: ui.iconTileNavy,
    name: "Companies outside Malaysia",
    text: "Software and video for overseas teams, run in English and paid by milestone.",
    points: [
      "Fixed-scope milestones, each held in escrow",
      "MVPs in 7–14 days, with daily async progress",
      "You own the code and the IP",
    ],
    href: "/clients",
    cta: "See the global clients page",
  },
];

const STEPS: Point[] = [
  { title: "Post your brief", text: "Describe the work, the deadline and your budget. Posting is free." },
  { title: "Review your team", text: "Within 48 hours we propose verified students, with their portfolios." },
  { title: "Approve and fund", text: "Nothing starts until you approve. Each milestone is paid into escrow first." },
  { title: "Accept the work", text: "Ask for revisions if you need them. Payment is released when you accept." },
];

const ESCROW: Point[] = [
  { title: "You fund a milestone", text: "Before work on it begins." },
  { title: "It waits in escrow", text: "In a bank account used only for client funds." },
  { title: "You accept the work", text: "Only then is the payment released to your team." },
];

const PROTECTIONS: Point[] = [
  { title: "Two rounds of revisions", text: "Every deliverable includes 2 rounds of minor changes." },
  {
    title: "A refund if we cannot deliver",
    text: "If a milestone still misses the brief after revisions, its payment is refunded in full.",
  },
  {
    title: "A replacement if someone drops out",
    text: "At no extra cost, and we tell you within 2 working days.",
  },
  { title: "The work is yours", text: "All rights pass to you once a milestone is paid." },
  { title: "30 days of bug fixes", text: "Free fixes for software that does not match the brief." },
  { title: "Nothing shown without your say", text: "Your project only appears in a portfolio with your written approval." },
];

// The client's real figures. The third is read off the CRM's own Performance screen (the
// screenshot on /clients); the demo video below the figures runs on sample data, so its
// totals are different. (That screen shows 157 agents and 19 managers, not the "200 agents"
// quoted elsewhere, so that number stays off this page until it is confirmed.)
const PROOF_STATS = [
  { value: "7", label: "Days, brief to live dashboard" },
  { value: "15 hrs", label: "Saved per week, per agent" },
  { value: "61,850", label: "Leads handled in it so far" },
  { value: "RM 3,000", label: "Saved per year on CRM licences" },
];

// The manager's side is on a laptop and the agent's on a phone.
const CRM_DEMO: Demo = {
  title: "CRM demo",
  seconds: 40,
  label:
    "Animated demo of the CRM. A manager adds a messy spreadsheet on a laptop, and the CRM finds 1,284 valid phone numbers. The manager shares 50 with one agent. On a phone, the agent calls with one tap, writes a note and sends a WhatsApp follow-up. The manager’s totals update as the agent works.",
  alt: "The CRM on a manager’s laptop and an agent’s phone, with each call and message the agent saves flying to the manager’s totals.",
  video: { src: "/videos/crm-demo.mp4", still: "/videos/crm-demo.webp", width: 1440, height: 810 },
  phone: { src: "/videos/crm-demo-tall.mp4", still: "/videos/crm-demo-tall.webp", width: 720, height: 1280 },
};

type Delivered = {
  title: string;
  client: string;
  text: string;
  /** What in the video is not the client's own. */
  note: string;
  demo: Demo;
  /** For a wide video: a row of its own, with the story beside it. */
  wide?: boolean;
};

// The bank is not named on this site, so the RSVP demo runs on a made-up event. The invite's
// real couple, family, venue and date are all replaced. The tuition centre is not named: its
// demo runs on a made-up centre, "Pusat Tuisyen Contoh".
const DELIVERED: Delivered[] = [
  {
    title: "Event RSVP and check-in system",
    client: "A major Malaysian bank, for a corporate forum in Kuala Lumpur",
    text: "Guests registered online and got a personal QR pass. On the day, staff checked them in at a kiosk that showed each guest’s table, and a feedback form afterwards fed a two-page report for the organisers.",
    note: "The real system, shown with a sample event and made-up guests.",
    demo: {
      title: "RSVP and check-in demo",
      seconds: 39,
      label:
        "Animated demo of the event system. A guest fills in the RSVP form on a phone and gets a pass with a QR code. At the door, a kiosk scans the code and shows the guest’s table, and the phone confirms the check-in. A laptop counts each guest as they arrive. Afterwards a guest rates the event, and the answers become a two-page report.",
      alt: "The event system on every screen: the kiosk welcoming a guest to Table 5, the staff guest list on a laptop, the QR pass on a phone and the printed two-page report.",
      video: { src: "/videos/rsvp-demo.mp4", still: "/videos/rsvp-demo.webp", width: 864, height: 1080 },
    },
  },
  {
    title: "Animated wedding e-invite",
    client: "A Malaysian couple",
    text: "Guests open an envelope on their phone to music, then scroll through the programme, a countdown, the venue on Google Maps and Waze, and an RSVP form that fills a Google Sheet. Shared as one WhatsApp link.",
    note: "The real invite, with the names and details changed. The chat, map and guest list are drawn for the video.",
    demo: {
      title: "Wedding e-invite demo",
      seconds: 35,
      label:
        "Animated demo of the wedding e-invite. One link lights up a wall of phones. A guest taps it in a chat, opens a sealed envelope among roses, and scrolls through a countdown, the programme and a map. The guest replies on the same page, and the answer lands in the couple’s guest list with the others.",
      alt: "The couple’s guest list on a laptop, with 31 guests coming, and the invite framed in roses on a phone beside it.",
      video: { src: "/videos/wedding-demo.mp4", still: "/videos/wedding-demo.webp", width: 864, height: 1080 },
    },
  },
  {
    title: "Tuition centre operations",
    client: "A Malaysian tuition centre",
    text: "Moved the centre’s scheduling, records and admin off pen and paper. Sign-ups, classes, attendance, fees and receipts all sit in one system.",
    note: "The real system, shown with a sample centre and made-up names and figures.",
    wide: true,
    demo: {
      title: "Tuition centre demo",
      seconds: 44,
      label:
        "Animated demo of the tuition centre system. A pile of paper forms becomes one app. A parent signs her daughter up on a phone, and staff pick a class and approve her. The student checks in to class with a code, and staff see it on the attendance list. Staff record the payment, and the receipt goes to her mother on WhatsApp.",
      alt: "The tuition centre system on a laptop, showing a fee receipt, and the same receipt as a WhatsApp message on a parent’s phone.",
      video: { src: "/videos/tuition-demo.mp4", still: "/videos/tuition-demo.webp", width: 1440, height: 810 },
      phone: { src: "/videos/tuition-demo-tall.mp4", still: "/videos/tuition-demo-tall.webp", width: 720, height: 1280 },
    },
  },
];

// UniPact's own app. The video is the opening animation from its site, statictrace.unipact.my.
const STATIC_TRACE_DEMO: Demo = {
  title: "Static Trace demo",
  seconds: 9,
  silent: true,
  label:
    "Animated demo of Static Trace. The back wall of an old wooden kitchen is traced and measured at 3,260 mm. The picture then changes to the same kitchen with navy doors, a marble-look top and brass handles.",
  alt: "One kitchen, half changed: new navy cabinets on the left, the old wooden ones on the right.",
  video: { src: "/videos/static-trace-demo.mp4", still: "/videos/static-trace-demo.webp", width: 1280, height: 800 },
};

type InProgress = Point & {
  status: string;
  demo?: Demo;
  link?: { href: string; label: string };
  image?: { src: string; alt: string };
  video?: { src: string; seconds: number };
};

// Pictures and videos are 16:10. The product video item uses a frame from the shoot.
const PIPELINE: InProgress[] = [
  {
    title: "Static Trace",
    status: "Pilot",
    text: "A sales app for kitchen cabinet makers: measure the walls, design the cabinets in 3D, show the client an AI picture of their own kitchen and send the quote on WhatsApp, all in one visit.",
    link: { href: "https://statictrace.unipact.my/", label: "Visit the Static Trace site" },
    demo: STATIC_TRACE_DEMO,
  },
  {
    title: "Product videos for a software firm",
    status: "In development",
    // A 12-second muted clip from the interview, played in place when pressed.
    video: { src: "/work/product-video.mp4", seconds: 12 },
    text: "A run of short social videos explaining a Malaysian software company’s business systems.",
    image: {
      src: "/work/product-video.webp",
      alt: "A frame from one of the videos: a man in a green polo shirt and glasses being interviewed in an office.",
    },
  },
];

const STUDENT_POINTS = [
  "Get matched to paid projects that fit your skills",
  "Bring classmates onto your team with an agreed payout share",
  "Paid by bank transfer within 7 working days of each accepted milestone",
  "Every finished project is added to your verified record",
];

export default function HomePage({ caseStudies = [] }: { caseStudies?: CaseStudy[] }) {
  // A case study published in the CMS replaces the built-in one, and its own
  // numbers replace the CRM's, so the CRM screenshots are only shown without it.
  const study = caseStudies[0];
  const proofTitle = study?.title || "A working sales CRM. Built and verified in 7 days.";
  const proofText =
    study?.summary ||
    "A financial consulting agency needed a sales CRM built from scratch. A UniPact team agreed the scope up front, delivered it, and had it verified against the original brief.";
  const proofStats = study?.metrics?.length ? study.metrics.slice(0, 4) : PROOF_STATS;

  return (
    <main id="main">
      {/* Hero: the offer, with the delivered work straight underneath */}
      <section className={styles.hero} data-tilt-zone>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle}>
              <SplitWords
                segments={[
                  { text: "Get your project built by a " },
                  { text: "vetted student team", className: styles.accent },
                ]}
              />
            </h1>
            <p className={`${styles.heroText} ${styles.intro}`} style={{ animationDelay: "0.55s" }}>
              Websites, business systems and social media content, built by verified university students and managed
              by UniPact. Your team is proposed within 48 hours, and you pay milestone by milestone as you accept the
              work.
            </p>
            <div className={`${styles.heroActions} ${styles.intro}`} style={{ animationDelay: "0.65s" }}>
              <a href={LINKS.postProject} className={`${ui.btn} ${ui.btnNavy} ${ui.btnLg}`} data-magnetic>
                Post a project
              </a>
              <Link href="/#contact" className={`${ui.btn} ${ui.btnSecondary} ${ui.btnLg}`}>
                Talk to us
              </Link>
            </div>
            <ul className={`${styles.heroTrust} ${styles.intro}`} style={{ animationDelay: "0.75s" }}>
              {["Free to post", "Team proposed in 48 hours", "Pay only for work you accept"].map((t) => (
                <li key={t}>
                  <CircleCheck size={16} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <p className={`${styles.heroStudent} ${styles.intro}`} style={{ animationDelay: "0.85s" }}>
              Student looking for paid work?{" "}
              <Link href="/#students" className={ui.textLink}>
                See how to join
              </Link>
            </p>
          </div>

          {/* Two phone screens, one for each service: the camera rig from the team's own
              on-site shoot behind, and the CRM a team delivered in front (an agent's email is
              masked). Decorative. Shown from 1200px wide only (see home.module.css). */}
          <div className={`${styles.heroWork} ${styles.introWork}`} aria-hidden="true">
            <Image
              src="/photos/shoot-rig.webp"
              alt=""
              width={540}
              height={967}
              sizes="240px"
              loading="lazy"
              data-parallax="16"
              data-tilt="1"
              className={`${styles.heroPhone} ${styles.heroPhoneBack}`}
            />
            <Image
              src="/work/crm-performance-phone.webp"
              alt=""
              width={517}
              height={742}
              sizes="240px"
              loading="lazy"
              data-parallax="40"
              data-tilt="1.7"
              className={`${styles.heroPhone} ${styles.heroPhoneFront}`}
            />
          </div>
        </div>
      </section>

      {/* Proof, straight after the hero, on a full-width navy band */}
      <section id="proof" className={`${ui.section} ${styles.navyBand}`}>
        <div className="container">
          <div className={styles.proofHead} data-reading>
            <h2>{proofTitle}</h2>
            <p>{proofText}</p>
          </div>

          <dl className={styles.stats}>
            {proofStats.map(({ value, label }) => (
              <div key={label}>
                <dt data-countup>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>

          {study ? null : (
            <figure className={styles.proofFigure} data-unmask>
              <DemoVideo {...CRM_DEMO} />
              <figcaption>The real app, running on sample names and numbers.</figcaption>
            </figure>
          )}

          <div className={styles.pipeline}>
            <h3>More delivered work</h3>
            <ul className={styles.delivered}>
              {DELIVERED.map(({ title, client, text, note, demo, wide }) => (
                <li key={title} className={wide ? styles.deliveredWide : undefined}>
                  <div data-unmask>
                    <DemoVideo {...demo} />
                  </div>
                  <div>
                    <span className={styles.deliveredTag}>Delivered</span>
                    <p className={styles.pipelineTitle}>{title}</p>
                    <p className={styles.deliveredClient}>{client}</p>
                    <p className={styles.pipelineText}>{text}</p>
                    <p className={styles.deliveredNote}>{note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.pipeline}>
            <h3>Also in progress</h3>
            <ul>
              {PIPELINE.map(({ title, status, text, link, demo, image, video }) => (
                <li key={title} className={image ? styles.pipelineWithShot : undefined}>
                  {demo ? (
                    <div className={styles.pipelineDemo} data-unmask>
                      <DemoVideo {...demo} />
                    </div>
                  ) : image && video ? (
                    <VideoStill
                      poster={image.src}
                      src={video.src}
                      alt={image.alt}
                      seconds={video.seconds}
                      sizes="(min-width: 768px) 540px, 128px"
                    />
                  ) : image ? (
                    <div className={styles.pipelineMedia}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={1040}
                        height={650}
                        sizes="(min-width: 768px) 540px, 128px"
                        className={styles.pipelineShot}
                      />
                    </div>
                  ) : null}
                  <span className={styles.pipelineTag}>{status}</span>
                  <p className={styles.pipelineTitle}>{title}</p>
                  <p className={styles.pipelineText}>{text}</p>
                  {link ? (
                    <a href={link.href} className={styles.pipelineLink}>
                      {link.label}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={`${ui.section} ${ui.sectionWhite}`}>
        <div className="container">
          <div className={ui.head}>
            <h2 className={ui.title}>What we build</h2>
            <p className={ui.lead}>
              Two specialisations, each with a set structure, so you know what you will receive before work starts.
            </p>
          </div>
          <div className={styles.showcase}>
            {SERVICES.map(({ stage, name, text, points }) => (
              <article key={name} className={styles.showcaseCard}>
                <div
                  className={`${styles.showcaseStage} ${stage === "video" ? styles.showcaseStageCyan : styles.showcaseStageNavy}`}
                  data-unmask
                >
                  {stage === "video" ? (
                    <>
                      <Image
                        src="/photos/shoot-tripod.webp"
                        alt="UniPact student videographer setting up a camera on a tripod on location"
                        width={540}
                        height={967}
                        sizes="170px"
                        data-parallax="14"
                        className={`${styles.showcasePhone} ${styles.showcasePhoneBack}`}
                      />
                      <Image
                        src="/photos/shoot-rig.webp"
                        alt="Camera rig with a monitor framing an interview during a UniPact on-site video shoot"
                        width={540}
                        height={967}
                        sizes="170px"
                        data-parallax="30"
                        className={`${styles.showcasePhone} ${styles.showcasePhoneFront}`}
                      />
                    </>
                  ) : (
                    <>
                      <Image
                        src="/work/crm-leads-window.webp"
                        alt="Sales CRM built by a UniPact student team, showing an agent's assigned leads and call statuses"
                        width={1000}
                        height={700}
                        sizes="(min-width: 768px) 480px, 100vw"
                        className={styles.showcaseWindow}
                      />
                      <Image
                        src="/work/crm-performance-phone.webp"
                        alt="The same CRM's manager performance view on a phone"
                        width={517}
                        height={742}
                        sizes="150px"
                        data-parallax="26"
                        className={`${styles.showcasePhone} ${styles.showcasePhoneCrm}`}
                      />
                    </>
                  )}
                </div>
                <div className={styles.showcaseBody}>
                  <h3>{name}</h3>
                  <p className={styles.serviceText}>{text}</p>
                  <ul className={styles.pointList}>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={ui.section}>
        <div className="container">
          <div className={ui.head}>
            <h2 className={ui.title}>From brief to finished work in four steps</h2>
          </div>
          <ol className={styles.steps} data-steps>
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.afterSteps}>
            <a href={LINKS.postProject} className={`${ui.btn} ${ui.btnNavy} ${ui.btnLg}`}>
              Post a project <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link href="/#contact" className={ui.textLink}>
              or talk to us first
            </Link>
          </div>
        </div>
      </section>

      {/* The people behind it, with a link to the full team page */}
      <section id="team" className={`${ui.section} ${ui.sectionWhite}`}>
        <div className={`container ${styles.team}`}>
          <div>
            <h2 className={ui.title}>Run by people you can talk to</h2>
            <p className={ui.lead}>
              UniPact is a small team of university students. We scope your brief, pick your student team and stay
              your contact until the work is accepted.
            </p>
            <Link href="/team" className={`${ui.btn} ${ui.btnSecondary} ${styles.teamLink}`}>
              Meet the team <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <figure className={styles.teamFigure}>
            <Image
              src="/photos/team-pitching.webp"
              alt="Akif, Luqman and Naqib presenting UniPact to a panel in a meeting room."
              width={1280}
              height={721}
              sizes="(min-width: 1024px) 640px, 100vw"
              data-unmask
              className={styles.teamPhoto}
            />
          </figure>
        </div>
      </section>

      {/* Pricing and protections */}
      <section id="pricing" className={ui.section}>
        <div className="container">
          <div className={ui.head}>
            <h2 className={ui.title}>Your money is held until you accept the work</h2>
            <p className={ui.lead}>
              Every project is priced on its own and agreed in writing before work starts. Posting is free, and
              UniPact&rsquo;s 10% fee comes out of the price, never on top.
            </p>
          </div>

          <ol className={styles.escrow} data-sequence>
            {ESCROW.map(({ title, text }, i) => (
              <li key={title}>
                <span className={styles.escrowNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <p className={styles.escrowTitle}>{title}</p>
                  <p className={styles.escrowText}>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.protectHead}>
            <h3>What protects you</h3>
            <p>
              Each of these is a term in our{" "}
              <a href={LINKS.clientAgreement} className={ui.textLink}>
                Client Service Agreement
              </a>
              .
            </p>
          </div>
          <ProtectionsRow items={PROTECTIONS} />
        </div>
      </section>

      {/* The two audience pages, laid out in two columns with a button under each list */}
      <section id="who-we-help" className={`${ui.section} ${ui.sectionWhite}`}>
        <div className="container">
          <div className={ui.head}>
            <h2 className={ui.title}>Find the page for your business</h2>
            <p className={ui.lead}>More detail on how we work with each kind of client.</p>
          </div>
          <div className={styles.services}>
            {AUDIENCES.map(({ icon: Icon, tone, name, text, points, href, cta }) => (
              <article key={name} className={styles.service}>
                <span className={`${ui.iconTile} ${ui.iconTileLg} ${tone}`}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3>{name}</h3>
                <p className={styles.serviceText}>{text}</p>
                <ul className={styles.pointList}>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link href={href} className={`${ui.btn} ${ui.btnSecondary} ${styles.audienceButton}`}>
                  {cta} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Students */}
      <section id="students" className={ui.section}>
        <div className={`container ${styles.students}`}>
          <div>
            <h2 className={ui.title}>Are you a university student?</h2>
            <p className={ui.lead}>
              UniPact pays students for real client projects in software development and digital marketing.
              Registering takes a few minutes.
            </p>
            <div className={styles.studentActions}>
              <a href={LINKS.joinStudent} className={`${ui.btn} ${ui.btnNavy} ${ui.btnLg}`}>
                Create a student account <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href={LINKS.login} className={`${ui.btn} ${ui.btnSecondary} ${ui.btnLg}`}>
                Log in
              </a>
            </div>
            <p>
              <Link href="/pelajar" lang="ms" className={ui.textLink}>
                Baca dalam Bahasa Melayu: kerja freelance untuk pelajar
              </Link>
            </p>
          </div>
          <ul className={styles.pointList}>
            {STUDENT_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${ui.section} ${ui.sectionWhite} ${styles.faqOnWhite}`}>
        <div className={`container ${styles.faq}`}>
          <h2 className={ui.title}>Questions clients ask us</h2>
          <div className={styles.faqList}>
            {FAQS.map(({ q, a }) => (
              <details key={q} className={styles.faqItem}>
                <summary>
                  {q}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact, on the second navy band */}
      <section id="contact" className={`${ui.section} ${styles.navyBand}`}>
        <div className={`container ${styles.contact}`}>
          <div className={styles.contactCopy}>
            <h2 className={ui.title}>Not ready to post yet? Talk to us first.</h2>
            <p className={ui.lead}>
              Send a few lines about what you need, and someone from UniPact will reply to help you scope it. You
              decide afterwards whether to post the project.
            </p>
          </div>
          <div className={styles.contactForm}>
            <ContactForm />
          </div>
          {/* After the form on phones, so the form is not pushed down; under the text on desktop. */}
          <figure className={styles.contactFigure}>
            <Image
              src="/photos/team-group.webp"
              alt="Six people in formal wear posing together in front of an event backdrop."
              width={1400}
              height={1261}
              sizes="(min-width: 1024px) 460px, 100vw"
              data-unmask
              className={styles.contactPhoto}
            />
          </figure>
        </div>
      </section>
    </main>
  );
}

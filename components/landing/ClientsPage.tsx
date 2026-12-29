import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/sanity/queries";
import DemoVideo from "@/components/home/DemoVideo";
import ui from "@/components/site/ui.module.css";
import home from "@/components/home/home.module.css";
import { DotList, LandingContact, LandingFaq, LandingHero, SectionHead } from "./parts";
import styles from "./landing.module.css";
import { CLIENTS_FAQS as FAQS } from "@/lib/faqs";
import { CLIPS, clipPoster } from "@/lib/clips";
import { CRM_DEMO, STATIC_TRACE_DEMO, TUITION_DEMO } from "@/lib/demos";

const OPTIONS = [
  {
    name: "Western agencies",
    who: "US, UK and Australian dev and creative agencies",
    price: "$120–$200 an hour",
    points: [
      "$15,000+ minimum project retainers",
      "6–12 week delivery cycles",
      "Junior developers assigned anyway, with partner markups",
      "Rigid change orders and contract negotiations",
    ],
  },
  {
    name: "Freelance marketplaces",
    who: "Upwork, Fiverr and general job boards",
    price: "Unpredictable",
    points: [
      "80+ copy-pasted AI bids on every post",
      "High risk of ghosting and abandoned projects",
      "No standard code review or QA",
      "Slow, awkward dispute resolution",
    ],
  },
  {
    name: "UniPact milestone match",
    who: "Curated top 1% Malaysian university talent",
    price: "$800–$3,000 a milestone",
    ours: true,
    points: [
      "One verified, best-fit match within 48 hours",
      "Escrow: you pay only for approved milestones",
      "Fluent English and daily async progress",
      "You own the IP, with a clean repository handover",
    ],
  },
];

// Each picture or video is a real UniPact project of that kind, named in its note.
const CAPABILITIES = [
  {
    name: "Full-stack web and mobile MVPs",
    demo: STATIC_TRACE_DEMO,
    note: "Static Trace, our sales app for kitchen cabinet makers. Now in pilot.",
    text: "From Figma designs to live production. SaaS MVPs, customer dashboards and cross-platform apps, without full-time payroll.",
    tags: ["React / Next.js", "Node.js / Express", "Python / FastAPI", "Flutter", "PostgreSQL / Supabase"],
  },
  {
    name: "Short-form and video content",
    image: {
      src: "/work/product-video.webp",
      alt: "A frame from a product video made for a Malaysian software company: a man in a green polo shirt being interviewed in an office.",
    },
    note: "From a run of product videos for a Malaysian software company.",
    text: "High-retention editing for TikTok, Instagram Reels and YouTube Shorts: dynamic captions, motion hooks, b-roll pacing and sound design for Western audiences.",
    tags: ["Premiere Pro", "After Effects", "CapCut Pro", "Motion graphics", "YouTube long-form"],
  },
  {
    name: "Internal tools and automation",
    image: {
      src: "/work/tuition-attendance.webp",
      alt: "The tuition centre system: a class attendance list on a laptop, and a student’s check-in confirmed on a phone.",
    },
    note: "The system we delivered to a Malaysian tuition centre, with made-up names.",
    text: "Custom scrapers, CRM integrations, Zapier and Make automations, and AI integrations that remove hundreds of hours of manual work.",
    tags: ["Web scraping", "OpenAI / Claude APIs", "CRM pipelines", "Automated invoicing", "Data pipelines"],
  },
];

// A glimpse of the example videos; the full gallery, with sound, is on /sme.
const VIDEO_PREVIEW = [CLIPS.voxPop, CLIPS.podcastEdit, CLIPS.healthExplainer, CLIPS.interview];

const STEPS = [
  { title: "Send your brief", text: "Describe the project, features, timeline and milestone budget." },
  { title: "Get matched", text: "Within 48 hours we match you with a curated, verified student developer or editor." },
  { title: "Fund escrow", text: "Each milestone is paid into escrow, where it stays until the work is delivered." },
  {
    title: "Review and release",
    text: "Review the GitHub pull request or video draft, and release payment only when you’re satisfied.",
  },
];

export default function ClientsPage({ caseStudies = [] }: { caseStudies?: CaseStudy[] }) {
  // A case study published in the CMS replaces the built-in CRM demo.
  const study = caseStudies[0];

  return (
    <main id="main">
      <LandingHero
        title="Ship high-calibre tech and video, and"
        accent="cut agency costs by 70%"
        text="UniPact matches businesses in the US, UK, Singapore and beyond with the top 1% of vetted university developers and creators in Malaysia. Fixed-scope milestones, fluent English, and every payment held in escrow."
        primary={{ label: "Scope a project", href: "#contact" }}
        secondary={{ label: "Compare your options", href: "#compare" }}
        ticks={["Every milestone in escrow", "MVPs in 7–14 days", "Top 1% STEM talent", "You own the IP"]}
        visual={
          <>
            {/* The CRM a UniPact team delivered: an agent's leads on desktop, the manager's view
                on a phone. Phone numbers, names and emails are masked. */}
            <Image
              src="/work/crm-leads-window.webp"
              alt="Sales CRM built by a UniPact student team, showing an agent's assigned leads and call statuses"
              width={1000}
              height={700}
              sizes="460px"
              loading="lazy"
              data-parallax="12"
              className={styles.visualWindow}
            />
            <Image
              src="/work/crm-performance-phone.webp"
              alt="The same CRM's manager performance view on a phone"
              width={517}
              height={742}
              sizes="180px"
              loading="lazy"
              data-parallax="34"
              className={styles.visualPhone}
            />
          </>
        }
      />

      <section id="compare" className={`${ui.section} ${home.navyBand}`}>
        <div className="container">
          <div className={ui.head}>
            <h2 className={ui.title}>Stop overpaying agencies, and stop gambling on freelance boards</h2>
            <p className={`${ui.lead} ${styles.leadOnNavy}`}>
              Hiring overseas engineers takes months. Western agencies charge large retainers. Open marketplaces leave
              you sorting through 100+ unvetted proposals. UniPact gives you pre-screened people within 48 hours.
            </p>
          </div>
          <div className={styles.compare}>
            {OPTIONS.map(({ name, who, price, points, ours }) => (
              <div key={name} className={`${styles.option} ${ours ? styles.optionOurs : ""}`}>
                <h3>{name}</h3>
                <p className={styles.optionFor}>{who}</p>
                <p className={styles.optionPrice}>{price}</p>
                <DotList items={points} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="build" className={`${ui.section} ${ui.sectionWhite}`}>
        <div className="container">
          <SectionHead
            title="What our talent builds"
            lead="Every developer and creator is vetted through technical assessments and portfolio reviews, from Malaysia's top STEM universities."
          />
          <ul className={styles.capabilities}>
            {CAPABILITIES.map(({ name, image, demo, note, text, tags }) => (
              <li key={name} className={styles.capability}>
                {demo ? (
                  <DemoVideo {...demo} />
                ) : (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1040}
                    height={650}
                    sizes="(min-width: 1200px) 370px, (min-width: 900px) 30vw, 100vw"
                    className={styles.capabilityShot}
                  />
                )}
                <p className={styles.capabilityNote}>{note}</p>
                <h3>{name}</h3>
                <p>{text}</p>
                <ul className={styles.tags}>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className={styles.buildDemos}>
            {study ? null : (
              <figure>
                <DemoVideo {...CRM_DEMO} />
                <figcaption>
                  Delivered: the sales CRM a financial consulting agency went live with 7 days after the brief. The real
                  app, running on sample names and numbers.
                </figcaption>
              </figure>
            )}
            <figure>
              <DemoVideo {...TUITION_DEMO} />
              <figcaption>
                Delivered: one system for a Malaysian tuition centre&rsquo;s sign-ups, classes, attendance, fees and
                receipts. Shown with a sample centre and made-up names and figures.
              </figcaption>
            </figure>
          </div>
          <Link href="/sme#videos" className={styles.videoPreview}>
            <span className={styles.videoPreviewText}>
              <strong>See our creators&rsquo; video work</strong>
              <span>Events, brands, motion graphics and documentaries, filmed and edited by our students.</span>
            </span>
            <span className={styles.videoPreviewStills} aria-hidden="true">
              {VIDEO_PREVIEW.map(({ name }) => (
                <Image key={name} src={clipPoster(name)} alt="" width={450} height={800} sizes="44px" />
              ))}
            </span>
            <ArrowRight size={20} aria-hidden="true" className={styles.videoPreviewArrow} />
          </Link>
        </div>
      </section>

      <section id="how" className={ui.section}>
        <div className="container">
          <SectionHead
            title="Clear milestones, no upfront risk"
            lead="How cross-border projects run, with nothing paid out before you approve."
          />
          <ol className={home.steps}>
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className={home.step}>
                <span className={home.stepNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LandingFaq title="Questions from overseas clients" items={FAQS} onWhite />

      <LandingContact
        title="Send a project brief. Get matched in 48 hours."
        text="Tell us what you need built or edited. We'll review the scope, match the right student talent and set up your milestone escrow."
        points={[
          "Fixed-scope milestone pricing in USD, SGD, GBP or MYR",
          "A hand-picked team of verified, pre-screened students",
          "Nothing released before you approve: escrow protected",
          "Full source code and IP ownership on completion",
        ]}
      />
    </main>
  );
}

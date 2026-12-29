import type { Demo } from "@/components/home/DemoVideo";

// Demo videos shown on more than one page.

// The manager's side is on a laptop and the agent's on a phone.
export const CRM_DEMO: Demo = {
  title: "CRM demo",
  seconds: 40,
  label:
    "Animated demo of the CRM. A manager adds a messy spreadsheet on a laptop, and the CRM finds 1,284 valid phone numbers. The manager shares 50 with one agent. On a phone, the agent calls with one tap, writes a note and sends a WhatsApp follow-up. The manager’s totals update as the agent works.",
  alt: "The CRM on a manager’s laptop and an agent’s phone, with each call and message the agent saves flying to the manager’s totals.",
  video: { src: "/videos/crm-demo.mp4", still: "/videos/crm-demo.webp", width: 1440, height: 810 },
  phone: { src: "/videos/crm-demo-tall.mp4", still: "/videos/crm-demo-tall.webp", width: 720, height: 1280 },
};

// The centre is not named: the demo runs on a made-up centre, "Pusat Tuisyen Contoh".
export const TUITION_DEMO: Demo = {
  title: "Tuition centre demo",
  seconds: 44,
  label:
    "Animated demo of the tuition centre system. A pile of paper forms becomes one app. A parent signs her daughter up on a phone, and staff pick a class and approve her. The student checks in to class with a code, and staff see it on the attendance list. Staff record the payment, and the receipt goes to her mother on WhatsApp.",
  alt: "The tuition centre system on a laptop, showing a fee receipt, and the same receipt as a WhatsApp message on a parent’s phone.",
  video: { src: "/videos/tuition-demo.mp4", still: "/videos/tuition-demo.webp", width: 1440, height: 810 },
  phone: { src: "/videos/tuition-demo-tall.mp4", still: "/videos/tuition-demo-tall.webp", width: 720, height: 1280 },
};

// UniPact's own app. The video is the opening animation from its site, statictrace.unipact.my.
export const STATIC_TRACE_DEMO: Demo = {
  title: "Static Trace demo",
  seconds: 9,
  silent: true,
  label:
    "Animated demo of Static Trace. The back wall of an old wooden kitchen is traced and measured at 3,260 mm. The picture then changes to the same kitchen with navy doors, a marble-look top and brass handles.",
  alt: "One kitchen, half changed: new navy cabinets on the left, the old wooden ones on the right.",
  video: { src: "/videos/static-trace-demo.mp4", still: "/videos/static-trace-demo.webp", width: 1280, height: 800 },
};

import { NextResponse } from "next/server";
import { z } from "zod";
import {
  DISCIPLINES,
  EDUCATION,
  EXPERIENCE,
  FAQS,
  PROFILE,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/data/portfolio";

const reqSchema = z.object({
  question: z.string().trim().min(1).max(600),
});

function buildVerifiedContext(): string {
  return [
    `Name: ${PROFILE.name} (${PROFILE.role})`,
    `Location: ${PROFILE.location} (${PROFILE.coordinates})`,
    `DOB: ${PROFILE.dob}`,
    `Experience: ${PROFILE.yearsExperience}, ${PROFILE.websitesLive} live websites across ${PROFILE.markets}`,
    `Philosophy: ${PROFILE.philosophy}`,
    `About: ${PROFILE.aboutParagraphs.join(" ")}`,
    `Availability: ${PROFILE.availability}`,
    `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
    `Socials: ${PROFILE.socials.map((s) => `${s.label} (${s.url})`).join(", ")}`,
    `Education: ${EDUCATION.map((e) => `${e.degree} — ${e.details}`).join("; ")}`,
    `Disciplines: ${DISCIPLINES.map((d) => `${d.title}: ${d.tools.join(", ")}`).join(" | ")}`,
    `Services: ${SERVICES.map((s) => `${s.title} (${s.deliverables.join(", ")})`).join(" | ")}`,
    `Experience: ${EXPERIENCE.map((e) => `${e.company} — ${e.role} (${e.period}): ${e.details}`).join(" | ")}`,
    `Projects (${PROJECTS.length}): ${PROJECTS.map((p) => `${p.title} (${p.region}, ${p.category}, ${p.liveUrl}): ${p.summary}`).join(" | ")}`,
    `Testimonials: ${TESTIMONIALS.map((t) => `"${t.quote}" — ${t.author}, ${t.role}, ${t.company}`).join(" | ")}`,
  ].join("\n");
}

function answerFromVerifiedData(rawQuestion: string): string {
  const q = rawQuestion.toLowerCase();

  if (/(contact|email|phone|call|reach|hire|book|available|availability|freelance|start)/.test(q)) {
    return `${PROFILE.name} is ${PROFILE.availabilityShort.toLowerCase()} for freelance web development, Shopify stores, and UI/UX collaborations.\n\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• Location: ${PROFILE.location} (${PROFILE.coordinates})\n• LinkedIn: ${PROFILE.socials[0].url}\n\nYou can also send a message directly from the Infinity contact form at the bottom of the universe or at /contact.`;
  }

  if (/(project|work|portfolio|case|client|oud|favola|fifth|sbl|estate|maharshi|firststage|dental|roly|heart|beginnings|complete care)/.test(q)) {
    const matched = PROJECTS.find((p) => q.includes(p.title.toLowerCase().split(" ")[0]));
    if (matched) {
      return `${matched.title} (${matched.region} · ${matched.category})\n${matched.description}\nTags: ${matched.tags.join(", ")}\nLive: ${matched.liveUrl}`;
    }
    const uae = PROJECTS.filter((p) => p.region === "UAE").map((p) => p.title).join(", ");
    const india = PROJECTS.filter((p) => p.region === "India").map((p) => p.title).join(", ");
    const au = PROJECTS.filter((p) => p.region === "Australia").map((p) => p.title).join(", ");
    return `Dheeraj's portfolio showcases 12 verified live projects from 100+ delivered websites:\n\n• UAE: ${uae}\n• India: ${india}\n• Australia: ${au}\n\nScroll to Scene 06 (The Elements of Creation) or visit /portfolio to inspect each build and its live link.`;
  }

  if (/(skill|tech|stack|platform|shopify|wordpress|elementor|html|css|js|javascript|bootstrap|xd|photoshop|figma|react|seo|tool)/.test(q)) {
    return `Verified tools & platforms across Dheeraj's 3 core disciplines:\n\n• UI/UX & Visual Systems: UI/UX Design, Adobe XD, Adobe Photoshop, Responsive Grids\n• Shopify & CMS Development: Shopify (custom themes, EN/AR, multi-currency), WordPress, Elementor, On-Page SEO, CMS Handoff\n• Frontend Engineering: HTML5, CSS3, JavaScript, Bootstrap\n\nExplore the interactive Atomic Age molecular map (Scene 04) to inspect how each element connects. (Note: Frameworks not listed on the live portfolio are intentionally omitted.)`;
  }

  if (/(experience|career|job|role|work history|bova|klipit|shopa|buzzzcraft|brandshark|company|companies)/.test(q)) {
    return `Verified career journey (4 roles):\n\n` +
      EXPERIENCE.map((e) => `• ${e.period} — ${e.role}, ${e.company}: ${e.details}`).join("\n");
  }

  if (/(education|degree|study|bsc|certif|course|university)/.test(q)) {
    return `Verified education:\n• ${EDUCATION[0].degree} — ${EDUCATION[0].details}\n\nNo external certifications are currently listed on the live portfolio site.`;
  }

  if (/(testimonial|review|feedback|reference|chaital|ashok|bhargav)/.test(q)) {
    return TESTIMONIALS.map(
      (t) => `"${t.quote}"\n— ${t.author}, ${t.role}, ${t.company}`
    ).join("\n\n");
  }

  if (/(blog|article|post|writing|rss)/.test(q)) {
    return `The Knowledge Archive publishing system (/blog, /blog/[slug], and /feed.xml) is live and ready for Markdown articles, though no published posts exist on the original site yet.`;
  }

  if (/(who|about|dheeraj|bio|philosophy|location|bangalore|bengaluru)/.test(q)) {
    return `${PROFILE.aboutLead}\n\nPhilosophy: "${PROFILE.philosophy}"\n\n• Experience: ${PROFILE.yearsExperience} (${PROFILE.websitesLive} live websites)\n• Markets: ${PROFILE.markets}\n• Education: ${PROFILE.education}`;
  }

  // Fallback: check FAQ keyword overlap
  const words = q.split(/\W+/).filter((w) => w.length > 3);
  let bestFaq = FAQS[0];
  let bestScore = 0;
  for (const faq of FAQS) {
    const hay = `${faq.question} ${faq.answer}`.toLowerCase();
    const score = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }
  if (bestScore > 0) {
    return `${bestFaq.question}\n\n${bestFaq.answer}`;
  }

  return `I operate in Guided Knowledge Mode backed strictly by Dheeraj's verified portfolio data. Try asking about:\n• Dheeraj's background or location\n• Any of the 12 live projects (e.g., Oud Alfaisal, SBL Corp, RS Dental Group)\n• Skills & platforms (Shopify, WordPress, HTML5/CSS3/JS, UI/UX)\n• Career experience (Bova Technologies, Shopamarketing, Buzzzcraft, Brandshark)\n• Availability, FAQs, or contact details (${PROFILE.email}).`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = reqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please ask a short question." }, { status: 400 });
    }
    const { question } = parsed.data;
    const context = buildVerifiedContext();
    const systemPrompt =
      "You are ORIGIN, the concise, calm, factual guide inside Dheeraj Kumar's cosmic portfolio. Answer ONLY using the verified portfolio data below. Never invent skills, certifications, dates, GitHub links, clients, or metrics. Keep replies concise and helpful.\n\n" +
      context;

    // 1. Optional live Gemini API (server-side only, never exposed to client)
    if (process.env.GEMINI_API_KEY) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        process.env.GEMINI_API_KEY
      )}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: question }] }],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === "string" && text.trim()) {
          return NextResponse.json({ mode: "ai", answer: text.trim() });
        }
      }
    }

    // 2. Optional live OpenAI API (server-side only)
    if (process.env.OPENAI_API_KEY) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: question },
          ],
          max_tokens: 360,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (typeof text === "string" && text.trim()) {
          return NextResponse.json({ mode: "ai", answer: text.trim() });
        }
      }
    }

    // 3. Transparent Guided Knowledge Mode fallback (zero fake AI pretension)
    return NextResponse.json({
      mode: "guided",
      answer: answerFromVerifiedData(question),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 400 }
    );
  }
}

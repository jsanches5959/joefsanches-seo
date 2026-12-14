import Head from 'next/head';
import { useEffect, useState } from 'react';
import JobberForm from '../components/JobberForm';
import ToolIcon from '../components/ToolIcon';

/**
 * The brand in one line: "Sanches Group — ___."
 *
 * The company is Joe Sanches LLC, and the name is the point — it is one
 * accountable name across very different kinds of work. The line keeps a
 * homeowner who searched "tree removal" and one who searched "drywall repair"
 * both sure they are in the right place, without the page having to pick one.
 *
 * Page order follows how a visitor decides: what you do (hero), how to ask
 * (form), why trust you (the name), the work by division, who it is for,
 * proof (certifications), the person, and then — last, and kept separate —
 * the real estate side. A landscape company or facility manager reads a
 * property services contractor top to bottom; a homeowner who is also
 * selling finds Joe's license at the end, framed as one more thing the same
 * name looks after.
 */

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }
  section[id], div[id] { scroll-margin-top: 84px; }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background: var(--paper);
    color: var(--text);
    font-size: 16px;
    line-height: 1.75;
    -webkit-font-smoothing: antialiased;
  }
  body::before { display: none; }

  a { color: var(--gold-ink); text-decoration: none; }
  a:hover { color: var(--ink); }

  .w { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 5vw, 48px); }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  /* ── TYPE SCALE ── */
  .eyebrow {
    display: block;
    font-size: 12px; font-weight: 900;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--olive-ink); margin-bottom: 18px;
  }
  .title {
    font-size: clamp(32px, 5vw, 56px);
    line-height: 1.04;
    letter-spacing: -0.035em;
    font-weight: 900;
    color: var(--ink);
    margin-bottom: 20px;
  }
  .title em { font-style: normal; color: var(--gold-ink); }
  .lead {
    font-size: clamp(17px, 1.5vw, 19px);
    color: var(--text);
    max-width: 62ch;
    line-height: 1.8;
  }
  .lead + .lead { margin-top: 14px; }

  .sec { padding: clamp(64px, 9vw, 120px) 0; border-top: 1px solid var(--line); }
  .sec.alt { background: var(--paper-2); }

  /* ── NAV ── */
  .nav {
    position: sticky; top: 0; z-index: 200;
    background: rgba(250,248,243,0.92);
    backdrop-filter: blur(16px) saturate(1.2);
    border-bottom: 1px solid var(--line);
  }
  .nav-inner {
    display: flex; align-items: center; justify-content: space-between;
    gap: 24px;
    padding: 10px clamp(20px, 5vw, 48px);
    max-width: 1180px; margin: 0 auto;
  }
  .nav-logo { display: flex; align-items: center; gap: 10px; color: var(--ink) !important; }
  .nav-logo img { height: 44px; display: block; }
  .nav-logo b { font-size: 15px; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; }
  .nav-links { display: flex; gap: 26px; list-style: none; align-items: center; }
  .nav-links a { white-space: nowrap; }
  .nav-links a {
    font-size: 13px; font-weight: 800; color: var(--muted);
    letter-spacing: 0.08em; text-transform: uppercase;
    transition: color .2s ease;
  }
  .nav-links a:hover { color: var(--ink); }
  .nav-call {
    background: var(--gold); color: var(--ink) !important;
    padding: 10px 18px; border-radius: 6px;
    font-weight: 900; font-size: 13px; letter-spacing: 0.06em;
  }
  .nav-call:hover { background: var(--gold-2) !important; }

  /* ── HERO ──
     Light ground, the skyline kept as a faint horizon. The headline is the
     brand line; the rotating word is decoration over a static sentence that
     screen readers and search engines get in full. */
  .home-hero {
    position: relative; isolation: isolate; overflow: hidden;
    padding: clamp(44px, 6vw, 84px) clamp(20px, 5vw, 48px) clamp(36px, 5vw, 64px);
    text-align: center;
    background:
      radial-gradient(900px 420px at 50% -10%, rgba(200,168,75,0.16) 0%, transparent 64%),
      radial-gradient(800px 420px at 50% 110%, rgba(107,120,84,0.14) 0%, transparent 70%),
      var(--paper);
  }
  .hero-inner { max-width: 960px; margin: 0 auto; width: 100%; }
  .hero-skyline {
    position: absolute; left: 0; right: 0; bottom: 0; height: 300px;
    background: url('/austin-skyline.svg') bottom center / 100% auto no-repeat;
    opacity: .08; z-index: -1; pointer-events: none;
  }
  .hero-eyebrow {
    display: inline-block; font-size: 12px; font-weight: 900;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--olive-ink); margin-bottom: 18px;
    padding: 7px 14px; border: 1px solid rgba(107,120,84,.35); border-radius: 999px;
    background: rgba(255,255,255,.6);
  }
  /* The Thinking Man: the brand in one image. A strategist over a chess
     board with the plans beside it — judgment before labor. */
  .hero-thinker {
    display: block; width: min(560px, 100%); height: auto;
    margin: 0 auto 26px; border-radius: 12px;
    box-shadow: 0 18px 44px rgba(22,24,15,.16);
  }
  .hero-tag {
    font-size: clamp(19px, 2.4vw, 25px); font-weight: 900;
    letter-spacing: -0.02em; color: var(--ink);
    max-width: 640px; margin: 0 auto 14px; line-height: 1.3;
  }
  .hero-tag em { font-style: normal; color: var(--gold-ink); }
  .home-hero h1 {
    font-size: clamp(40px, 9vw, 112px);
    line-height: 0.98;
    letter-spacing: -0.045em;
    font-weight: 900;
    color: var(--ink);
    margin-bottom: 22px;
  }
  /* The setup line. At full display size "Sanches Group does" is 18
     characters and runs off a phone screen, so it is set smaller than the
     trade below it — which also puts the emphasis where it belongs. */
  .home-hero h1 .lede {
    display: block; letter-spacing: -0.02em; line-height: 1.08; margin-bottom: .04em;
    /* Sized independently of the h1 rather than as a fraction of it. As a
       fraction small enough to fit the name on a phone, it came
       out barely larger than the paragraph beneath it and stopped reading as
       a headline. This clamp keeps it dominant at every width and still
       inside the gutters at 360px. */
    font-size: clamp(34px, 10.5vw, 100px);
  }
  /* A fixed-height slot, so the page below never jumps as the word changes.
     The closing phrase is longer than the rest and is set smaller to fit. */
  .home-hero h1 .slot { display: flex; align-items: center; justify-content: center; height: 1.04em; }
  .home-hero h1 .word {
    display: inline-block; color: var(--gold-ink); white-space: nowrap;
    animation: wordIn .45s ease both;
  }
  .home-hero h1 .word.mid  { font-size: .78em; }
  .home-hero h1 .word.long { font-size: .6em; }
  @keyframes wordIn {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: none; }
  }
  .hero-sub {
    font-size: clamp(17px, 1.7vw, 20px);
    color: var(--text); line-height: 1.75;
    max-width: 660px; margin: 0 auto 28px;
  }
  .hero-sub strong { color: var(--ink); font-weight: 800; }
  .hero-ctas { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 26px; }
  .btn-gold, .btn-outline {
    display: inline-block; padding: 16px 28px; border-radius: 6px;
    font-size: 14px; font-weight: 900; letter-spacing: 0.06em; text-transform: uppercase;
    transition: background .2s ease, border-color .2s ease, color .2s ease, transform .2s ease;
  }
  .btn-gold { background: var(--gold); color: var(--ink) !important; box-shadow: 0 6px 18px rgba(200,168,75,.28); }
  .btn-gold:hover { background: var(--gold-2); transform: translateY(-1px); }
  .btn-outline { border: 1.5px solid var(--ink); color: var(--ink) !important; background: rgba(255,255,255,.7); }
  .btn-outline:hover { background: var(--ink); color: var(--paper) !important; }
  .hero-trust {
    display: flex; justify-content: center; align-items: center;
    flex-wrap: wrap; row-gap: 10px;
  }
  .hero-trust span {
    font-size: 12px; font-weight: 800; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--muted); padding: 0 16px;
    border-right: 1px solid var(--line-2);
  }
  .hero-trust span:last-child { border-right: none; }

  /* ── ESTIMATE ── */
  .estimate { background: var(--paper-2); border-top: 1px solid var(--line); padding-top: clamp(34px, 4vw, 54px); }
  .estimate-head { text-align: center; max-width: 680px; margin: 0 auto; }
  .estimate-title {
    font-size: clamp(26px, 3.4vw, 38px); line-height: 1.1;
    letter-spacing: -0.03em; font-weight: 900; color: var(--ink);
    margin-bottom: 10px;
  }
  .estimate-sub { font-size: 17px; color: var(--text); line-height: 1.7; }
  .lead-form-wrap {
    margin: 28px auto 0; max-width: 820px; background: var(--card);
    border: 1px solid var(--line); border-top: 4px solid var(--gold);
    border-radius: 10px; padding: clamp(22px, 4vw, 40px);
    box-shadow: 0 18px 50px rgba(22,24,15,.07);
  }
  /* ── THE NAME ── */
  .name-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: center; }
  .does-list { list-style: none; border-top: 1px solid var(--line); }
  .does-list li {
    display: flex; align-items: center; gap: 16px;
    padding: 16px 0; border-bottom: 1px solid var(--line);
    font-size: clamp(20px, 2.4vw, 28px); font-weight: 900; letter-spacing: -0.02em; color: var(--ink);
  }
  .does-list li p { margin: 0; line-height: 1.2; }
  .does-list li span { color: var(--muted); font-weight: 700; }
  .does-list li b { color: var(--gold-ink); font-weight: 900; }
  /* The background list carries a heading plus a line of detail, so it needs
     ordinary text sizing rather than the display size used for the hero lockup. */
  .why-list li { align-items: flex-start; font-size: 17px; font-weight: 700; letter-spacing: 0; padding: 18px 0; }
  .why-list li b { display: block; color: var(--ink); font-size: 17px; font-weight: 900; margin-bottom: 3px; line-height: 1.3; }
  .why-list li span { display: block; color: var(--muted); font-size: 15px; font-weight: 400; line-height: 1.6; }
  .why-list .di { margin-top: 2px; }
  .does-list .di { color: var(--olive); flex-shrink: 0; }

  /* The claim the grid can't make for itself: the list is what people ask
     for most, not the limit. Set as a panel so it reads as a statement
     rather than another tile. */
  .anything { margin-top: 28px; background: #fbf7ea; border: 1px solid var(--gold-border);
    border-left: 4px solid var(--gold); border-radius: 10px; padding: clamp(22px, 3vw, 32px); }
  .anything h3 { font-size: clamp(20px, 2.4vw, 26px); font-weight: 900; color: var(--ink);
    letter-spacing: -.02em; margin: 0 0 10px; }
  .anything p { font-size: 16px; color: var(--text); line-height: 1.8; max-width: 70ch; margin: 0; }
  .anything p + p { margin-top: 10px; }
  .cap-foot { margin-top: 26px; font-size: 14px; color: var(--muted); line-height: 1.75; max-width: 80ch; }

  /* ── SERVICES GRID ── */
  .svc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 40px; }
  .svc-tile {
    display: flex; flex-direction: column; gap: 6px; padding: 22px 20px;
    background: var(--card); border: 1px solid var(--line); border-radius: 10px;
    color: var(--text) !important; transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
  }
  .svc-tile:hover { border-color: rgba(200,168,75,.7); transform: translateY(-2px); box-shadow: 0 12px 30px rgba(22,24,15,.08); }
  .svc-tile-icon { color: var(--olive); margin-bottom: 6px; }
  .svc-tile strong { font-size: 17px; font-weight: 900; color: var(--ink); line-height: 1.25; }
  .svc-tile span { font-size: 14px; color: var(--muted); line-height: 1.5; }
  .how { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 28px; }
  .how li { display: flex; gap: 14px; align-items: flex-start; padding: 20px; border-radius: 10px; background: rgba(200,168,75,.12); }
  .how b { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: var(--gold); color: var(--ink); display: flex; align-items: center; justify-content: center; font-weight: 900; }
  .how strong { display: block; color: var(--ink); font-size: 16px; margin-bottom: 2px; }
  .how p { font-size: 15px; color: var(--text); line-height: 1.6; }

  /* ── WHO WE SERVE ── */
  .who { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 44px; }
  .who-item { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 26px 24px; }
  .who-item strong { display: block; color: var(--ink); font-size: 17px; font-weight: 900; margin-bottom: 8px; }
  .who-item p { font-size: 15px; color: var(--text); line-height: 1.7; }
  .who-item.b2b { border-color: rgba(107,120,84,.45); background: #f4f6ee; }

  /* ── CREDENTIAL BAND ── */
  .specs { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-top: 44px; }
  .spec { background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 22px 12px; text-align: center; }
  .spec-val { display: block; font-size: 16px; font-weight: 900; color: var(--ink); letter-spacing: 0.03em; text-transform: uppercase; line-height: 1.25; }
  .spec-label { display: block; font-size: 12px; color: var(--muted); margin-top: 7px; letter-spacing: 0.06em; text-transform: uppercase; }
  .band-links { margin-top: 24px; display: flex; gap: 24px; flex-wrap: wrap; }
  .band-links a { font-size: 14px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink); border-bottom: 2px solid var(--gold); padding-bottom: 3px; }

  /* ── ABOUT ── */
  .about-grid { display: grid; grid-template-columns: 300px 1fr; gap: clamp(30px, 5vw, 64px); align-items: start; }
  .about-img { width: 100%; height: auto; border-radius: 10px; display: block; box-shadow: 0 16px 40px rgba(22,24,15,.14); }
  .about-role { display: block; font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--olive-ink); margin-bottom: 20px; }
  .about-bio { font-size: 17px; color: var(--text); line-height: 1.85; margin-bottom: 16px; max-width: 62ch; }
  .creds { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0; }
  .cred { font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text); background: var(--card); border: 1px solid var(--line); padding: 8px 12px; border-radius: 6px; }

  /* ── REAL ESTATE DIVISION ──
     Deliberately quieter than the trades: one card, its own name, its own
     link. It reads as a separate arm of the company, not as the company. */
  .re-card {
    display: grid; grid-template-columns: auto 1fr auto; gap: 28px; align-items: center;
    background: var(--card); border: 1px solid var(--line); border-radius: 12px;
    padding: clamp(24px, 4vw, 40px);
  }
  .re-icon { color: var(--olive); }
  .re-card h3 { font-size: clamp(22px, 2.6vw, 30px); font-weight: 900; color: var(--ink); letter-spacing: -0.02em; margin-bottom: 8px; line-height: 1.15; }
  .re-card p { font-size: 16px; color: var(--text); line-height: 1.75; max-width: 64ch; }
  .re-card p + p { margin-top: 10px; }
  .re-fine { font-size: 14px !important; color: var(--muted) !important; }

  /* ── AREAS ── */
  .areas { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 36px; }
  .area { font-size: 15px; font-weight: 700; color: var(--ink); background: var(--card); border: 1px solid var(--line); padding: 10px 16px; border-radius: 999px; }

  /* ── CONTACT ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 4vw, 56px); margin-top: 44px; }
  .c-item { padding: 16px 0; border-bottom: 1px solid var(--line); }
  .c-label { display: block; font-size: 12px; font-weight: 900; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
  .c-val { font-size: 19px; font-weight: 800; color: var(--ink); }
  .c-val a { color: var(--ink); }
  .c-val a:hover { color: var(--gold-ink); }
  .inq { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 22px 24px; margin-bottom: 12px; }
  .inq.gold { border-color: rgba(200,168,75,.6); background: #fbf7ea; }
  .inq h4 { font-size: 17px; font-weight: 900; color: var(--ink); margin-bottom: 6px; }
  .inq p { font-size: 15px; color: var(--text); line-height: 1.7; margin-bottom: 12px; }
  .inq-btn { font-size: 13px; font-weight: 900; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink) !important; border-bottom: 2px solid var(--gold); padding-bottom: 2px; }

  /* ── COMPLIANCE + FOOTER ──
     The one dark band on the page: it anchors the bottom and keeps the
     brand's black-and-gold without making the whole site dark. */
  .compliance { background: var(--night); padding: 52px clamp(20px, 5vw, 48px) 20px; color: #c9cdbf; }
  .compliance-inner { max-width: 1180px; margin: 0 auto; }
  .compliance-eyebrow { display: block; font-size: 12px; font-weight: 900; letter-spacing: 0.18em; text-transform: uppercase; color: #b5ba9f; margin-bottom: 24px; }
  .compliance-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 26px 48px; }
  .compliance-block-label { display: block; font-size: 12px; font-weight: 900; letter-spacing: 0.1em; text-transform: uppercase; color: #d9c27a; margin-bottom: 8px; }
  .compliance-block p { font-size: 14px; color: #b9bdaf; line-height: 1.8; }
  .compliance-block a { color: #e8cd77; text-decoration: underline; }

  footer { background: var(--night); border-top: 1px solid rgba(255,255,255,.08); padding: 40px clamp(20px, 5vw, 48px) 48px; text-align: center; }
  footer img.mark { height: 64px; margin-bottom: 14px; }
  footer p { font-size: 14px; color: #b9bdaf; margin-bottom: 6px; }
  footer a { color: #e8cd77; }
  .foot-nav { display: flex; gap: 22px; justify-content: center; flex-wrap: wrap; margin: 16px 0; }
  .foot-nav a { font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #dfe2d6; }
  .foot-nav a:hover { color: #e8cd77; }
  .hub-logo-footer { height: 56px; margin-top: 16px; background: #fff; border-radius: 6px; padding: 6px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1040px) {
    .specs { grid-template-columns: repeat(3, 1fr); }
    .svc-grid { grid-template-columns: repeat(3, 1fr); }
    .how { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 860px) {
    /* The section links can go on a phone — the page is one scroll — but the
       phone number cannot. Most local searches are mobile and most of those
       visitors came to call, so the number stays in the sticky header as a
       bordered tap target next to the estimate button. */
    .nav-links li.nav-text { display: none; }
    .nav-links li.nav-phone { display: block; }
    .nav-links { gap: 12px; }
    .nav-links li.nav-phone a {
      color: var(--ink);
      border: 1.5px solid var(--ink); border-radius: 6px;
      padding: 9px 13px;
    }
    .svc-grid { grid-template-columns: repeat(2, 1fr); }
    .how { grid-template-columns: 1fr; }
    .name-grid { grid-template-columns: 1fr; }
    .who { grid-template-columns: 1fr; }
    .about-grid { grid-template-columns: 1fr; }
    .about-img { max-width: 240px; }
    .contact-grid { grid-template-columns: 1fr; }
    .compliance-grid { grid-template-columns: 1fr; }
    .re-card { grid-template-columns: 1fr; }
  }
  @media (max-width: 620px) {
    .nav-logo b { display: none; }
    .specs { grid-template-columns: repeat(2, 1fr); }
    .hero-trust span { padding: 0 9px; font-size: 11px; letter-spacing: 0.06em; }
    .hero-ctas a { flex: 1 1 100%; text-align: center; }
  }
  @media (max-height: 940px) and (min-width: 700px) {
    .home-hero { padding-top: clamp(28px, 3.4vw, 48px); padding-bottom: clamp(24px, 3vw, 40px); }
    .home-hero h1 { font-size: clamp(42px, 7vw, 92px); margin-bottom: 18px; }
    .hero-sub { margin-bottom: 22px; }
    .hero-ctas { margin-bottom: 20px; }
    .estimate { padding-top: 30px; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    * { animation: none !important; transition: none !important; }
  }
`;

// The words the hero cycles through. Every trade the crews self-perform, so
// the length of the list is itself the message, and the last line is its
// point. The licensed trades are deliberately absent: the site states that
// Sanches Group holds no trade qualifier license for them, and a headline
// reading "Sanches Group does electrical." would contradict that. They appear
// services grid below with the partner framing instead.
const DOES = [
  'trees.', 'drywall.', 'paint.', 'flooring.', 'remodels.', 'decks.',
  'patios.', 'built-ins.', 'make-readies.', 'unit turns.', 'cleaning.',
  'hauling.', 'cleanouts.', 'landscaping.', 'pressure washing.',
  'punch lists.',
  'Ready for anything.',
];

// Every service on one list. The homepage is where service blog posts send
// readers, so it leads with this grid and the estimate form. A service with
// its own page links there; the rest go straight to the form.
const SERVICES = [
  { icon: 'planks',   name: 'Flooring',                 note: 'LVP, tile, laminate, hardwood — priced in writing first', href: '/services/flooring-installation-leander-tx' },
  { icon: 'hardhat',  name: 'Remodeling',               note: 'Kitchens, baths, full interiors — line-by-line scope', href: '/services/home-remodeling-leander-tx' },
  { icon: 'pipe',     name: 'Plumbing & Sewer Lines',   note: 'Sewer repair & replacement, water lines — licensed plumbing partners', href: '/services/sewer-line-repair-central-texas' },
  { icon: 'trowel',   name: 'Drywall',                  note: 'Patches, cracks, water damage, texture matched',  href: '/services/drywall-repair-leander-tx' },
  { icon: 'roller',   name: 'Painting',                 note: 'Interior, exterior, cabinets — prep spelled out in writing',      href: '/services/interior-exterior-painting-leander-tx' },
  { icon: 'trowel',   name: 'Tile',                     note: 'Floors, showers, backsplashes',           href: '#contact' },
  { icon: 'hvac',     name: 'HVAC & Electrical',        note: 'Through licensed partner crews — the partner license on your contract', href: '#contact' },
  { icon: 'leaf',     name: 'Landscaping & Grounds',    note: 'Cleanups, mulch, mowing, recurring grounds care', href: '/services/landscaping-grounds-maintenance-leander-tx' },
  { icon: 'building', name: 'Make-Readies & Unit Turns', note: 'Turns, make-readies, punch lists for rentals & portfolios',         href: '/services/facilities-maintenance-austin-tx' },
  { icon: 'squeegee', name: 'Final Cleaning',           note: 'Move-out, post-construction, recurring cleaning',  href: '/services/facilities-maintenance-austin-tx' },
  { icon: 'toolbox',  name: 'Handyman & Repairs',       note: 'The punch list you keep putting off',     href: '/services/handyman-services-leander-tx' },
  { icon: 'deck',     name: 'Patios & Decks',           note: 'New builds and repairs',                  href: '/services/deck-patio-builder-leander-tx' },
  { icon: 'toolbox',  name: 'Built-Ins & Carpentry',    note: 'Media walls, shelving, trim, doors',      href: '/services/built-ins-carpentry-leander-tx' },
  { icon: 'bolt',     name: 'Lighting & EV Chargers',   note: 'Fixtures, chandeliers, Tesla chargers',   href: '/services/electrical-lighting-leander-tx' },
  { icon: 'sprayer',  name: 'Pressure Washing',         note: 'Driveways, siding, decks, commercial lots', href: '/services/pressure-washing-leander-tx' },
  { icon: 'tree',     name: 'Tree Removal & Trimming',  note: 'Removals, pruning, stumps, storm cleanup', href: '/tree-removal-leander-tx' },
];

const AREAS = ['Austin','Leander','Cedar Park','Georgetown','Round Rock','Liberty Hill','Pflugerville','Hutto','Taylor','Lakeway','Manor','Jarrell','Elgin','Bee Cave','Lago Vista','Jonestown','West Lake Hills','Brushy Creek','Jollyville','Anderson Mill','Hudson Bend','Del Valle','Florence','Granger','Bartlett','Thrall','Serenada','Rollingwood','San Leanna','Coupland','Weir'];

const allServices = SERVICES.map((sv) => sv.name);

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': 'https://joefsanches.com/#sanchesgroup',
  name: 'Sanches Group',
  alternateName: ['Joe Sanches LLC'],
  slogan: 'One call. Any job. Handled.',
  url: 'https://joefsanches.com',
  telephone: '+1-512-663-8867',
  email: 'hello@joefsanches.com',
  // Google wants a wide image here, not the square mark; logo stays square.
  image: 'https://joefsanches.com/og-image.jpg',
  logo: 'https://joefsanches.com/logo.png',
  priceRange: '$$',
  founder: { '@type': 'Person', name: 'Joe Sanches' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Leander',
    addressRegion: 'TX',
    postalCode: '78641',
    addressCountry: 'US',
  },
  /* Tying the site to the Google Business Profile and the social accounts is
     how Google works out that this website and that listing are the same
     business. For a local contractor the listing is where most of the calls
     come from, so the connection is worth making explicit rather than leaving
     Google to infer it from a matching phone number. */
  sameAs: [
    'https://g.page/r/CS5gIVIj8I-AEBE',
    'https://www.facebook.com/joefsanches',
    'https://www.linkedin.com/in/joefsanches',
  ],
  /* Leander, TX. The business has no storefront to show, but a coordinate
     still helps Google place "near me" searches against the service area. */
  geo: { '@type': 'GeoCoordinates', latitude: 30.5788, longitude: -97.8531 },
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: { '@type': 'GeoCoordinates', latitude: 30.5788, longitude: -97.8531 },
    geoRadius: '64000',
  },
  areaServed: AREAS.filter((a) => a !== 'Statewide (Gov)').map((name) => ({ '@type': 'City', name: `${name}, TX` })),
  knowsAbout: allServices,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Flooring, remodeling, plumbing, drywall, construction, repair and maintenance services',
    itemListElement: allServices.map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
};

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setI(DOES.length - 1); return undefined; }
    const t = setInterval(() => {
      setI((n) => {
        // Land on the last word and stay there: it is the sentence's point.
        if (n >= DOES.length - 1) { clearInterval(t); return n; }
        return n + 1;
      });
    }, 880);
    return () => clearInterval(t);
  }, []);
  const word = DOES[i];
  const fit = word.length > 17 ? ' long' : word.length > 13 ? ' mid' : '';
  return (
    <span className="slot">
      <span className={`word${fit}`} key={i}>{word}</span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Sanches Group — One Call. Any Job. Handled. | Central Texas</title>
        <meta name="description" content="Flooring, remodeling, plumbing and sewer lines, drywall and more across Travis and Williamson County. One call, a written price, and a crew that handles it. Free estimates: 512-663-8867." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://joefsanches.com" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sanches Group — One Call. Any Job. Handled. | Central Texas" />
        <meta property="og:description" content="Flooring, remodels, plumbing, drywall and the jobs nobody else wants to figure out, across Travis and Williamson County. One call, one name on every job." />
        <meta property="og:url" content="https://joefsanches.com" />
        <meta property="og:image" content="https://joefsanches.com/og-image.jpg" />
        {/* Without these, the homepage shared on X or in any app that reads
            Twitter cards came through as a bare link. */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sanches Group — One Call. Any Job. Handled. | Central Texas" />
        <meta name="twitter:description" content="Flooring, remodels, plumbing, drywall and the jobs nobody else wants to figure out, across Travis and Williamson County. One call, one name on every job." />
        <meta name="twitter:image" content="https://joefsanches.com/og-image.jpg" />
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </Head>

      {/* NAV — kept to the two things a visitor came for: the services and a
          way to ask for a price. */}
      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-logo" href="#top">
            <img src="/logo.png" alt="" width="44" height="44" />
            <b>Sanches Group</b>
          </a>
          <ul className="nav-links">
            <li className="nav-text"><a href="#services">Services</a></li>
            <li className="nav-text"><a href="/work">Our Work</a></li>
            <li className="nav-text"><a href="/pros">Meet the Pros</a></li>
            <li className="nav-text nav-phone"><a href="tel:5126638867">512-663-8867</a></li>
            <li><a href="#contact" className="nav-call">Free Estimate</a></li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section className="home-hero" id="top">
        <span className="hero-skyline" aria-hidden="true" />
        <div className="hero-inner">
          <img className="hero-thinker" src="/thinking-man-chess.svg" alt="A strategist thinking over a chess board, blueprints and house plans beside the board" width="2352" height="1008" />
          <span className="hero-eyebrow">Central Texas · Travis County and Williamson County</span>
          <h1>
            <span className="sr">Sanches Group — One call. Any job. Handled. Flooring, remodels, plumbing, drywall and more across Travis and Williamson County.</span>
            <span aria-hidden="true">
              <span className="lede">One call.</span>
              <span className="slot"><span className="word mid">Any job. Handled.</span></span>
            </span>
          </h1>
          <p className="hero-tag">The Sanches Group. <em>We treat your money like our own.</em></p>
          <p className="hero-sub">
            <strong>Flooring, remodels, plumbing, drywall, and the jobs nobody else wants
            to figure out.</strong> Joe and his crew work for homeowners, property managers,
            and builders across Travis and Williamson County. Hand us a problem and we find
            a way to get it done.
          </p>
          <div className="hero-ctas">
            <a href="tel:5126638867" className="btn-gold">Call or Text 512-663-8867</a>
            <a href="#contact" className="btn-outline">Get a Free Estimate</a>
          </div>
          <div className="hero-trust">
            <span>Free Written Estimates</span>
            <span>Veteran-Owned · Texas HUB Certified</span>
            <span>Crews Across Central Texas</span>
          </div>
        </div>
      </section>

      {/* PROOF STRIP — the customers named in plain text, right under the hero.
          Names only, per Joe's approval on Dec 12, 2026: no client logos. */}
      <section className="sec">
        <div className="w">
          <span className="eyebrow">Proof</span>
          <h2 className="title">Who we do work for</h2>
          <div className="areas" style={{ marginTop: '6px' }}>
            <span className="area">City of Georgetown</span>
            <span className="area">Texas Workforce Commission</span>
            <span className="area">Homeowners across Travis and Williamson County</span>
            <span className="area">Property managers, builders, and general contractors</span>
          </div>
          <p className="lead" style={{ marginTop: '26px' }}>
            Sanches Group was awarded water line replacement work by the City of Georgetown,
            and recently completed work for the Texas Workforce Commission. The same crews
            and the same standard run your house, your rentals, or your job site.
          </p>
          <p className="lead">
            <strong>We do cool stuff.</strong>
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec alt" id="services">
        <div className="w">
          <span className="eyebrow">Services</span>
          <h2 className="title">What do you need done?</h2>
          <p className="lead">
            Pick a service, or skip the list and send the whole problem. One request covers
            it, even if the list has five different trades on it.
          </p>
          <div className="svc-grid">
            {SERVICES.map((sv) => (
              <a className="svc-tile" href={sv.href} key={sv.name}>
                <ToolIcon name={sv.icon} size={34} className="svc-tile-icon" />
                <strong>{sv.name}</strong>
                <span>{sv.note}</span>
              </a>
            ))}
          </div>
          <div className="anything">
            <h3>Not on the list? Ask anyway.</h3>
            <p>
              Tree work, decks and patios, built-ins, pressure washing, hauling, and the
              punch list you keep putting off. If it is on the property, ask. That grid is
              what people ask for most, not the limit of what we do.
            </p>
            <p>
              And when it genuinely is not ours, you get a straight answer the same day and
              the name of someone who does it properly. That is worth more to you than a
              maybe, and it costs us nothing to be honest about.
            </p>
          </div>

          <ol className="how">
            <li><b>1</b><div><strong>Tell Joe what you need</strong><p>Call or text 512-663-8867, or send the estimate form with photos. Two minutes. Photos get you a real range before anyone drives out.</p></div></li>
            <li><b>2</b><div><strong>Get a written price</strong><p>A written scope and price before work starts, usually the same day, with no obligation. If part of the job needs a licensed trade, the estimate names that split up front.</p></div></li>
            <li><b>3</b><div><strong>The right crew shows up</strong><p>Joe puts the crew he trusts on it and runs the job himself: materials ordered, trades sequenced, schedule in writing.</p></div></li>
            <li><b>4</b><div><strong>Walk it and sign off</strong><p>We walk the finished work with you and close the punch list before the final invoice. Joe and his crew answer for it from the first call to the last item.</p></div></li>
          </ol>
          <p className="cap-foot">
            Sanches Group manages your project start to finish. Licensed trades are handled
            by our licensed partners — one call, one name owns the result.
          </p>
          <p className="cap-foot">
            Need one specific trade? <a href="/pros">Meet the pros</a> — garage doors,
            electrical, plumbing, HVAC, painting, drywall and cleaning, dispatched
            through Sanches Group.
          </p>
        </div>
      </section>

      {/* FREE ESTIMATE */}
      <section className="sec estimate" id="contact">
        <div className="w">
          <div className="estimate-head">
            <h2 className="estimate-title">Tell Joe what the property needs.</h2>
            <p className="estimate-sub">
              Free estimate. Add photos in the form. You&apos;ll usually hear back the same day.
            </p>
          </div>
          <div className="lead-form-wrap">
            <JobberForm />
          </div>
        </div>
      </section>

      {/* HOW WE OPERATE — this used to be a personal résumé ("Three careers.
          One trade.") under the owner's byline. It is now a set of operating
          rules, with the same biography underneath them as evidence rather
          than as the subject. A property owner is afraid of four things:
          being overcharged, shoddy work, cheap materials, and the contractor
          vanishing. Rules answer all four; a CV answers none of them. */}
      <section className="sec">
        <div className="w name-grid">
          <div>
            <span className="eyebrow">How we operate</span>
            <h2 className="title">Five rules we <em>don&rsquo;t break.</em></h2>
            <p className="lead">
              Most of what goes wrong on a job site goes wrong for the same handful of
              reasons, every time. These are the ones we refuse to repeat.
            </p>
            <p className="lead">
              <strong>Every job has an end state.</strong> A written scope and a date it is
              finished, agreed before anyone picks up a tool. Jobs drag because nobody ever
              defined done.
            </p>
            <p className="lead">
              <strong>Logistics is the job.</strong> Anyone can swing a hammer. The gap
              between a three-day job and a three-week one is whether the material was
              ordered, the lead times were checked, and the trades were sequenced so nobody
              is waiting on anybody. That is the part we are actually good at.
            </p>
            <p className="lead">
              <strong>Procedure, written down.</strong> What was done, by whom, on what day.
              You should never have to take our word for what happened on your property
              while you were at work.
            </p>
            <p className="lead">
              <strong>One name owns the outcome.</strong> Whoever runs your job answers for
              it from the first walkthrough to the last item signed off &mdash; not a
              salesperson at the start and a voicemail box afterwards.
            </p>
            <p className="lead">
              <strong>We say no out loud.</strong> A crew that takes everything is good at
              nothing. If a job is not ours you hear it the same day, with a name to call
              instead. That answer is worth more to you than a maybe.
            </p>
          </div>
          <ul className="does-list why-list" aria-label="Where these rules come from">
            <li>
              <ToolIcon name="hardhat" size={30} className="di" />
              <p><b>A framing family</b><span>Sanches crews framed houses in this state before this company existed.</span></p>
            </li>
            <li>
              <ToolIcon name="shield" size={30} className="di" />
              <p><b>Five years, aviation maintenance</b><span>Where &ldquo;document it and never skip a step&rdquo; stops being a slogan.</span></p>
            </li>
            <li>
              <ToolIcon name="planks" size={30} className="di" />
              <p><b>A decade moving product</b><span>Lead times, landed cost, and which brands quietly fail in year three.</span></p>
            </li>
            <li>
              <ToolIcon name="toolbox" size={30} className="di" />
              <p><b>A bench, not a body shop</b><span>Trades we have worked with for years, not whoever answered the phone.</span></p>
            </li>
          </ul>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="sec" id="clients">
        <div className="w">
          <span className="eyebrow">Who we work for</span>
          <h2 className="title">Homeowners, and the businesses that run property.</h2>
          <p className="lead">
            The same crews and the same standard for a single backyard tree or a portfolio of
            buildings.
          </p>
          <div className="who">
            <div className="who-item">
              <strong>Homeowners</strong>
              <p>Tree work, remodels, repairs, paint, flooring, decks, and the punch list you&apos;ve been putting off.</p>
            </div>
            <div className="who-item b2b">
              <strong>Landscape companies &amp; GCs</strong>
              <p>Crews for tree removal, grounds, drywall, paint and finish work. We work under your name on your job and never go around you to your client.</p>
            </div>
            <div className="who-item b2b">
              <strong>Property managers &amp; HOAs</strong>
              <p>Make-readies, unit turns, common-area trees and grounds, and recurring maintenance. We&apos;re your vendor and never compete for your owners.</p>
            </div>
            <div className="who-item">
              <strong>Commercial owners</strong>
              <p>Build-outs, facilities maintenance, janitorial, pressure washing and scheduled upkeep for offices and retail.</p>
            </div>
            <div className="who-item">
              <strong>Builders</strong>
              <p>Lot and brush clearing, drywall, paint, punch-out and warranty callbacks, staffed to your schedule.</p>
            </div>
            <div className="who-item">
              <strong>Government agencies</strong>
              <p>Texas HUB certified, SDVOSB, SAM.gov active. Solicitations, spot purchases and HUB subcontracting plans.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GOVERNMENT / CREDENTIALS */}
      <section className="sec alt" id="government">
        <div className="w">
          <span className="eyebrow">Certifications</span>
          <h2 className="title">Certified. Registered. Ready to perform.</h2>
          <p className="lead">
            All certifications are current and independently verifiable. We take federal, state
            and municipal work across Central Texas. Spot purchases under $25,000 can be
            direct-awarded with no formal solicitation.
          </p>
          <div className="specs">
            <div className="spec"><span className="spec-val">TX HUB</span><span className="spec-label">VetHUB Certified</span></div>
            <div className="spec"><span className="spec-val">SDVOSB</span><span className="spec-label">Service-Disabled Vet</span></div>
            <div className="spec"><span className="spec-val">SAM.gov</span><span className="spec-label">Active Federal Reg.</span></div>
            <div className="spec"><span className="spec-val">21829543</span><span className="spec-label">Texas B2G VID</span></div>
            <div className="spec"><span className="spec-val">Gen. Contractor</span><span className="spec-label">Construction &amp; Remodeling</span></div>
            <div className="spec"><span className="spec-val">CMBL</span><span className="spec-label">TX Master Bidders List</span></div>
          </div>
          <div className="band-links">
            <a href="/credentials">What these mean &amp; how to verify →</a>
            <a href="/government">NAICS &amp; NIGP codes →</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec" id="about">
        <div className="w">
          <div className="about-grid">
            <div>
              <img src="/joe.jpg" alt="Joe Sanches, who runs Sanches Group" className="about-img" width="760" height="872" loading="lazy" />
            </div>
            <div>
              <span className="eyebrow">About</span>
              <h2 className="title">Capability Statement</h2>
              <span className="about-role">Joe Sanches LLC · Sanches Group · Central Texas</span>
              <p className="about-bio">
                Joe Sanches LLC (Sanches Group) is a service-disabled veteran-owned company
                based in Leander, Texas, serving Travis County and Williamson County. The
                company is a one-stop shop for facility maintenance and interior trades:
                flooring, remodeling and renovation, drywall, painting, tile and interior
                finishes, unit turns and make-readies, final cleaning, landscaping, and
                light demolition. Licensed trade work is covered through licensed partners:
                plumbing and sewer work through licensed plumbing partners, and HVAC and
                electrical through licensed partner crews.
              </p>
              <p className="about-bio">
                <strong>Who we serve:</strong> homeowners, property managers and apartment
                portfolios, builders and general contractors, and government and
                institutional buyers. <strong>Past performance:</strong> water line
                replacement work awarded by the City of Georgetown. A plumbing project
                (grease trap replacement) recently completed for the Texas Workforce
                Commission. Ongoing maintenance, unit turns, and rehab work across apartment
                communities and property management portfolios, including Greystar-managed
                properties.
              </p>
              <p className="about-bio">
                Joe Sanches, principal, is a U.S. Marine Corps veteran. Joe and his crew run
                every job the same way: a written scope, the right hands on each trade, and
                follow-through until the punch list is closed. Odd jobs, stacked jobs, and
                jobs other crews passed on are normal work here. Service in English and
                Spanish.
              </p>
              <div className="creds">
                <span className="cred">Texas HUB · VetHUB</span>
                <span className="cred">SDVOSB Certified</span>
                <span className="cred">SAM.gov Active</span>
                <span className="cred">Texas CMBL Vendor</span>
                <span className="cred">NAICS 238110 · 238210 · 236220</span>
                <span className="cred">English &amp; Spanish</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href="tel:5126638867" className="btn-gold">Call 512-663-8867</a>
                <a href="mailto:hello@joefsanches.com" className="btn-outline">hello@joefsanches.com</a>
              </div>
              <p className="about-bio" style={{ marginTop: '18px' }}>
                <a href="/about">More about Sanches Group →</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REAL ESTATE DIVISION */}
      <section className="sec alt" id="real-estate">
        <div className="w">
          <span className="eyebrow">Also from Sanches Group</span>
          <div className="re-card">
            <ToolIcon name="home" size={56} className="re-icon" />
            <div>
              <h3>Joe sells homes, too.</h3>
              <p>
                Joe is a licensed Texas real estate agent. That helps homeowners who are getting
                a house ready to list, or fixing what the inspection found after they buy. One
                trusted name covers the repairs and the transaction.
              </p>
              <p className="re-fine">
                Real estate is a separate division with its own clients. Work we do for trade,
                commercial and property-management customers is never used to source listings.
              </p>
            </div>
            <a href="/realtor" className="btn-outline">Real Estate →</a>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="sec">
        <div className="w">
          <span className="eyebrow">Service Area</span>
          <h2 className="title">All of Central Texas. Both counties.</h2>
          <p className="lead">
            Homeowners, property managers, and builders across Travis County and Williamson
            County. If your city is on this list, we run work there.
          </p>
          <div className="areas">
            {AREAS.map((a) => <span key={a} className="area">{a}</span>)}
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="sec alt" id="reach">
        <div className="w">
          <span className="eyebrow">Contact</span>
          <h2 className="title">Whatever it is, start with one call.</h2>
          <p className="lead">
            Flooring, a remodel, a sewer line, or a list you cannot even name yet. Text a
            photo of the problem to 512-663-8867 and get a straight answer: what it takes,
            what it costs, and when it can start.
          </p>
          <div className="contact-grid">
            <div>
              <div className="c-item">
                <span className="c-label">Phone / Text</span>
                <div className="c-val"><a href="tel:5126638867">512-663-8867</a></div>
              </div>
              <div className="c-item">
                <span className="c-label">Email</span>
                <div className="c-val"><a href="mailto:hello@joefsanches.com">hello@joefsanches.com</a></div>
              </div>
              <div className="c-item">
                <span className="c-label">Based In</span>
                <div className="c-val">Leander, Texas</div>
              </div>
              <div className="c-item">
                <span className="c-label">B2G Vendor ID · Federal EIN</span>
                <div className="c-val">21829543 · 39-4911899</div>
              </div>
            </div>
            <div>
              <div className="inq gold">
                <h4>Subcontract &amp; vendor partnerships</h4>
                <p>Landscape companies, GCs, builders and property managers: crews for trees, grounds, finish work and turns, on one invoice.</p>
                <a href="mailto:hello@joefsanches.com?subject=Subcontract%20%2F%20Vendor%20Partnership%20%E2%80%94%20Sanches%20Group&body=Company%3A%0AType%20of%20work%3A%0ALocation(s)%3A%0AStart%20date%20%2F%20frequency%3A%0A" className="inq-btn">Discuss a Contract →</a>
              </div>
              <div className="inq">
                <h4>Government &amp; Municipal</h4>
                <p>Solicitations, capability statements, teaming, HUB subcontracting plans or spot purchase quotes.</p>
                <a href="mailto:hello@joefsanches.com?subject=Government%20Contracting%20Inquiry%20%E2%80%94%20Sanches%20Group&body=Agency%2FOrganization%3A%0AContract%20type%3A%0ANAICS%2FNIGP%20Code(s)%3A%0AScope%3A%0A" className="inq-btn">Send Inquiry →</a>
              </div>
              <div className="inq">
                <h4>Homeowners</h4>
                <p>Trees, remodels, repairs, paint, flooring, decks and everything in between.</p>
                <a href="#contact" className="inq-btn">Get a Free Estimate →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <div className="compliance">
        <div className="compliance-inner">
          <span className="compliance-eyebrow">Disclosures &amp; Compliance</span>
          <div className="compliance-grid">
            <div className="compliance-block">
              <span className="compliance-block-label">Licensed Trade Work</span>
              <p>Sanches Group manages your project start to finish. Licensed trades are handled by our licensed partners — one call, one name owns the result. General construction, remodeling, finish trades and tree work are managed by Sanches Group and performed by our crews and vetted partners.</p>
            </div>
            <div className="compliance-block">
              <span className="compliance-block-label">Spot Purchase Availability</span>
              <p>Immediately available for state and municipal spot purchases under $25,000: janitorial (NIGP 910-39), pressure washing (NIGP 968-94), painting (NIGP 910-54), flooring (NIGP 910-25), window washing (NIGP 910-81) and grounds maintenance (NIGP 98852). No formal solicitation required. Direct award eligible. B2G VID: 21829543.</p>
            </div>
            <div className="compliance-block">
              <span className="compliance-block-label">Vendor Non-Solicitation</span>
              <p>Sanches Group works as an outside vendor or subcontractor for property management, landscape and general contracting clients. We will never solicit their customers or portfolio owners, pursue their contracts, or use their work to source real estate business.</p>
            </div>
            <div className="compliance-block">
              <span className="compliance-block-label">Real Estate</span>
              <p>Joe Sanches is a licensed Texas real estate sales agent. Real estate services are offered through his sponsoring broker and are separate from Sanches Group&apos;s contracting services. <a href="https://www.trec.texas.gov/forms/consumer-protection-notice" target="_blank" rel="noopener noreferrer">Texas Real Estate Commission Consumer Protection Notice</a>.</p>
            </div>
            <div className="compliance-block">
              <span className="compliance-block-label">Entity Information</span>
              <p>Joe Sanches LLC · DBA Sanches Group · Leander, Texas · EIN: 39-4911899 · B2G VID: 21829543 · Formed October 13, 2025 · State of Texas. 100% service-disabled veteran-owned.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <img src="/logo.png" alt="Sanches Group" className="mark" width="64" height="64" />
        <div className="foot-nav">
          <a href="/work">Recent Work</a>
          <a href="/pros">Meet the Pros</a>
          <a href="/guides">Guides</a>
          <a href="/tree-removal-leander-tx">Tree Service</a>
          <a href="#services">Services</a>
          <a href="/credentials">Credentials</a>
          <a href="/government">Government</a>
          <a href="#contact">Free Estimate</a>
          <a href="/realtor">Real Estate</a>
        </div>
        <p>© {new Date().getFullYear()} Joe Sanches LLC · Sanches Group · Leander, Texas</p>
        <p>512-663-8867 · <a href="mailto:hello@joefsanches.com">hello@joefsanches.com</a></p>
        <p>Service-Disabled Veteran-Owned · Texas HUB Certified · SDVOSB · SAM.gov Active</p>
        <img
          src="https://comptroller.texas.gov/purchasing/images/vethub-certified-logo-2025.svg"
          alt="Texas Veteran-Owned Business Certified"
          className="hub-logo-footer"
          loading="lazy"
        />
      </footer>
    </>
  );
}

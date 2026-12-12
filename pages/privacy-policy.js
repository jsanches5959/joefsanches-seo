import Head from 'next/head';
import Link from 'next/link';
import { breadcrumbSchema } from '../lib/breadcrumbs';

const baseUrl = 'https://joefsanches.com';

/* The privacy policy AdSense requires, written in the same plain language as
   the approved policy draft (Dec 12, 2026). The Google advertising-cookie
   disclosure and the two opt-out routes (Google Ads Settings and
   aboutads.info) are the load-bearing lines — do not paraphrase them away. */

const SECTIONS = [
  {
    h: 'Who we are',
    body: [
      'This website, joefsanches.com, is operated by Joe Sanches LLC, doing business as Sanches Group, based in Leander, Texas. If you have a question about this policy or about information you have shared with us, email hello@joefsanches.com or call or text 512-663-8867.',
    ],
  },
  {
    h: 'Information we collect',
    body: [
      'Information you give us. When you contact us through this site, call, text, or email us, we receive the details you share: your name, phone number, email address, and the contents of your message, including, for real estate or project inquiries, the property address and a description of what you need.',
      'Basic technical information. Like most websites, this site receives basic technical data when you visit: your browser and device type, the pages you viewed, and when you viewed them. Some of this comes through the cookies and advertising tools described below.',
    ],
  },
  {
    h: 'How we use it',
    body: [
      'We use the information you share to respond to your inquiry, provide the services you ask about, follow up about work in progress, and run the business day to day. We use technical information to operate this website and improve it. We do not use your information for purposes unrelated to running this business.',
    ],
  },
  {
    h: 'How we share information',
    body: [
      'We do not sell your personal information. We share information only in these cases:',
    ],
    list: [
      'Service providers we need to run the business — for example, scheduling, invoicing, and client-management tools such as Jobber — and only the information they need to do that work.',
      'Legal requirements — when the law, a court order, or protecting our rights and safety requires it.',
    ],
  },
  {
    h: 'Data security and retention',
    body: [
      'We keep contact and client information for as long as we need it to run the business and to meet legal and tax record requirements, and we take reasonable steps to protect it. No method of sending or storing information is completely secure, so we cannot promise absolute security — but your information stays with us and the service providers named above, and nowhere else.',
    ],
  },
  {
    h: "Children's privacy",
    body: [
      'This website is written for homeowners and business clients and is not directed at children under 13. We do not knowingly collect information from children under 13.',
    ],
  },
  {
    h: 'Changes to this policy',
    body: [
      'If we change this policy, we will post the updated version on this page and update the effective date at the top. The version posted here is always the current one.',
      'Questions about anything on this page: hello@joefsanches.com or 512-663-8867.',
    ],
  },
];

export default function PrivacyPolicy() {
  const url = `${baseUrl}/privacy-policy`;
  return (
    <>
      <Head>
        <title>Privacy Policy — Joe Sanches | Sanches Group</title>
        <meta
          name="description"
          content="Privacy policy for joefsanches.com (Joe Sanches LLC, Sanches Group, Leander, TX): what information this website collects, how it is used, cookies and advertising, and how to reach us. Call 512-663-8867."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Privacy Policy — Sanches Group" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy Policy — Sanches Group" />
        <meta name="twitter:image" content={`${baseUrl}/og-image.jpg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema([{ name: 'Privacy Policy' }])),
          }}
        />
      </Head>

      <div className="pp">
        <nav className="pp-nav">
          <Link href="/" className="pp-brand">
            <img src="/logo.png" alt="Sanches Group" width="44" height="44" />
            <span>Sanches Group</span>
          </Link>
          <a href="tel:5126638867" className="pp-call">512-663-8867</a>
        </nav>

        <header className="pp-hero">
          <p className="pp-crumb"><Link href="/">Home</Link> <span>/</span> Privacy Policy</p>
          <h1>Privacy Policy</h1>
          <p className="pp-intro">
            <strong>Effective December 12, 2026.</strong> This page explains, in plain
            language, what information this website collects, why we collect it, and what
            happens to it. The short version: we collect what we need to answer you and do
            the work, we do not sell it, and you can ask us about it any time.
          </p>
        </header>

        <main className="pp-body">
          {SECTIONS.map((s) => (
            <section key={s.h} className="pp-sec">
              <h2>{s.h}</h2>
              {s.body.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
              {s.list ? (
                <ul className="pp-list">
                  {s.list.map((item) => <li key={item.slice(0, 32)}>{item}</li>)}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="pp-sec">
            <h2>Cookies and advertising</h2>
            <p>
              This site may use cookies, small files stored in your browser, to run the
              site, understand how visitors use it, and support advertising.
            </p>
            <p>
              Third-party vendors, including Google, use cookies to serve ads based on a
              visitor&rsquo;s prior visits to this website or other websites. Google&rsquo;s
              use of advertising cookies enables it and its partners to serve ads to
              visitors based on their visits to this site and other sites on the Internet.
            </p>
            <p>
              You can opt out of personalized advertising by visiting{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>,
              or by visiting{' '}
              <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
              You can also block or delete cookies in your browser settings; this site will
              still work, though some features may not.
            </p>
          </section>
        </main>

        <footer className="pp-foot">
          <p>Sanches Group · Joe Sanches LLC · Leander, Texas</p>
          <p>512-663-8867 · hello@joefsanches.com</p>
          <p><Link href="/">Back to the homepage →</Link></p>
        </footer>
      </div>

      <style jsx global>{`
        :root {
          --p-black:#faf8f3; --p-card:#ffffff; --p-gold:#c8a84b; --p-white:#16180f;
          --p-text:#363a2f; --p-muted:#5f6455; --p-gb:rgba(200,168,75,.5);
          --p-div:rgba(22,24,15,.10); --p-gold-ink:#7d6318;
        }
        body { margin:0; background:var(--p-black); color:var(--p-text);
          font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',sans-serif;
          line-height:1.7; }
        .pp a { color:var(--p-gold-ink); text-decoration:none; }
        .pp-nav { position:sticky; top:0; z-index:50; display:flex; align-items:center;
          justify-content:space-between; padding:14px 24px; background:rgba(250,248,243,.95);
          backdrop-filter:blur(16px); border-bottom:1px solid var(--p-gb); }
        .pp-brand { display:flex; align-items:center; gap:12px; color:var(--p-white)!important;
          font-weight:900; letter-spacing:1px; text-transform:uppercase; font-size:14px; }
        .pp-brand img { height:42px; }
        .pp-call { background:var(--p-gold); color:var(--p-white)!important; padding:9px 18px;
          border-radius:4px; font-weight:900; font-size:13px; }
        .pp-hero { max-width:780px; margin:0 auto; padding:56px 24px 10px; }
        .pp-crumb { font-size:12px; color:var(--p-muted); margin:0 0 18px;
          text-transform:uppercase; letter-spacing:1.5px; }
        .pp-crumb span { opacity:.5; margin:0 6px; }
        .pp-hero h1 { font-size:44px; line-height:1.1; font-weight:900; color:var(--p-white);
          letter-spacing:-1.2px; margin:0 0 20px; }
        .pp-intro { font-size:17px; margin:0; }
        .pp-body { max-width:780px; margin:0 auto; padding:0 24px 60px; }
        .pp-sec { padding:26px 0 4px; border-top:1px solid var(--p-div); margin-top:26px; }
        .pp-sec h2 { font-size:24px; font-weight:900; color:var(--p-white);
          letter-spacing:-.5px; margin:0 0 12px; line-height:1.2; }
        .pp-sec p { margin:0 0 12px; font-size:16px; }
        .pp-list { margin:0 0 12px; padding-left:20px; }
        .pp-list li { margin-bottom:9px; font-size:16px; }
        .pp-foot { background:#14160f; border-top:3px solid var(--p-gold); padding:32px 24px; text-align:center;
          font-size:14px; color:#c9cdbf; }
        .pp-foot a { color:#e8cd77 !important; }
        .pp-foot p { margin:0 0 8px; }
        @media (max-width:640px){
          .pp-hero h1 { font-size:31px; }
          .pp-sec h2 { font-size:21px; }
        }
      `}</style>
    </>
  );
}

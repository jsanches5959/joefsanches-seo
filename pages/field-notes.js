import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Head from 'next/head';
import Link from 'next/link';
import { breadcrumbSchema } from '../lib/breadcrumbs';

const baseUrl = 'https://joefsanches.com';

export async function getStaticProps() {
  const dir = path.join(process.cwd(), 'content/posts');
  const notes = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.replace(/\.md$/, '');
      const { data } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        category: data.category || '',
        date: data.date ? new Date(data.date).toISOString() : null,
      };
    })
    .filter((p) => p.category === 'field-notes')
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return { props: { notes } };
}

export default function FieldNotes({ notes }) {
  const url = `${baseUrl}/field-notes`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url,
    name: 'Field Notes — by Joe Sanches',
    author: { '@type': 'Person', name: 'Joe Sanches' },
  };
  return (
    <>
      <Head>
        <title>Field Notes — by Joe Sanches | Leander, TX</title>
        <meta name="description" content="Field Notes is Joe Sanches' journal made public one thought at a time: running businesses he does not own, raising four kids in Leander, and capturing thoughts before they capture him." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Field Notes — by Joe Sanches" />
        <meta property="og:description" content="One man. Many arenas. One code. Field Notes from an operator in Leander, Texas." />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Field Notes' }])) }} />
      </Head>
      <div className="fn">
        <nav className="fn-nav">
          <Link href="/" className="fn-brand"><span>Joe Sanches</span></Link>
          <a href="tel:5126638867" className="fn-call">512-663-8867</a>
        </nav>
        <header className="fn-hero">
          <p className="fn-crumb"><Link href="/">Home</Link> <span>/</span> Field Notes</p>
          <h1>Field Notes</h1>
          <p className="fn-intro">I run businesses I don&apos;t own, raise a family I&apos;d die for, and write down what it costs to do both well. This is my journal, made public one thought at a time. Sanches Group is one business under my name. This is the name.</p>
        </header>
        <main className="fn-body">
          {notes.length === 0 ? (
            <p>The first note is on its way.</p>
          ) : (
            notes.map((n) => (
              <article key={n.slug} className="fn-card">
                <h2><Link href={`/posts/${n.slug}`}>{n.title}</Link></h2>
                <p>{n.description}</p>
                <Link href={`/posts/${n.slug}`} className="fn-read">Read the note</Link>
              </article>
            ))
          )}
        </main>
        <footer className="fn-foot">
          <p>Joe Sanches — Leander, Texas — call or text <a href="tel:5126638867">512-663-8867</a></p>
        </footer>
      </div>
      <style jsx global>{`
        .fn { --fn-gold:#b98a1c; font-family: Georgia, 'Times New Roman', serif; color:#1c1e16; background:#faf8f2; min-height:100vh; }
        .fn-nav { position:sticky; top:0; z-index:50; display:flex; align-items:center; justify-content:space-between; background:#14160f; padding:12px 24px; }
        .fn-brand span { color:#f2ead2; font-size:19px; font-weight:700; }
        .fn-call { color:#e8cd77; font-weight:700; text-decoration:none; }
        .fn-hero { max-width:760px; margin:0 auto; padding:48px 24px 8px; }
        .fn-crumb { font-size:13px; color:#6b6f5e; }
        .fn-crumb a { color:#6b6f5e; }
        .fn-hero h1 { font-size:42px; margin:10px 0 14px; }
        .fn-intro { font-size:19px; line-height:1.6; color:#33362a; }
        .fn-body { max-width:760px; margin:0 auto; padding:16px 24px 48px; }
        .fn-card { background:#fff; border:1px solid #e3ddc9; border-top:3px solid var(--fn-gold); border-radius:8px; padding:22px; margin-bottom:20px; }
        .fn-card h2 { font-size:24px; margin:0 0 10px; }
        .fn-card h2 a { color:#1c1e16; text-decoration:none; }
        .fn-card p { line-height:1.6; color:#33362a; }
        .fn-read { font-weight:700; color:#8a6d14; }
        .fn-foot { background:#14160f; padding:28px 24px; text-align:center; font-size:14px; color:#c9cdbf; }
        .fn-foot a { color:#e8cd77; }
        @media (max-width:640px){ .fn-hero h1 { font-size:32px; } }
      `}</style>
    </>
  );
}

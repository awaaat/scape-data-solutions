import SEO from '../SEO/SEO';
import { buildServiceSchema } from '../../utils/serviceSchema';
import { orderUrl } from '../OrderPush/orderLinks';

const RELATED = [["dissertation-statistics-help","Dissertation Statistics Help"],["stata-assignment-help","Stata Assignment Help"],["pls-sem-analysis","PLS-SEM Analysis Help (SmartPLS)"],["thesis-data-analysis","Thesis Data Analysis Help"],["spss-data-analysis","SPSS Data Analysis"],["chapter-4-analysis","Chapter 4 Analysis"]];
const wrap = { maxWidth: 760, margin: '0 auto', padding: '4rem 1.25rem', lineHeight: 1.7 };
const btn = { display: 'inline-block', padding: '.75rem 1.6rem', background: 'var(--color-text, #0a0a0a)', color: 'var(--color-bg, #fff)', textDecoration: 'none' };

export default function MoneyPage({ page }) {
  const path = '/services/' + page.slug;
  const cta = <p><a style={btn} href={orderUrl({ service: page.slug, serviceName: page.h1, medium: 'page-cta' })}>Get a free quote</a></p>;
  const list = (items) => <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
  return (
    <div style={wrap}>
      <SEO title={page.title} description={page.desc} path={path}
        schema={buildServiceSchema({ name: page.h1, description: page.desc, path })} />
      <h1>{page.h1}</h1>
      <p>{page.intro}</p>
      {cta}
      <h2>Questions we help you answer</h2>{list(page.problems)}
      <h2>What you get</h2>{list(page.gets)}
      <h2>How it works</h2>
      <ol><li>Send your brief, data and deadline.</li><li>We reply within 24 hours with scope, timeline and a fixed price.</li><li>You pay nothing until you agree.</li></ol>
      <h2>Pricing</h2>
      <p>Each project gets a fixed quote based on scope, data and deadline.</p>
      <h2>FAQ</h2>
      {page.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
      {cta}
      <h2>Related services</h2>
      <ul>{RELATED.filter(([s]) => s !== page.slug).map(([s, n]) => <li key={s}><a href={'/services/' + s}>{n}</a></li>)}</ul>
    </div>
  );
}

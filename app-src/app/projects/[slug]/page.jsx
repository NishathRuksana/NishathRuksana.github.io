import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Topo from '@/components/Topo';
import LiveMap from '@/components/LiveMap';
import { Thumb } from '@/components/Art';
import { projects } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug);
  return { title: `${p.t}, a project by Nishath Ruksana`, description: p.d };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const i = projects.findIndex(x => x.slug === slug); if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  const th = { 'calgary-transit-companion': 'transit', 'calgary-permits-explorer': 'permits', 'polyline-simplifier': 'simplify', 'book-search-and-review': 'books' }[p.slug];
  return (<>
    <header className="dark-band band !pb-[clamp(40px,5vw,72px)]">
      <Topo />
      <div className="wrap">
        <Link href="/#projects" className="inline-flex items-center gap-1 text-[#a3b4c0] hover:text-white text-[15px] mb-6"><Icon n="back" className="w-4 h-4" w={2} />All projects</Link>
        <p className="text-[13.5px] font-semibold text-[#ff8a73] mb-2">Case study, {p.w}</p>
        <h1 className="font-extrabold text-[clamp(38px,5.4vw,64px)] leading-[1.02] !tracking-[-.03em] max-w-[16em]">{p.t}</h1>
        <p className="text-lg text-[#c4d1da] max-w-[40em] mt-5">{p.d}</p>
        <div className="flex flex-wrap gap-2 mt-6">{p.s.map(x => <span key={x} className="text-[13px] font-medium border border-white/20 rounded-full px-3 py-1">{x}</span>)}</div>
        {p.links.length > 0 && <div className="flex flex-wrap gap-3 mt-7">{p.links.map(([a, h], k) => <a key={h} className={`btn ${k === 0 ? 'main' : ''}`} href={h}>{a}</a>)}</div>}
      </div>
    </header>

    <section className="band">
      <div className="wrap grid lg:grid-cols-[1fr_1.15fr] gap-[clamp(28px,5vw,72px)]">
        <div className="prose-cs">
          <h2 className="!text-[28px] mb-3">The problem</h2>
          <p>{p.problem}</p>
          <h2 className="!text-[28px] mt-10 mb-3">The approach</h2>
          <ol className="list-decimal pl-5 text-soft space-y-2 marker:text-acc marker:font-bold">{p.approach.map(a => <li key={a}>{a}</li>)}</ol>
          <h2 className="!text-[28px] mt-10 mb-3">The result</h2>
          <p>{p.result}</p>
          {p.nums && <div className="flex flex-wrap gap-x-10 gap-y-3 mt-5">{p.nums.map(([a, b]) => <div key={a}><strong className="block font-display font-extrabold text-[34px] leading-none text-acc">{a}</strong><span className="text-sm text-soft">{b}</span></div>)}</div>}
        </div>
        <div>
          {p.map ? <>
            <h2 className="!text-[28px] mb-3">{p.map === 'simplify' ? 'Try it' : 'Live map'}</h2>
            <p className="text-soft mb-4">{p.mapNote}</p>
            <LiveMap kind={p.map} days={60} height={480} />
          </> : p.img ? <>
            <h2 className="!text-[28px] mb-3">Screenshot</h2>
            <img src={p.img} alt={`Screenshot of the ${p.t} with an MQTT panel and a live reading on a map of Calgary`} className="w-full rounded-2xl border border-line" />
          </> : <div className="rounded-2xl overflow-hidden bg-night aspect-[20/9]"><Thumb k={th} /></div>}
        </div>
      </div>
    </section>

    <section className="band alt !py-12">
      <div className="wrap flex flex-wrap justify-between items-center gap-4">
        <Link href="/#projects" className="lnk">Back to all projects</Link>
        <Link href={`/projects/${next.slug}/`} className="btn main">Next: {next.t}</Link>
      </div>
    </section>
  </>);
}

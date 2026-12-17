import Link from 'next/link';
import Icon from '@/components/Icon';
import Topo from '@/components/Topo';
import Globe from '@/components/Globe';
import LiveMap from '@/components/LiveMap';
import { Thumb, FlowArt } from '@/components/Art';
import { jobs, projects, skills, flow, GH } from '@/lib/content';

function ProjectCard({ p }) {
  const th = { 'calgary-permits-explorer': 'permits', 'polyline-simplifier': 'simplify', 'book-search-and-review': 'books' }[p.slug];
  return (
    <Link href={`/projects/${p.slug}/`} className="card">
      <div className="thumb">{p.img ? <img src={p.img} alt={`Screenshot of the ${p.t}`} loading="lazy" /> : <Thumb k={th} />}</div>
      <div className="flex justify-between items-center text-sm text-soft"><span className="ic"><Icon n={p.icon} className="w-6 h-6" /></span><span>{p.w}</span></div>
      <h3>{p.t}</h3>
      <p>{p.d}</p>
      <div className="tags mt-auto pt-2">{p.s.map(x => <span key={x}>{x}</span>)}</div>
      <span className="lnk">Read the case study</span>
    </Link>
  );
}

export default function Home() {
  const feat = projects.find(p => p.featured), rest = projects.filter(p => !p.featured);
  return (<>
    <header className="dark-band hero band !pt-[clamp(40px,6vw,80px)]" id="top">
      <Topo />
      <div className="wrap grid lg:grid-cols-[1.05fr_1fr] gap-[clamp(24px,4vw,64px)] items-center">
        <div>
          <div className="flex items-center gap-[18px] flex-wrap mb-6">
            <img src="/headshot.jpg" alt="Portrait of Nishath Ruksana" width="104" height="104" className="w-[104px] h-[104px] rounded-full object-cover border-[3px] border-white shadow-[0_10px_30px_#0008]" />
            <span className="status"><b />Open to Web/GIS developer roles in Calgary</span>
          </div>
          <h1 className="font-extrabold text-[clamp(44px,6.4vw,78px)] !tracking-[-.035em] leading-none">Nishath Ruksana</h1>
          <p className="font-display font-semibold text-[clamp(20px,2.2vw,26px)] text-[#8fc8ff] mt-4 mb-4">Web/GIS Developer</p>
          <p className="text-lg text-[#c4d1da] max-w-[31em]">I build web-based geospatial applications: PostGIS databases, Python automation and REST APIs, delivered as interactive maps people can use. Master’s in Geomatics Engineering from the University of Calgary and over five years of GIS work at Tata Consultancy Services.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link className="btn main" href="#projects">View my work</Link>
            <a className="btn" href="/resume.pdf"><Icon n="down" className="w-[18px] h-[18px]" w={2} />Download resume</a>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-2.5 mt-8 pt-6 border-t border-white/10 text-[15px] text-[#a3b4c0]">
            <span className="flex items-center gap-2"><Icon n="pin" className="w-[17px] h-[17px] text-[#8fc8ff]" w={2} />Calgary, Alberta</span>
            <span className="flex items-center gap-2"><Icon n="cap" className="w-[17px] h-[17px] text-[#8fc8ff]" w={2} />MEng, University of Calgary</span>
            <span className="flex items-center gap-2"><Icon n="bag" className="w-[17px] h-[17px] text-[#8fc8ff]" w={2} />Working in GIS since 2018</span>
          </div>
        </div>
        <Globe />
      </div>
    </header>

    <section className="band" id="experience">
      <div className="wrap">
        <div className="head"><h2>Experience</h2><p>From satellite imagery at ISRO to production web GIS at TCS, then a Master’s in Calgary and independent mapping work.</p></div>
        <div>{jobs.map(j => (
          <div key={j.t} className={`item${j.now ? ' now' : ''}`}>
            <div className="date">{j.d}</div><div className="dot" />
            <div className="body"><h3>{j.t}</h3><div className="org">{j.o}</div><ul className="bul">{j.p.map(x => <li key={x}>{x}</li>)}</ul></div>
          </div>))}</div>
      </div>
    </section>

    <section className="band alt" id="projects">
      <div className="wrap">
        <div className="head"><h2>Selected projects</h2><p>Web mapping and data applications, most built on City of Calgary open data. Each has a case study with a live map or demo. <a href={GH}>See all code on GitHub</a></p></div>
        <Link href={`/projects/${feat.slug}/`} className="grid md:grid-cols-[1.1fr_1fr] bg-card border border-line rounded-[18px] overflow-hidden mb-6 hover:border-acc transition-colors">
          <div className="bg-night min-h-[300px] relative"><div className="absolute inset-0"><Thumb k="transit" /></div></div>
          <div className="p-[clamp(24px,3vw,40px)]">
            <span className="text-[13.5px] font-semibold text-hot">Featured project, {feat.w}</span>
            <h3 className="text-[clamp(24px,2.4vw,30px)] mt-2.5 mb-3">{feat.t}</h3>
            <p className="text-soft">{feat.d}</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 my-4">{feat.nums.map(([a, b]) => <div key={a}><strong className="block font-display font-extrabold text-[28px] leading-none">{a}</strong><span className="text-sm text-soft">{b}</span></div>)}</div>
            <div className="tags">{feat.s.map(x => <span key={x}>{x}</span>)}</div>
            <span className="lnk inline-block mt-4">Read the case study with a live transit map</span>
          </div>
        </Link>
        <div className="grid2 grid md:grid-cols-2 gap-6">{rest.map(p => <ProjectCard key={p.slug} p={p} />)}</div>
      </div>
    </section>

    <section className="band" id="live-map">
      <div className="wrap">
        <div className="head"><h2>Live map: Calgary building permits</h2><p>Real permits issued in the last 60 days, pulled live from the City of Calgary open data portal and clustered on the map. Click a cluster to zoom in and a dot for its details.</p></div>
        <LiveMap kind="permits" days={60} height={520} />
      </div>
    </section>

    <section className="band alt" id="workflow">
      <div className="wrap">
        <div className="head"><h2>From raw data to a web map</h2><p>The GIS workflow I’ve run at TCS, in freelance work and in my own projects.</p></div>
        <div className="flow">{flow.map(([h, d, t], i) => (
          <div className="step" key={h}><FlowArt i={i} /><h3 className="!text-[17px]">{h}</h3><p>{d}</p><div className="text-[13px] font-semibold text-acc">{t}</div></div>))}</div>
      </div>
    </section>

    <section className="band" id="skills">
      <div className="wrap">
        <div className="head"><h2>Skills</h2><p>The full path from raw spatial data to a map in the browser.</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{skills.map(([i, h, c]) => (
          <div key={h} className="border border-line rounded-2xl p-6">
            <h3 className="!text-[17px] mb-3.5 flex items-center gap-2.5"><Icon n={i} className="w-5 h-5 text-acc shrink-0" />{h}</h3>
            <div className="chips flex flex-wrap gap-2">{c.map(x => <span key={x}>{x}</span>)}</div>
          </div>))}</div>
      </div>
    </section>

    <section className="band alt" id="education">
      <div className="wrap">
        <div className="head"><h2>Education and learning</h2></div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card"><div className="flex justify-between text-sm text-soft"><span>Sep 2023 to Jun 2025</span><span>Calgary, Canada</span></div><h3>MEng, Geomatics Engineering</h3><p>University of Calgary</p></div>
          <div className="card"><div className="flex justify-between text-sm text-soft"><span>Jun 2013 to Apr 2017</span><span>India</span></div><h3>BTech, Geo-Informatics Engineering</h3><p>Andhra University College of Engineering (A)</p></div>
          <div className="card"><h3>Certifications (audited)</h3><ul className="bul"><li>Designing and Implementing a Microsoft Azure AI Solution</li><li>Designing and Implementing a Data Science Solution on Azure</li><li>AI Essentials: Building Fluency and Productivity with Modern AI Tools</li></ul></div>
          <div className="card"><h3>Workshops and community</h3><ul className="bul"><li>GEOHORIZON 2K15 (Anna University), NRSC Academia Interaction 2K16, IWISWTP 2016</li><li>Indian Red Cross Society volunteer: community outreach and active donor</li></ul></div>
        </div>
      </div>
    </section>

    <section className="band dark-band text-center" id="contact">
      <Topo />
      <div className="wrap">
        <h2 className="!text-[clamp(34px,4.6vw,54px)]">Let’s build something on the map</h2>
        <p className="text-[#c4d1da] max-w-[34em] mx-auto mt-4 text-lg">I’m looking for Web/GIS developer roles and mapping projects. The quickest way to reach me is email.</p>
        <div className="flex flex-wrap gap-3 mt-8 justify-center">
          <a className="btn main" href="mailto:nishathruksana@gmail.com">nishathruksana@gmail.com</a>
          <a className="btn" href="https://www.linkedin.com/in/nishath-ruksana-a14147148/">LinkedIn</a>
          <a className="btn" href={GH}>GitHub</a>
        </div>
      </div>
    </section>
  </>);
}

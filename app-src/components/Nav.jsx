import Link from 'next/link';
export default function Nav() {
  return (
    <nav className="site-nav">
      <div className="wrap flex items-center gap-7 min-h-16">
        <Link className="logo" href="/"><img src="/headshot.jpg" alt="" width="32" height="32" />Nishath Ruksana</Link>
        <div className="links">
          <Link href="/#experience">Experience</Link><Link href="/#projects">Projects</Link><Link href="/#live-map">Live map</Link><Link href="/#workflow">Workflow</Link><Link href="/#skills">Skills</Link>
        </div>
        <Link className="hire" href="/#contact">Contact</Link>
      </div>
    </nav>
  );
}

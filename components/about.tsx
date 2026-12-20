import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="content-page about-layout">
      <div>
        <div className="page-intro">
          <p className="eyebrow">About</p>
          <h1 className="page-heading">David Robert</h1>
          <p>Sales Operations Coordinator, software developer, data analyst and Christian music artist based in Nairobi, Kenya.</p>
        </div>
        <div className="about-copy">
          <p>I build responsive websites and interactive applications. My analytical work includes sales reporting, customer trends and forecasting.</p>
          <p>My background spans credit analysis, systems and process work, and retail operations. I bring that experience to the way I approach digital projects.</p>
          <p>Outside software and analysis, I write and produce worship music as a pianist and bassist.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/projects">Explore my work →</Link>
            <Link className="button-secondary" href="/music">Listen to music →</Link>
          </div>
        </div>
      </div>
      <Image src="/images/david-robert.jpg" alt="Portrait of David Robert" width={698} height={698} sizes="(max-width: 850px) 70vw, 30vw" className="about-portrait" />
    </div>
  );
}

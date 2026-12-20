import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} David Robert · Nairobi</p>
        <div className="footer-links">
          <Link href="/music">Music</Link>
          <a href="https://github.com/devdavidrobert">GitHub</a>
          <a href="https://www.linkedin.com/in/david-robert-ny/">LinkedIn</a>
          <a href="mailto:devdavidrobert@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

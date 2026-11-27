export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-4 px-5 pb-12 pt-6 font-mono text-xs tracking-[0.06em] text-muted md:px-10">
      <span>© 2026 Masood Akhtar Vaheed</span>
      <span>Built with Next.js</span>
      <a href="#top" className="text-muted hover:text-accent transition-colors">
        Back to top ↑
      </a>
    </footer>
  );
}

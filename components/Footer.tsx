import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-[13px] text-muted-light">
          © Flewidity Ltd. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/legal"
            className="text-[13px] text-muted-light hover:text-accent transition-colors duration-150"
          >
            Legal
          </Link>
          <a
            href="mailto:hello@flewidity.com"
            className="text-[13px] text-muted-light hover:text-accent transition-colors duration-150"
          >
            hello@flewidity.com
          </a>
        </div>
      </div>
    </footer>
  );
}

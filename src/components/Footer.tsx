import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-display font-black text-2xl tracking-[-0.03em] text-foreground mb-4">
              VANRIEL
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              High-performance media production and brand growth for athletes, entrepreneurs, and businesses. Founded by an Olympic medalist.
            </p>
          </div>

          <div>
            <p className="section-label mb-4">Pages</p>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "About", href: "/about" },
                { label: "Book a Call", href: "/book" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label mb-4">Connect</p>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <span>Atlanta, Georgia</span>
              <a href="mailto:hello@vanrielmedia.com" className="hover:text-foreground transition-colors">
                hello@vanrielmedia.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vanriel Media. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Performance is not an accident.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

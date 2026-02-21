const Footer = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-xl font-bold text-primary-foreground flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">C</span>
              </div>
              CloudSaver
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              Intelligent cloud cost optimization for modern engineering teams.
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Integrations", "API"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Resources", links: ["Documentation", "Community", "Status", "Security"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold text-primary-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-xs text-primary-foreground/40">© 2026 CloudSaver. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

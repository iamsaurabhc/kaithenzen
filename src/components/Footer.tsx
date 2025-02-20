import Image from 'next/image';

const Footer = () => {
    return (
      <footer className="bg-background border-t border-primary/5">
        <div className="container-custom py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Logo and Description */}
            <div className="md:col-span-2">
              <Image 
                src="/logo_beige.png" 
                alt="Kai Then Zen Logo" 
                width={480} 
                height={480}
                className="h-24 w-auto mb-6"
              />
              <p className="text-primary/70 text-sm leading-relaxed">
                Transforming visionary ideas into strategic, powerful brand identities through mindful consultancy and continuous improvement.
              </p>
            </div>
  
            {/* Quick Links */}
            <div>
              <h3 className="font-medium text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {['About', 'Offerings', 'Contact'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`/${item.toLowerCase()}`}
                      className="text-primary/70 hover:text-primary transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Contact Info */}
            <div>
              <h3 className="font-medium text-lg mb-4">Contact</h3>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="mailto:hello@kaithenzen.com"
                    className="text-primary/70 hover:text-primary transition-colors text-sm inline-flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z"/>
                    </svg>
                    hello@kaithenzen.com
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.linkedin.com/company/kaithenzen/about/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary/70 hover:text-primary transition-colors text-sm inline-flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
  
          {/* Copyright */}
          <div className="border-t border-primary/5 mt-12 pt-8 text-center">
            <p className="text-primary/50 text-sm">
              © {new Date().getFullYear()} Kai Then Zen. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Mail, Compass } from 'lucide-react';
import { BUSINESS_INFO, OFFICE_LOCATIONS, getWhatsAppLink, buildGeneralBookingMsg } from '../data/site';
import { SEO_PAGES } from '../data/seoPages';
import logoImg from '../assets/logo.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(href === '#home' ? '/' : `/${href}`);
      return;
    }
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleBookNow = () => {
    const message = buildGeneralBookingMsg("Any", "", "", "", "");
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-primary-light/50">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center space-x-3 mb-4 select-none bg-white p-2.5 rounded-2xl border border-white/10 shadow-md">
              <img src={logoImg} alt="Maa Durga Travels & Car Rental" className="h-14 w-14 object-cover rounded-xl border border-amber-200/70" />
              <div className="flex flex-col pr-2">
                <span className="text-sm font-extrabold tracking-tight text-primary leading-tight">
                  Maa Durga Travels
                </span>
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-secondary mt-1 leading-none">
                  Bhagalpur • Banka
                </span>
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-secondary mt-0.5 leading-none">
                  Patna • Deoghar
                </span>
              </div>
            </a>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6 font-medium max-w-sm">
              Your premium travel partner in Bhagalpur, Banka, Patna & Deoghar. Offering reliable sedan and SUV rentals, outstation one-way taxis, and spiritual packages since years.
            </p>
            <div className="flex space-x-3.5">
              <a
                href={`tel:${BUSINESS_INFO.phoneNumber}`}
                className="p-2.5 bg-primary-light hover:bg-secondary rounded-xl transition-all duration-300 text-white shadow-sm"
                aria-label="Call Office"
              >
                <Phone className="w-4.5 h-4.5" />
              </a>
              <button
                onClick={handleBookNow}
                className="p-2.5 bg-accent hover:bg-accent-dark text-primary-dark rounded-xl transition-all duration-300 shadow-sm cursor-pointer"
                aria-label="Book on WhatsApp"
              >
                <MessageSquare className="w-4.5 h-4.5 fill-current" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-accent uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#car-rental"
                  onClick={(e) => handleLinkClick(e, '#car-rental')}
                  className="text-xs md:text-sm text-slate-300 hover:text-white transition-colors font-medium flex items-center"
                >
                  <Compass className="w-3.5 h-3.5 mr-2 text-accent/80" />
                  <span>Car Rental Fleet</span>
                </a>
              </li>
              <li>
                <a
                  href="#one-way-taxi"
                  onClick={(e) => handleLinkClick(e, '#one-way-taxi')}
                  className="text-xs md:text-sm text-slate-300 hover:text-white transition-colors font-medium flex items-center"
                >
                  <Compass className="w-3.5 h-3.5 mr-2 text-accent/80" />
                  <span>One Way Taxi Routes</span>
                </a>
              </li>
              <li>
                <a
                  href="#tour-packages"
                  onClick={(e) => handleLinkClick(e, '#tour-packages')}
                  className="text-xs md:text-sm text-slate-300 hover:text-white transition-colors font-medium flex items-center"
                >
                  <Compass className="w-3.5 h-3.5 mr-2 text-accent/80" />
                  <span>Spiritual Tour Packages</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="text-xs md:text-sm text-slate-300 hover:text-white transition-colors font-medium flex items-center"
                >
                  <Compass className="w-3.5 h-3.5 mr-2 text-accent/80" />
                  <span>Branch Offices & Maps</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="md:col-span-2 lg:col-span-5">
            <h3 className="text-sm font-bold text-accent uppercase tracking-widest mb-5">
              Our Offices & Contact
            </h3>
            <div className="grid sm:grid-cols-2 gap-3.5 mb-4">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.id}
                  className="bg-primary-light/40 border border-white/10 rounded-xl p-3 text-xs text-slate-300"
                >
                  <p className="text-white font-bold mb-1 flex items-center">
                    <MapPin className="w-3.5 h-3.5 text-accent mr-1.5 flex-shrink-0" />
                    <span>{office.city} ({office.label})</span>
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-300/90 mb-1.5">
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phoneNumber}`}
                    className="text-accent hover:underline font-bold inline-flex items-center space-x-1"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{office.displayPhone}</span>
                  </a>
                </div>
              ))}
            </div>
            <div className="flex items-center text-xs md:text-sm text-slate-300 font-medium pt-1">
              <Mail className="w-4 h-4 text-accent mr-2.5 flex-shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline break-all">{BUSINESS_INFO.email}</a>
            </div>
          </div>

        </div>

        {/* City Car Rental & Taxi Service SEO Directory */}
        <div className="py-6 border-b border-primary-light/50">
          <h3 className="text-[11px] font-bold text-accent uppercase tracking-widest mb-3">
            Car Rental & Taxi Services by City
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300">
            {SEO_PAGES.map((page) => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="hover:text-accent transition-colors font-medium"
              >
                {page.primaryKeyword}
              </Link>
            ))}
          </div>
        </div>

        {/* Sub-Footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-center gap-4 text-[11px] md:text-xs text-slate-400 font-medium">
          <p>© {currentYear} {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-white">Privacy Policy</a>
            <span>•</span>
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-white">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  MapPin,
  Navigation,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  getWhatsAppLink,
} from '../data/site';
import {
  SEO_PAGES,
  getOfficeByCityId,
  getPageJsonLd,
  type SeoPageConfig,
} from '../data/seoPages';
import SeoHead from '../components/SeoHead';
import BookingForm from '../components/BookingForm';
import VehicleRental from '../components/VehicleRental';
import OneWayTaxi from '../components/OneWayTaxi';

interface CityServicePageProps {
  page: SeoPageConfig;
}

export default function CityServicePage({ page }: CityServicePageProps) {
  const office = getOfficeByCityId(page.cityId);
  const siblingServicePage = SEO_PAGES.find(
    (item) => item.cityId === page.cityId && item.serviceType !== page.serviceType
  );
  const otherPages = SEO_PAGES.filter((item) => item.slug !== page.slug);
  const jsonLd = getPageJsonLd(
    page,
    typeof window !== 'undefined' ? window.location.origin : ''
  );

  const handleBookCity = () => {
    const msg = `Hello ${BUSINESS_INFO.name} (${page.city} Office),\n\nI am interested in *${page.primaryKeyword}*.\n\nPlease share vehicle availability and pricing.`;
    window.open(getWhatsAppLink(msg), '_blank');
  };

  return (
    <main className="flex-grow pt-20">
      <SeoHead
        title={page.title}
        description={page.metaDescription}
        keywords={page.keywords}
        path={`/${page.slug}`}
        jsonLd={jsonLd}
      />

      {/* SEO Hero Banner */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-14 md:py-20 pb-24 md:pb-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-300 mb-6 font-medium">
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-accent font-semibold">{page.primaryKeyword}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 mb-5">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs font-bold tracking-wider uppercase text-slate-100">
                {page.heroBadge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5 font-heading">
              {page.h1}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed mb-8 max-w-3xl">
              {page.intro}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
              <button
                type="button"
                onClick={handleBookCity}
                className="flex items-center justify-center space-x-2 bg-accent hover:bg-accent-dark text-primary-dark font-bold px-7 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <MessageSquare className="w-4.5 h-4.5 fill-current" />
                <span>Book {page.city} Ride on WhatsApp</span>
              </button>

              <a
                href={`tel:${office.phoneNumber}`}
                className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-xl border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4 text-accent" />
                <span>Call {office.displayPhone}</span>
              </a>

              {siblingServicePage && (
                <Link
                  to={`/${siblingServicePage.slug}`}
                  className="flex items-center justify-center space-x-2 bg-secondary/80 hover:bg-secondary text-white font-bold px-6 py-3.5 rounded-xl transition-all text-sm"
                >
                  <span>{siblingServicePage.primaryKeyword}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Instant Booking Form */}
      <BookingForm />

      {/* Local Coverage & Highlights */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="bg-primary/5 text-primary text-[11px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-primary/10">
              {page.city}, {page.state}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-primary mt-4 tracking-tight">
              Why Choose Our {page.primaryKeyword}
            </h2>
            <p className="text-brand-text-muted mt-2.5 text-sm md:text-base">
              Verified vehicles, punctual drivers, and direct branch support from our {office.label} in {page.city}.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {page.popularUses.map((useCase) => (
              <div
                key={useCase.title}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-xs"
              >
                <h3 className="text-lg font-bold text-primary mb-2">{useCase.title}</h3>
                <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>

          {/* Coverage Pills */}
          <div className="max-w-5xl mx-auto bg-slate-50 border border-slate-100 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">
              {page.primaryKeyword} — Key Coverage & Routes
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {page.localAreas.map((area) => (
                <div key={area} className="flex items-center space-x-2 text-xs md:text-sm font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Pricing */}
      <VehicleRental />

      {/* One-Way Routes */}
      <OneWayTaxi />

      {/* Branch Office Address & Map */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bg-primary/5 text-primary text-[11px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-primary/10">
              {office.label}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-primary mt-4 tracking-tight">
              {page.city} Office Address & Contact
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-premium flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-accent">
                    {office.label}
                  </span>
                  <h3 className="text-xl font-bold text-primary mt-1">{BUSINESS_INFO.name}</h3>
                  <p className="text-xs font-semibold text-secondary mt-0.5">{office.serviceTitle}</p>
                </div>

                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-3.5 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Office Address</h4>
                    <address className="not-italic text-sm font-semibold text-slate-700 mt-1 leading-relaxed">
                      {office.address}
                    </address>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-3.5 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Phone Number</h4>
                    <a
                      href={`tel:${office.phoneNumber}`}
                      className="text-sm font-bold text-primary hover:text-secondary mt-1 inline-block"
                    >
                      {office.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-3.5 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase">Service Hours</h4>
                    <p className="text-sm font-semibold text-slate-700 mt-1">
                      24×7 Call & WhatsApp Booking
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-slate-100">
                <a
                  href={`tel:${office.phoneNumber}`}
                  className="flex items-center justify-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-primary font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {page.city}</span>
                </a>
                <a
                  href={office.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 bg-primary hover:bg-secondary text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-premium min-h-[380px] flex">
              <iframe
                src={office.googleMapsEmbedUrl}
                className="w-full h-full border-none"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${page.primaryKeyword} Office Location`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* City-Specific FAQs (matched 1:1 with FAQPage JSON-LD) */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bg-primary/5 text-primary text-[11px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-primary/10">
              City FAQ
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-primary mt-4 tracking-tight">
              {page.primaryKeyword} — Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-5 md:p-6"
              >
                <h3 className="flex items-start space-x-3 text-slate-800 font-bold text-sm md:text-base">
                  <HelpCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed mt-2.5 pl-8">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links to All City Car Rental & Taxi Service Pages */}
      <section className="py-14 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-6 text-center">
            Explore Our Car Rental & Taxi Services Across Bihar & Jharkhand
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {otherPages.map((item) => (
              <Link
                key={item.slug}
                to={`/${item.slug}`}
                className="bg-white border border-slate-100 hover:border-primary/30 hover:shadow-sm rounded-xl p-4 flex items-center justify-between text-sm font-bold text-primary hover:text-secondary transition-all"
              >
                <span>{item.primaryKeyword}</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

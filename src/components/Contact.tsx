import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, MapPin, Navigation, Clock, Mail, Building2 } from 'lucide-react';
import { BUSINESS_INFO, OFFICE_LOCATIONS, getWhatsAppLink } from '../data/site';
import logoImg from '../assets/logo.jpg';

export default function Contact() {
  const [selectedOffice, setSelectedOffice] = useState(OFFICE_LOCATIONS[0]);

  const handleWhatsAppClick = () => {
    const msg = `Hello Maa Durga Travels & Car Rental (${selectedOffice.city} Office),\n\nI would like to book a vehicle / taxi service in ${selectedOffice.city}.\n\nPlease share availability and pricing.`;
    window.open(getWhatsAppLink(msg), '_blank');
  };

  const handleDirectionsClick = () => {
    window.open(selectedOffice.googleMapsShareUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="bg-primary/5 text-primary text-[11px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-primary/10">
            Our Offices & Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-primary mt-4 tracking-tight">
            Contact Us & Start Traveling
          </h2>
          <p className="text-brand-text-muted mt-3 text-sm md:text-base leading-relaxed">
            Reach our branch offices in Bhagalpur, Banka, Deoghar & Patna, or connect with us 24×7 via call or WhatsApp.
          </p>
        </div>

        {/* All Branch Office Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto mb-10">
          {OFFICE_LOCATIONS.map((office, idx) => {
            const isSelected = selectedOffice.id === office.id;
            return (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => setSelectedOffice(office)}
                className={`rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all duration-300 border ${
                  isSelected
                    ? 'bg-white border-primary shadow-premium ring-2 ring-primary/15'
                    : 'bg-white border-slate-100 hover:border-primary/30 hover:shadow-premium'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-primary text-white'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {office.label}
                    </span>
                    <Building2 className={`w-4 h-4 ${isSelected ? 'text-accent' : 'text-slate-400'}`} />
                  </div>

                  <h3 className="text-base font-bold text-primary leading-snug">
                    {office.serviceTitle}
                  </h3>

                  <div
                    className="flex flex-wrap gap-1.5 mt-2 text-[10px] font-bold"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link
                      to={`/car-rental-in-${office.id}`}
                      className="text-secondary hover:underline"
                    >
                      Car Rental in {office.city}
                    </Link>
                    <span className="text-slate-300">•</span>
                    <Link
                      to={`/taxi-service-in-${office.id}`}
                      className="text-secondary hover:underline"
                    >
                      Taxi Service in {office.city}
                    </Link>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-start">
                      <MapPin className="w-3.5 h-3.5 text-secondary mr-2 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed font-medium">{office.address}</span>
                    </div>

                    <div className="flex items-center">
                      <Phone className="w-3.5 h-3.5 text-accent mr-2 flex-shrink-0" />
                      <a
                        href={`tel:${office.phoneNumber}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-bold text-primary hover:text-secondary transition-colors"
                      >
                        {office.displayPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t border-slate-100">
                  <a
                    href={`tel:${office.phoneNumber}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center space-x-1 bg-slate-100 hover:bg-slate-200 text-primary font-bold py-2 px-2.5 rounded-lg text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOffice(office);
                    }}
                    className={`flex items-center justify-center space-x-1 font-bold py-2 px-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white'
                        : 'bg-secondary/10 hover:bg-secondary hover:text-white text-secondary'
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{isSelected ? 'On Map' : 'View Map'}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Office Details + Interactive Map */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">

          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white border border-slate-100/80 rounded-3xl p-6 md:p-8 shadow-premium flex flex-col justify-between"
          >
            <div>
              {/* Quick City Selector */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {OFFICE_LOCATIONS.map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelectedOffice(office)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      selectedOffice.id === office.id
                        ? 'bg-primary text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    {office.city}
                  </button>
                ))}
              </div>

              <div className="mb-6 flex items-center space-x-3.5">
                <img
                  src={logoImg}
                  alt={BUSINESS_INFO.name}
                  className="w-14 h-14 object-cover rounded-2xl border border-amber-200/80 shadow-xs flex-shrink-0"
                />
                <div>
                  <span className="text-xs uppercase font-extrabold tracking-wider text-accent">
                    {selectedOffice.label}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-primary mt-0.5 leading-tight">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-xs font-semibold text-secondary mt-0.5">
                    {selectedOffice.serviceTitle}
                  </p>
                </div>
              </div>

              {/* Info Rows */}
              <div className="space-y-5 mb-8">
                {/* Address */}
                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-4 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Office Address</h4>
                    <p className="text-sm font-semibold text-slate-700 mt-1 leading-relaxed">
                      {selectedOffice.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-4 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Branch Phone</h4>
                    <a
                      href={`tel:${selectedOffice.phoneNumber}`}
                      className="text-sm font-bold text-slate-700 hover:text-secondary mt-1 inline-block"
                    >
                      {selectedOffice.displayPhone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-4 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email Support</h4>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm font-semibold text-slate-700 hover:text-secondary mt-1 inline-block break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Support Hours */}
                <div className="flex items-start">
                  <span className="p-2.5 bg-slate-100 rounded-xl text-primary mr-4 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Working Hours</h4>
                    <p className="text-sm font-semibold text-slate-700 mt-1">
                      24×7 WhatsApp Booking Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3 pt-6 border-t border-slate-100">
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center space-x-2 bg-accent hover:bg-accent-dark text-primary-dark font-bold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer text-sm"
              >
                <MessageSquare className="w-4.5 h-4.5 fill-current" />
                <span>WhatsApp Booking</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${selectedOffice.phoneNumber}`}
                  className="w-full flex items-center justify-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-primary font-bold py-3.5 px-4 rounded-xl transition-all duration-300 text-center text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {selectedOffice.city}</span>
                </a>
                <button
                  type="button"
                  onClick={handleDirectionsClick}
                  className="w-full flex items-center justify-center space-x-1.5 bg-primary hover:bg-secondary text-white font-bold py-3.5 px-4 rounded-xl transition-all duration-300 cursor-pointer text-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Directions</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Google Map Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white border border-slate-100/80 rounded-3xl overflow-hidden shadow-premium h-[450px] lg:h-auto min-h-[420px] flex"
          >
            <iframe
              key={selectedOffice.id}
              src={selectedOffice.googleMapsEmbedUrl}
              className="w-full h-full border-none"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Maa Durga Travels ${selectedOffice.city} Office Location`}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

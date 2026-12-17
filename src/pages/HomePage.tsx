import Hero from '../components/Hero';
import BookingForm from '../components/BookingForm';
import VehicleRental from '../components/VehicleRental';
import OneWayTaxi from '../components/OneWayTaxi';
import TourPackages from '../components/TourPackages';
import OurServices from '../components/OurServices';
import WhyChooseUs from '../components/WhyChooseUs';
import ServiceProcess from '../components/ServiceProcess';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import SeoHead from '../components/SeoHead';
import { HOME_SEO, HOME_FAQ_JSON_LD } from '../data/seoPages';

export default function HomePage() {
  return (
    <main className="flex-grow">
      <SeoHead
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        keywords={HOME_SEO.keywords}
        path="/"
        jsonLd={HOME_FAQ_JSON_LD}
      />

      {/* Home & Interactive Form */}
      <div className="relative">
        <Hero />
        <BookingForm />
      </div>

      {/* Fleet Listings */}
      <VehicleRental />

      {/* Popular Routes drop prices */}
      <OneWayTaxi />

      {/* Travel packages */}
      <TourPackages />

      {/* All Services */}
      <OurServices />

      {/* Value Prop */}
      <WhyChooseUs />

      {/* Steps */}
      <ServiceProcess />

      {/* Visual fleet and travel */}
      <Gallery />

      {/* Slider feedback */}
      <Testimonials />

      {/* FAQ list */}
      <FAQ />

      {/* Contact and branch offices */}
      <Contact />
    </main>
  );
}

import SEO from "@/components/SEO";
import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChoose from "@/components/home/WhyChoose";
import Industries from "@/components/home/Industries";
import Capabilities from "@/components/home/Capabilities";
import Process from "@/components/home/Process";
import GalleryPreview from "@/components/home/GalleryPreview";
import Testimonials from "@/components/home/Testimonials";
import FAQ, { FAQS } from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import {
  getFAQPageSchema,
  getHowToSchema,
  getImageObjectSchema,
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebPageSchema,
  getWebSiteSchema,
} from "@/lib/seo";

const homeTitle = "Laser Cutting & Fabrication in Bengaluru | MAM Industries";
const homeDescription = "Sheet metal laser cutting, CNC bending, laser marking & powder coating on Kanakapura Rd, Bengaluru. MS/SS/GI/Al, DXF quotes & same-day WhatsApp replies.";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    getLocalBusinessSchema(),
    getOrganizationSchema(),
    getWebSiteSchema(),
    getWebPageSchema(homeTitle, homeDescription, "/"),
    getImageObjectSchema(
      "/og-image.jpg",
      "CNC fiber laser cutting and sheet metal fabrication at MAM Industries Bangalore"
    ),
    getHowToSchema(),
    getFAQPageSchema(FAQS),
  ],
};

const Home = () => (
  <>
    <SEO
      title={homeTitle}
      description={homeDescription}
      keywords="metal fabrication bangalore, laser cutting bangalore, powder coating bangalore, metal fabricators in kanakapura road, metal fabricators in bikasipura, sheet metal fabrication bangalore, cnc bending services, welding services in bangalore, manufacturing companies in bangalore, yelachenahalli industrial area companies"
      path="/"
      jsonLd={homeJsonLd}
    />
    <Hero />
    <TrustedBy />
    <ServicesOverview />
    <WhyChoose />
    <Capabilities />
    <Industries />
    <Process />
    <GalleryPreview />
    <Testimonials />
    <FAQ />
    <ContactCTA />
  </>
);
export default Home;

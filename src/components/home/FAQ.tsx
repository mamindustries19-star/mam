import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

export const FAQS = [
  {
    q: "Where can I get metal laser cutting services in Bangalore?",
    a: "MAM Industries, located on Kanakapura Road, Yelachenahalli (Bangalore South), offers professional CNC fiber laser cutting services for MS, SS, aluminium and GI sheets. We serve clients across Bengaluru including JP Nagar, Banashankari, Electronic City, Mysuru Road, Tumkur Road and all of Karnataka.",
  },
  {
    q: "Does MAM Industries provide CNC fiber laser cutting?",
    a: "Yes. We operate 3 kW CNC fiber laser cutting machines with a 2 m \u00d7 4 m cutting bed \u2014 one of the larger capacities available from a job-work shop in Bangalore. Our fiber laser delivers clean, burr-free cuts with \u00b10.1 mm precision on MS up to 16 mm, SS up to 8 mm, aluminium up to 5 mm and GI up to 4 mm.",
  },
  {
    q: "Can I share DXF or CAD drawings for quotation?",
    a: "Absolutely. We accept .DXF, .DWG, .STEP, .STP, .IGS and dimensional PDF blueprints. Simply share your files via WhatsApp, email (mamindustries19@gmail.com) or our online contact form. Our team reviews feasibility, optimises nesting and returns a quote with material and lead-time breakdowns \u2014 usually within 24 hours.",
  },
  {
    q: "Which sheet metal materials and thicknesses can you process?",
    a: "We cut and bend: Mild Steel (MS) 0.8\u201316 mm, Stainless Steel (SS) 0.8\u20138 mm, Aluminium 0.1\u20135 mm, and Galvanised Iron (GI) 0.8\u20134 mm. Our 250 T CNC press brake handles flanges up to 3 m length with \u00b10.05\u00b0 angular tolerance.",
  },
  {
    q: "Do you accept custom laser cutting job work in Bangalore?",
    a: "Yes \u2014 we actively take custom laser cutting job work, single-piece prototypes, short batches and high-volume production runs. Our nesting software keeps unit costs low even on small orders, making us a popular choice for startups, R&D teams and small fabricators across Karnataka.",
  },
  {
    q: "Can I get laser cutting and CNC bending from one supplier?",
    a: "Yes. MAM Industries is a one-stop metal fabrication partner. We handle the complete workflow: laser cutting \u2192 CNC press brake bending \u2192 TIG/MIG welding \u2192 laser marking \u2192 powder coating. You get one point of contact and a single consolidated invoice.",
  },
  {
    q: "Where can I find sheet metal fabricators near me in Bangalore?",
    a: "MAM Industries is based at No.113, Kanakapura Road, Yelachenahalli, Bangalore \u2014 easily accessible from JP Nagar, Banashankari, Girinagar, Bikasipura, Uttarahalli and Electronic City. We also serve clients in Mysuru, Tumakuru, Mangaluru and ship pan-India.",
  },
  {
    q: "Do you provide powder coating for fabricated metal components?",
    a: "Yes. We offer industrial powder coating and surface finishing for all fabricated components \u2014 including RAL colour matching, primer coats and protective finishes for outdoor structures. This covers MS, GI and aluminium parts of all sizes.",
  },
  {
    q: "What is the turnaround time for custom metal fabrication?",
    a: "Prototypes: 3\u20137 working days. Batch production: 2\u20133 weeks after drawing approval, depending on volume and finishing. We offer expedited delivery for urgent requirements \u2014 contact us with your timeline and we will plan accordingly.",
  },
  {
    q: "What are your standard dimensional and angle tolerances?",
    a: "CNC fiber laser cutting: \u00b10.1 mm linear. CNC press brake bending: \u00b10.05\u00b0 angular, \u00b10.2 mm flange length \u2014 meeting OEM automotive and industrial requirements.",
  },
  {
    q: "Do you offer bulk volume discounts for long-term OEM supply?",
    a: "Yes. We offer BOM pricing contracts for monthly or quarterly recurring requirements, JIT scheduled dispatch and buffer-stock options for critical OEMs in automotive, electronics and solar sectors across Karnataka and India.",
  },
];

const FAQ = () => (
  <section className="py-20 md:py-28 bg-background bg-blueprint-light">
    <div className="container grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <span className="eyebrow">Got questions?</span>
        <h2 className="h-display text-3xl md:text-5xl mt-3 text-primary">
          Answers <span className="text-accent">before you ask.</span>
        </h2>
        <p className="text-muted-foreground mt-4">
          Common questions from OEMs, architects and contractors evaluating MAM Industries as a metal fabrication partner in Bangalore and Karnataka.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <HelpCircle size={16} className="text-accent" />
          Don&apos;t see yours? Just call us.
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="lg:col-span-8"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border border-border rounded-lg px-5 data-[state=open]:border-accent/50 data-[state=open]:shadow-sm transition-all"
            >
              <AccordionTrigger className="text-left font-sora font-semibold text-primary hover:text-accent hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQ;

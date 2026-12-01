import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { offices, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Book a consultation with Design Haus Medy in Dubai, Hamburg or Accra.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <div className="wrap pt-14 pb-28 md:pt-20">
      <h1 className="display">Book a consultation</h1>
      <div className="mt-16 grid gap-20 lg:grid-cols-12">
        <section id="enquiry" aria-label="Enquiry" className="scroll-mt-24 lg:col-span-7"><EnquiryForm email={site.email} /></section>
        <section className="lg:col-span-4 lg:col-start-9">
          <h2 className="title">Offices</h2>
          <ul className="mt-8 border-t border-ink/25">
            {offices.map((o) => (
              <li key={o.city} className="border-b border-ink/25 py-6">
                <h3 className="text-xl">{o.city}</h3>
                <p className="mt-1 text-soft">{o.address}</p>
                {o.phones.map((t) => <a key={t} href={`tel:${t.replace(/\s/g, "")}`} className="link block w-fit py-1.5">{t}</a>)}
                <a href={`mailto:${site.email}`} className="link block w-fit py-1.5">{site.email}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

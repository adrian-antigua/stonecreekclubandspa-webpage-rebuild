import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import { DemoForm, type FormField } from "@/components/ui/DemoForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { HoursTable } from "@/components/ui/HoursTable";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { visitFormFields } from "@/content/forms";
import { directionsUrl, fullAddress, hours, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact & Directions, Covington, LA",
  description:
    "Visit Stone Creek Club & Spa at 1201 Ochsner Blvd, Covington, LA 70433, minutes from Mandeville, Madisonville and Abita Springs. Phones, hours and directions.",
  path: "/contact",
  image: "/images/entrance-monument-sign.jpg",
  imageAlt: "The Stone Creek Club & Spa entrance sign on Ochsner Boulevard in Covington, Louisiana",
});

const directory = [
  { label: "Main / Front Desk", display: site.phones.main.display, tel: site.phones.main.tel },
  { label: "Membership", display: site.phones.membership.display, tel: site.phones.membership.tel },
  { label: "Childcare Director", display: site.phones.childcare.display, tel: site.phones.childcare.tel },
  { label: "Pebble Creek Reservations", display: "985.801.7130", tel: "+19858017130" },
  { label: "The Spa", display: site.phones.spa.display, tel: site.phones.spa.tel },
  { label: "Café To-Go Orders", display: site.phones.cafe.display, tel: site.phones.cafe.tel },
  { label: "Catering", display: "985.801.7105", tel: "+19858017105" },
  { label: "The Movement Science Center", display: "985.801.7145", tel: "+19858017145" },
];

const contactFields: FormField[] = [
  { type: "text", name: "name", label: "Name", required: true, half: true, autoComplete: "name" },
  { type: "email", name: "email", label: "Email", required: true, half: true, autoComplete: "email" },
  { type: "tel", name: "phone", label: "Phone number", half: true, autoComplete: "tel" },
  {
    type: "select",
    name: "topic",
    label: "Topic",
    options: ["Membership", "Tennis & Pickleball", "Fitness", "The Spa", "Kids & Pebble Creek", "The Café & Catering", "Facility Rentals", "Other"],
    half: true,
  },
  { type: "textarea", name: "message", label: "Message", required: true, rows: 5 },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        size="page"
        videoSrc="/videos/site-contact-header-loop.mp4"
        eyebrow="Contact"
        title="Plan your"
        emphasis="visit."
        subtitle="Stop by for a tour and receive a complimentary guest pass."
        poster={{
          src: "/images/entrance-monument-sign.jpg",
          alt: "The Stone Creek Club & Spa monument sign at the entrance on Ochsner Boulevard in Covington, Louisiana",
        }}
        cta={{ label: "Schedule a Visit", href: "#visit" }}
      />

      {/* Address */}
      <section className="tone-stone pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-7">
            <Eyebrow number="01">Find Us</Eyebrow>
            <h2 className="font-display text-[2.25rem] font-normal leading-[1.05] sm:text-[3.125rem] lg:text-[3.75rem]">
              Covington, <em className="headline-em">on the Northshore.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:self-end">
            <address className="flex flex-col gap-1 text-body-lg not-italic text-fg">
              <span>{site.address.street}</span>
              <span>
                {site.address.city}, {site.address.state} {site.address.zip}
              </span>
            </address>
            <p className="flex flex-col gap-2 text-body">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="w-fit text-em underline underline-offset-4 hover:text-fg">
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:${site.email}`} className="w-fit text-em underline underline-offset-4 hover:text-fg">
                {site.email}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section aria-label={`Map of ${fullAddress}`} className="tone-stone">
        <div className="container-site">
          <MapEmbed className="aspect-[4/3] md:aspect-[21/9]" />
        </div>
      </section>

      {/* Directory */}
      <section className="tone-stone section-y" aria-labelledby="directory-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading number="02" eyebrow="Call Us" id="directory-title"
              title="Phone"
              emphasis="Directory" />
          </div>
          <ul className="grid border-t border-fg sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {directory.map((d) => (
              <li key={d.label} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span className="text-body text-fg">{d.label}</span>
                <a href={`tel:${d.tel}`} className="shrink-0 font-display text-[1.375rem] tabular-nums text-em hover:text-fg">
                  {d.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hours */}
      <section className="tone-sand section-y" aria-labelledby="contact-hours-title">
        <div className="container-site flex flex-col gap-14">
          <SectionHeading number="03" eyebrow="Hours" id="contact-hours-title"
              title="When We’re"
              emphasis="Open" />
          <HoursTable schedules={hours} />
          <p className="text-small text-fg-muted">
            Closed Easter Sunday and Christmas Day; modified holiday hours are posted at least two weeks in advance.
          </p>
        </div>
      </section>

      {/* Forms */}
      <section className="tone-stone section-y" aria-label="Contact forms">
        <div className="container-site grid gap-20 lg:grid-cols-2 lg:gap-16">
          <div id="message" className="flex scroll-mt-8 flex-col gap-10">
            <div className="flex flex-col gap-6">
              <Eyebrow>Send a Message</Eyebrow>
              <h2 className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
              General <em className="headline-em">Inquiries</em>
            </h2>
            </div>
            <DemoForm emailOptIn title="General inquiry" fields={contactFields} submitLabel="Send Message" />
          </div>
          <div id="visit" className="flex scroll-mt-8 flex-col gap-10 lg:border-l lg:border-line lg:pl-16">
            <div className="flex flex-col gap-6">
              <Eyebrow>Schedule a Visit</Eyebrow>
              <h2 className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
              Tour the <em className="headline-em">Club</em>
            </h2>
              <p className="text-body text-fg-muted">
                Meet with our Member Services team to have all your questions answered — or call{" "}
                <a href={`tel:${site.phones.membership.tel}`} className="tabular-nums text-em underline underline-offset-4">
                  {site.phones.membership.display}
                </a>
                .
              </p>
            </div>
            <DemoForm emailOptIn title="Schedule a visit" fields={visitFormFields} submitLabel="Request a Tour" />
          </div>
        </div>
      </section>
    </>
  );
}

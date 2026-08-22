import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export function Visit() {
  return (
    <section id="visit" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              roman="VII"
              eyebrow="The Visit"
              title="Find the House."
              lede="Panch Batti, C Scheme — on Bhagwan Das Road, Jaipur."
            />

            <dl className="mt-10 space-y-7">
              <div>
                <dt className="text-[0.68rem] tracking-[0.24em] uppercase text-gold">Address</dt>
                <dd className="mt-2 text-parchment/90">
                  {site.address.formatted}
                  <span className="mt-1 block text-mist">{site.landmark}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.24em] uppercase text-gold">Hours</dt>
                <dd className="mt-2 text-parchment/90">{site.hoursNote}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.24em] uppercase text-gold">Telephone</dt>
                <dd className="mt-2">
                  <a href={`tel:${site.phoneTel}`} className="text-parchment/90 hover:text-gold">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.24em] uppercase text-gold">The rooms</dt>
                <dd className="mt-2 text-parchment/90">{site.amenities.join(" · ")}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.24em] uppercase text-gold">The word</dt>
                <dd className="mt-2 text-parchment/90">
                  {site.rating.value} on Google · {site.rating.googleCount.toLocaleString("en-IN")}{" "}
                  reviews
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={site.mapsUrl} external>
                Find the House
              </Button>
              <Button href={`tel:${site.phoneTel}`} variant="ghost" external>
                Call the House
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden border border-bronze/20">
              <iframe
                title="Map of KnightHouse, C Scheme, Jaipur"
                src={site.mapsEmbed}
                className="h-64 w-full grayscale contrast-125 sm:h-[28rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

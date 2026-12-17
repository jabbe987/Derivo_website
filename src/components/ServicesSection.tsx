import type { Language } from "@/lib/i18n";
import starkstadLogo from "@/assets/Starkstad.jpeg";
import vaVerktygetLogo from "@/assets/VA_Verktyget_Svart.jpeg";
import pluvioFlowLogo from "@/assets/PF_logo_deepblue_hogupplost.png";
import hydrosolviaLogo from "@/assets/hydrosolvia.svg";
import walanVaLogo from "@/assets/Walan_VA_logotyp.svg";
import { translations } from "@/lib/translations";

// Individual heights compensate for whitespace inside each file (~24px visible logo).
const partnerLogos = [
  {
    src: starkstadLogo,
    alt: "Starkstad",
    href: "https://starkstad.com/",
    width: 1265,
    height: 296,
    className: "h-[44px]",
  },
  {
    src: vaVerktygetLogo,
    alt: "VA Verktyget",
    href: "https://va-verktyget.se/",
    width: 1600,
    height: 460,
    className: "h-[60px]",
  },
  {
    src: pluvioFlowLogo,
    alt: "PluvioFlow",
    href: "https://www.pluvioflow.com/",
    width: 3000,
    height: 600,
    className: "h-[44px]",
  },
  {
    src: hydrosolviaLogo,
    alt: "Hydrosolvia",
    href: undefined,
    width: 788,
    height: 147,
    className: "h-[34px]",
  },
  {
    src: walanVaLogo,
    alt: "Walan VA",
    href: "https://walanva.se/",
    width: 697,
    height: 131,
    className: "h-[30px]",
  },
] as const;

const ServicesSection = ({ language }: { language: Language }) => {
  const { services, about } = translations[language];

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-32 bg-muted/30 pb-20 pt-0 md:pb-24"
    >
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-3xl md:mb-16">
            <h2
              id="services-title"
              className="mb-6 font-sans text-[32px] font-semibold leading-tight tracking-tight text-primary lg:text-5xl"
            >
              {services.title}
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              {services.description}
            </p>
          </div>

          <ul
            role="list"
            className="grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.items.map((service) => (
              <li
                key={service.title}
                className="min-w-0 rounded-2xl border border-border bg-card p-6 shadow-soft lg:p-8"
              >
                <service.icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mb-6 h-7 w-7 text-primary"
                />
                <h3 className="mb-4 font-sans text-[22px] font-semibold leading-snug tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="text-lg leading-relaxed text-foreground/85">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>

          <div
            role="group"
            aria-labelledby="services-partners-title"
            className="mx-auto mt-14 grid w-full gap-6 rounded-2xl border border-border bg-card p-6 sm:gap-8 sm:p-8"
          >
            <h3
              id="services-partners-title"
              className="text-center font-sans text-2xl font-semibold tracking-tight text-primary"
            >
              {about.partnersLabel}
            </h3>
            <ul
              role="list"
              className="mx-auto grid w-full min-w-0 list-none grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
            >
              {partnerLogos.map((logo, index) => {
                const image = (
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    className={`w-auto max-w-full object-contain ${logo.className}`}
                  />
                );

                return (
                  <li
                    key={logo.src}
                    className={`flex min-h-[88px] min-w-0 items-center justify-center border-border px-3 sm:min-h-[104px] sm:px-4 lg:border-t-0 ${
                      index > 0 ? "border-t lg:border-l" : ""
                    } ${index < 2 ? "sm:border-t-0" : ""} ${index % 2 === 1 ? "sm:border-l" : ""}`}
                  >
                    {logo.href ? (
                      <a
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[88px] w-full items-center justify-center rounded-md transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-[104px]"
                      >
                        {image}
                      </a>
                    ) : image}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

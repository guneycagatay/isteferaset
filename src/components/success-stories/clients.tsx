import { cn } from '@/utils/cn';
import StripeLogo from '@public/images/icons/stripe-metal.svg';
import Image, { StaticImageData } from 'next/image';
import Marquee from 'react-fast-marquee';
import RevealAnimation from '../animation/RevealAnimation';

interface ClientLogo {
  id: string;
  src: StaticImageData;
  alt: string;
  width: number;
  height: number;
  isFirst?: boolean;
}

const clientLogos: ClientLogo[] = [
  {
    id: '1',
    src: StripeLogo,
    alt: 'Stripe company logo',
    width: 123,
    height: 45,
    isFirst: true,
  },
];

const Clients = () => {
  return (
    <section
      className="py-12 md:py-18 lg:py-22 xl:py-28"
      aria-labelledby="clients-heading"
      itemScope={true}
      itemType="https://schema.org/Organization">
      <div className="main-container relative">
        <RevealAnimation delay={0.1}>
          <h2
            id="clients-heading"
            className="mx-auto max-w-[800px] text-center 2xl:mx-0 2xl:text-left"
            itemProp="description">
            TanıtımX resumes have helped users land jobs at top companies.
          </h2>
        </RevealAnimation>
        <RevealAnimation delay={0.2} instant>
          <div
            className="mt-14 overflow-hidden"
            aria-label="Logos of companies where TanıtımX users have found employment">
            <Marquee speed={40} autoFill>
              <div className="flex items-center justify-center gap-x-14">
                {clientLogos.map((logo) => (
                  <figure
                    key={logo.id}
                    className={cn('shrink-0', {
                      'ml-14': logo.isFirst,
                    })}
                    style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
                    itemProp="logo">
                    <Image src={logo.src} alt={logo.alt} className="dark:invert" loading="lazy" />
                  </figure>
                ))}
              </div>
            </Marquee>
          </div>
        </RevealAnimation>
        {/* left gradient */}
        <div
          className="dark:from-secondary absolute bottom-[0%] left-0 h-[80px] w-[80px] bg-gradient-to-r from-white to-transparent md:w-[150px] 2xl:w-[455px]"
          aria-hidden="true"
        />
        {/* right gradient */}
        <div
          className="dark:to-secondary absolute right-0 bottom-[0%] h-[80px] w-[80px] rotate-180 bg-gradient-to-l from-transparent to-white md:w-[150px] 2xl:w-[455px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

Clients.displayName = 'Clients';
export default Clients;

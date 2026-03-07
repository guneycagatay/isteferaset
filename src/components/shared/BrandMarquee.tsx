import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import RevealAnimation from '../animation/RevealAnimation';

const BrandMarquee = () => {
    const logos = Array.from({ length: 24 }).map((_, i) => `/images/brand/b${i + 1}.png`);

    return (
        <section className="py-12 bg-white dark:bg-black overflow-hidden">
            <div className="main-container mb-10">
                <RevealAnimation delay={0.1}>
                    <div className="text-center">
                        <h2 className="text-heading-4 md:text-heading-3 font-semibold dark:text-white mb-2">Güvenen Markalar</h2>
                        <p className="text-secondary/60 dark:text-white/60">Birlikte değer ürettiğimiz bazı referanslarımız.</p>
                    </div>
                </RevealAnimation>
            </div>

            <RevealAnimation delay={0.2} instant>
                <div className="relative">
                    {/* Left gradient overlay */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 z-10 bg-gradient-to-r from-white dark:from-black to-transparent" />

                    <Marquee speed={40} gradient={false} pauseOnHover={true}>
                        <div className="flex items-center gap-12 md:gap-20 py-4">
                            {logos.map((src, index) => (
                                <div key={index} className="relative w-32 h-16 md:w-40 md:h-20 flex-shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                    <Image
                                        src={src}
                                        alt={`Brand Logo ${index + 1}`}
                                        fill
                                        className="object-contain dark:invert"
                                        sizes="(max-width: 768px) 128px, 160px"
                                    />
                                </div>
                            ))}
                        </div>
                    </Marquee>

                    {/* Right gradient overlay */}
                    <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 z-10 bg-gradient-to-l from-white dark:from-black to-transparent" />
                </div>
            </RevealAnimation>
        </section>
    );
};

export default BrandMarquee;

import stripeIcon from '@public/images/icons/stripe.svg';
import nsAvatar21 from '@public/images/ns-avatar-21.png';
import Image from 'next/image';
import Link from 'next/link';
import NumberAnimation from '../animation/NumberAnimation';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const SpotlightStories = () => {
  return (
    <section className="py-12 md:py-18 lg:pb-24 xl:py-28" aria-label="spotlight stories section">
      <div className="main-container space-y-17.5">
        <div className="flex flex-col items-center justify-center space-y-8 md:flex-row md:justify-between md:space-y-0">
          <div>
            <RevealAnimation delay={0.1}>
              <h2>Spotlight Stories</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p>Real results from real teams</p>
            </RevealAnimation>
          </div>
          {/* btns */}
          <ul className="flex flex-col items-center justify-start gap-x-4 gap-y-3 max-md:w-full md:flex-row md:gap-y-0">
            <li className="w-[90%] md:w-auto">
              <RevealAnimation delay={0.3} direction="left" offset={70}>
                <Link
                  href={'/customer'}
                  className="btn btn-secondary hover:btn-primary dark:btn-white dark:hover:btn-primary btn-lg md:btn-xl mx-auto w-full md:mx-0 md:w-auto">
                  <span>Read customer stories</span>
                </Link>
              </RevealAnimation>
            </li>
            <li className="w-[90%] list-none md:w-auto">
              <RevealAnimation delay={0.4} direction="left" offset={70}>
                <Link
                  href={'/iletisim'}
                  className="btn btn-ash hover:btn-secondary dark:btn-primary dark:hover:btn-accent btn-lg md:btn-xl mx-auto w-full border-0 md:mx-0 md:w-auto">
                  <span>Share your story</span>
                </Link>
              </RevealAnimation>
            </li>
          </ul>
        </div>
        {/* stories */}
        <article className="flex flex-col items-center justify-center gap-5 lg:flex-row lg:gap-2">
          <div className="max-w-full space-y-5 max-lg:w-full lg:space-y-2">
            <RevealAnimation delay={0.3}>
              <div className="bg-ns-green space-y-3 rounded-xl p-6 xl:max-w-[316px]">
                <h2 className="text-secondary pt-6 text-4xl font-light sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl xl:leading-[110%]">
                  <NumberAnimation number={50} speed={1000} interval={180} rooms={2} heightSpaceRatio={2}>
                    50%
                  </NumberAnimation>
                </h2>
                <p className="text-secondary/60">less time spent on dubbing compared to traditional workflows.</p>
              </div>
            </RevealAnimation>
          </div>
          <div className="max-w-full space-y-5 max-lg:w-full lg:space-y-2">
            <RevealAnimation delay={0.4}>
              <div className="bg-background-3 dark:bg-background-5 rounded-xl p-6 xl:max-w-[316px]">
                <figure>
                  <Image src={stripeIcon} alt="story" />
                </figure>
                <p className="text-secondary dark:text-accent pt-16 pb-8">
                  The voice clarity and tone customization blew us away!
                </p>
                <figure className="flex items-center gap-3">
                  <Image
                    src={nsAvatar21}
                    className="size-11 rounded-full object-cover object-center"
                    alt="Carlos M.'s avatar"
                    width={44}
                    height={44}
                    loading="lazy"
                  />
                  <figure>
                    <h3 className="text-tagline-1 leading-[1.5] font-semibold sm:text-lg">Carlos M.</h3>
                    <p className="text-tagline-2 text-secondary/60 dark:text-accent/60 font-normal">Business Owner</p>
                  </figure>
                </figure>
              </div>
            </RevealAnimation>
          </div>
        </article>
      </div>
    </section>
  );
};

SpotlightStories.displayName = 'SpotlightStories';
export default SpotlightStories;

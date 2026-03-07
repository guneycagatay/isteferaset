import avatar1 from '@public/images/ns-avatar-1.png';
import avatar2 from '@public/images/ns-avatar-2.png';
import avatar3 from '@public/images/ns-avatar-3.png';
import Image, { StaticImageData } from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

interface AvatarData {
  id: number;
  src: StaticImageData;
  alt: string;
}

const avatarData: AvatarData[] = [
  {
    id: 1,
    src: avatar1,
    alt: 'Avatar 1',
  },
  {
    id: 2,
    src: avatar2,
    alt: 'Avatar 2',
  },
  {
    id: 3,
    src: avatar3,
    alt: 'Avatar 3',
  },
];

const Hero = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="relative z-10 bg-[url('/images/bg-earth.jpg')] bg-cover bg-center bg-no-repeat pt-[200px] pb-[100px] 2xl:pt-[280px]">
        <div className="main-container z-10">
          <RevealAnimation delay={0.1}>
            <div className="mx-auto flex max-w-4xl flex-col items-center overflow-hidden rounded-[40px] border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-2xl md:p-16">
              <RevealAnimation delay={0.1}>
                <h1 className="mb-6 max-w-[800px] font-medium text-white">
                  İşletmenize Müşteri Getiren Dijital Sistemler Kuruyoruz
                </h1>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <p className="mb-10 max-w-[700px] text-white/80 md:mb-14 text-lg leading-relaxed">
                  TanıtımX olarak sadece web sitesi tasarlayan bir ajans değiliz. Biz işletmeler için müşteri kazandıran web siteleri, satış getiren reklam sistemleri ve pazarlama süreçlerini kolaylaştıran dijital çözümler kurarız.
                </p>
              </RevealAnimation>

              <ul className="flex w-full flex-col justify-center gap-4 sm:flex-row">
                <RevealAnimation delay={0.3} direction="up" offset={20}>
                  <li className="w-full sm:w-auto">
                    <LinkButton
                      href="/iletisim"
                      className="btn btn-white btn-xl hover:btn-secondary w-full sm:w-auto shadow-lg">
                      Strateji Görüşmesi Planlayın
                    </LinkButton>
                  </li>
                </RevealAnimation>
                <RevealAnimation delay={0.4} direction="up" offset={20}>
                  <li className="w-full sm:w-auto">
                    <LinkButton
                      href="/iletisim"
                      className="btn border-white/30 bg-white/10 text-white btn-xl hover:bg-white/20 w-full backdrop-blur-md sm:w-auto">
                      Teklif Alın
                    </LinkButton>
                  </li>
                </RevealAnimation>
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Hero;

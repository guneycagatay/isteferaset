import RevealAnimation from '../animation/RevealAnimation';

const ContactMap = () => {
  return (
    <section className="md:pt-[80px] lg:pt-[100px] pb-[100px] md:pb-[150px] lg:pb-[200px]" aria-label="Konum Haritası">
      <div className="main-container">
        <RevealAnimation>
          <div className="rounded-[20px] bg-white dark:bg-background-6 p-2.5">
            <div className="w-full h-[300px] overflow-hidden rounded-2xl lg:h-[566px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.1817547987383!2d28.98491987603485!3d41.05622607134466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab71a87d5e94f%3A0xd9c8b0c8f5f3b1e0!2sHalaskargazi%20Cd.%2C%20%C5%9Ei%C5%9Fli%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1709743200000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TanıtımX Dijital Ofis Konumu - Şişli İstanbul"
              />
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default ContactMap;

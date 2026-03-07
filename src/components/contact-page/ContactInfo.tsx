'use client';

import { useState } from 'react';
import homeIcon from '@public/images/icons/home.svg';
import mailIcon from '@public/images/icons/mail-open.svg';
import phoneIcon from '@public/images/icons/phone-right.svg';
import gradientThree from '@public/images/ns-img-498.png';
import gradientTwo from '@public/images/ns-img-509.png';
import gradientOne from '@public/images/ns-img-510.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import { saveFormSubmission } from '@/app/karargah/forms/actions';

const contactInfoItems = [
  {
    id: 1,
    icon: homeIcon,
    title: 'Adresimiz',
    content: '19 Mayıs Mahallesi, Halaskargazi Caddesi, Çiftkurt No: 226/24 Şişli/İstanbul',
    gradient: gradientOne,
    gradientClass: 'top-[-187px] left-[174px] -rotate-[78deg]',
  },
  {
    id: 2,
    icon: mailIcon,
    title: 'E-posta Gönderin',
    content: 'info@tanitimx.com',
    link: 'mailto:info@tanitimx.com',
    gradient: gradientTwo,
    gradientClass: 'top-[-206px] left-[-36px] rotate-[62deg]',
  },
  {
    id: 3,
    icon: phoneIcon,
    title: 'Bizi Arayın',
    content: '0551 987 40 07',
    link: 'tel:05519874007',
    gradient: gradientThree,
    gradientClass: 'top-[-184px] left-[-185px]',
  },
];

const ContactInfo = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    number: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await saveFormSubmission({
      sourcePage: 'İletişim Sayfası',
      name: formData.fullname,
      phone: formData.number,
      details: `E-posta: ${formData.email}\nKonu: ${formData.subject}`,
      message: formData.message
    });
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ fullname: '', number: '', email: '', subject: '', message: '' });
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await saveFormSubmission({
      sourcePage: 'İletişim Sayfası (WhatsApp)',
      name: formData.fullname,
      phone: formData.number,
      details: `E-posta: ${formData.email}\nKonu: ${formData.subject}`,
      message: formData.message
    });
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ fullname: '', number: '', email: '', subject: '', message: '' });

    const whatsappMessage = `Merhaba, iletişim sayfanızdan ulaşıyorum.\n\nİsim: ${formData.fullname}\nTelefon: ${formData.number}\nE-posta: ${formData.email}\nKonu: ${formData.subject}\nMesaj: ${formData.message}`;
    const whatsappUrl = `https://wa.me/905519874007?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section
      className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-[100px]"
      aria-label="İletişim Bilgileri ve Form">
      <div className="main-container">
        <div className="space-y-[70px]">
          {/* heading  */}
          <div className="mx-auto max-w-[680px] space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <h2>Merak Ettiğiniz Soruları Yanıtlayalım</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Merak ettiğiniz birçok soru olduğunu biliyoruz. TanıtımX Dijital olarak merak ettiğiniz soruları yanıtlamak için oldukça heyecanlıyız.
              </p>
            </RevealAnimation>
          </div>
          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[70px]">
            {/* contact info cards  */}
            <div className="flex flex-col gap-8 md:flex-row lg:flex-col">
              {contactInfoItems.map((item) => (
                <RevealAnimation key={item.id} delay={0.4}>
                  <div className="bg-secondary dark:bg-background-6 relative w-full space-y-6 overflow-hidden rounded-[20px] p-11 text-center md:max-w-[371px]">
                    {/* bg overlay  */}
                    <figure
                      className={`pointer-events-none absolute size-[350px] overflow-hidden select-none ${item.gradientClass}`}>
                      <Image src={item.gradient} alt="Dekoratif gradyan kaplama" className="size-full object-cover" />
                    </figure>
                    <figure className="mx-auto size-10 overflow-hidden">
                      <Image src={item.icon} alt={`${item.title} icon`} className="size-full object-cover" />
                    </figure>
                    <div className="space-y-2.5">
                      <p className="text-heading-6 text-accent">{item.title}</p>
                      {item.link ? (
                        <p className="text-accent/60">
                          <Link href={item.link}>{item.content}</Link>
                        </p>
                      ) : (
                        <p className="text-accent/60">{item.content}</p>
                      )}
                    </div>
                  </div>
                </RevealAnimation>
              ))}
            </div>
            {/* contact form  */}
            <RevealAnimation
              delay={0.3}
              className="dark:bg-background-6 mx-auto w-full max-w-[847px] rounded-4xl bg-white p-6 md:p-8 lg:p-11">

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-primary-500/20 text-primary-500 flex items-center justify-center mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Mesajınız İletildi!</h3>
                  <p className="text-secondary/60 dark:text-accent/60">En kısa sürede sizinle iletişime geçeceğiz.</p>
                  <button onClick={() => setIsSuccess(false)} className="mt-6 text-primary-500 underline underline-offset-4 font-medium">Yeni Mesaj Gönder</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* name and phone number  */}
                  <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                    {/*  name */}
                    <div className="w-full space-y-2 lg:max-w-[364px]">
                      <label
                        htmlFor="fullname"
                        className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Adınız Soyadınız
                      </label>
                      <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        placeholder="Adınızı girin"
                        required={true}
                        value={formData.fullname}
                        onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                        autoComplete="name"
                        className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                      />
                    </div>
                    {/* number */}
                    <div className="w-full max-w-[364px] space-y-2">
                      <label
                        htmlFor="number"
                        className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Telefon Numaranız
                      </label>
                      <input
                        type="text"
                        id="number"
                        name="number"
                        placeholder="Numaranızı girin"
                        required={true}
                        value={formData.number}
                        onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                        autoComplete="tel"
                        className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                      />
                    </div>
                  </div>
                  {/* email  */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                      E-posta adresiniz
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="E-postanızı girin"
                      required={true}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      autoComplete="email"
                      className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                    />
                  </div>
                  {/* subject  */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                      Konu
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Konuyu girin"
                      required={true}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none xl:h-[41px]"
                    />
                  </div>
                  {/* message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                      Mesajınızı yazın
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={7}
                      placeholder="Mesajınızı buraya girin"
                      required={true}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="dark:bg-background-6 dark:border-stroke-7 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:focus-visible:border-stroke-4/20 placeholder:text-tagline-2 dark:placeholder:text-accent/60 dark:text-accent w-full rounded-xl border px-[18px] py-3 font-normal placeholder:font-normal focus:outline-none"
                    />
                  </div>
                  {/* terms checkbox */}
                  <fieldset className="mb-4 flex items-center gap-2">
                    <label className="flex items-center gap-x-3">
                      <input id="terms" type="checkbox" className="peer sr-only" required={true} />
                      <span className="border-stroke-3 dark:border-stroke-7 after:bg-primary-500 peer-checked:border-primary-500 relative size-4 cursor-pointer rounded-full border after:absolute after:top-1/2 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:opacity-0 peer-checked:after:opacity-100" />
                      <span className="sr-only">Kullanım şartlarını kabul ediyorum</span>
                    </label>
                    <label
                      htmlFor="terms"
                      className="text-tagline-3 text-secondary/60 dark:text-accent/60 cursor-pointer">
                      Kullanım şartlarını ve gizlilik politikasını
                      <Link href="/terms-conditions" className="text-primary-500 text-tagline-3 underline">
                        {' '}
                        okudum ve kabul ediyorum
                      </Link>
                    </label>
                  </fieldset>
                  {/* submit button */}
                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      disabled={isSubmitting || !formData.fullname || !formData.number || !formData.email || !formData.message}
                      className="btn btn-md bg-[#25D366] text-white hover:bg-[#20BE5C] border-none w-full sm:w-1/2 first-letter:uppercase before:content-none disabled:opacity-50 flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                      WhatsApp İle Gönder
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-md btn-secondary hover:btn-primary dark:btn-accent w-full sm:w-1/2 first-letter:uppercase before:content-none disabled:opacity-50">
                      {isSubmitting ? '...' : 'Gönder'}
                    </button>
                  </div>
                </form>
              )}
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;

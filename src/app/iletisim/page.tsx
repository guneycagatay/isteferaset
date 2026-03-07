import ContactInfo from '@/components/contact-page/ContactInfo';
import ContactMap from '@/components/contact-page/ContactMap';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'İletişim | Bize Ulaşın | TanıtımX',
  description: 'TanıtımX ile iletişime geçin. Dijital pazarlama, web tasarım ve SEO projeleriniz için ücretsiz danışmanlık alın. Sorularınızı yanıtlayalım.',
};

const ContactUs = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <ContactInfo />
      <ContactMap />
    </main>
  );
};

export default ContactUs;

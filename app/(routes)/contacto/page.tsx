import ContactInfo from '@/components/contacto/contact-info';
import SocialMedia from '@/components/contacto/socials';
import MapSection from '@/components/contacto/mapa';
import Title from '@/components/contacto/title';
import ContactoClient from './contact-client';

export default function Contacto() {
  return (
    <div className="min-h-screen bg-mist px-4 pt-[calc(var(--header-height)+5rem)] pb-20 md:pt-[calc(var(--header-height)+5.5rem)] md:pb-28">
      <div className="mx-auto max-w-6xl">
        <Title />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <aside className="space-y-6 lg:space-y-8">
            <ContactInfo />
            <MapSection />
            <SocialMedia />
          </aside>

          <section aria-label="Formulario de contacto del nido infantil">
            <ContactoClient />
          </section>
        </div>
      </div>
    </div>
  );
}
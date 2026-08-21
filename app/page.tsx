import Navbar from "./components/Navbar";
import { client } from "@/lib/contentful";

export default async function Home() {
  const heroResponse = await client.getEntries({
    content_type: "hero",
    limit: 1,
  });

  const serviceResponse = await client.getEntries({
    content_type: "service",
order: ["sys.createdAt"],
});
const aboutResponse = await client.getEntries({
  content_type: "about",
  limit: 1,
});

const about = aboutResponse.items[0]?.fields as any;
const whyResponse = await client.getEntries({
  content_type: "whyChooseUs",
  order: ["sys.createdAt"],
});

const whyItems = whyResponse.items;
const contactResponse = await client.getEntries({
  content_type: "contact",
  limit: 1,
});

const contact = contactResponse.items[0]?.fields as any;
 const hero = heroResponse.items[0]?.fields as any;

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <Navbar />
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: hero?.backgroundImage
            ? `linear-gradient(rgba(2,6,23,0.78), rgba(2,6,23,0.92)), url(https:${hero.backgroundImage.fields.file.url})`
            : undefined,
        }}
      >

        <div className="mx-auto flex min-h-[calc(100vh-80px)] lg:min-h-0 max-w-7xl items-center px-6 py-20 sm:py-24 lg:py-32">

          <div className="max-w-3xl">

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              IT • NETWORKING • SECURITY
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {hero?.title || "Smart Technology Solutions"}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {hero?.subtitle ||
                "Professional IT solutions for your business."}
            </p>

            <div className="mt-9">

              <a
                href="#services"
                className="inline-block rounded-lg bg-cyan-500 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                {hero?.buttonText || "Explore Services"}
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Services */}
      <section
        id="services"
        className="bg-slate-900 px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">
p
          <div className="mb-14 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              What We Do
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Our Services
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              Reliable technology solutions for your business.
            </p>

          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {serviceResponse.items.map((item: any) => {

              const image = item.fields.image;

              return (
                <article
                  key={item.sys.id}
                  className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/50"
                >

                  {image && (
                    <div className="overflow-hidden">
                      <img
                        src={`https:${image.fields.file.url}`}
                        alt={item.fields.name}
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-7">

                    <h3 className="text-2xl font-bold">
                      {item.fields.name}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-400">
                      {item.fields.description}
                    </p>

                    <a
                      href="#contact"
                      className="mt-6 inline-block font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      Learn More →
                    </a>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

  {/* About */}
<section
  id="about"
  className="px-6 py-24"
>
  <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

    {/* About Image */}
    {about?.image && (
      <div className="overflow-hidden rounded-2xl">
        <img
  src={`https:${about.image.fields.file.url}`}
  alt={about.title}
  className="h-auto max-h-[500px] w-full rounded-2xl object-cover"
 />
      </div>
    )}

    {/* About Content */}
    <div>

      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        About Us
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {about?.title || "Technology You Can Trust"}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-400">
        {about?.description ||
          "We provide professional IT infrastructure, networking, security and technical support solutions."}
      </p>

    </div>

  </div>
</section>
  

      {/* Why Choose Us */}
<section className="bg-slate-900 px-6 py-24">

  <div className="mx-auto max-w-6xl">

    <div className="mb-14 text-center">

      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Why Choose Us
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        Built for Your Business
      </h2>

    </div>

    <div className="grid gap-6 md:grid-cols-3">

      {whyItems.map((item: any) => (

        <div
          key={item.sys.id}
          className="rounded-2xl border border-slate-800 bg-slate-950 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/50"
        >

          <div className="mb-5 text-4xl">
            {item.fields.icon}
          </div>

          <h3 className="text-xl font-bold">
            {item.fields.title}
          </h3>

          <p className="mt-3 leading-7 text-slate-400">
            {item.fields.description}
          </p>

        </div>

      ))}

    </div>

  </div>
{/* Contact */}
<section
  id="contact"
  className="px-6 py-24"
>
  <div className="mx-auto max-w-5xl">

    <div className="mb-12 text-center">

      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Contact
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {contact?.title || "Get In Touch"}
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-slate-400">
        {contact?.description ||
          "Let's discuss your IT requirements."}
      </p>

    </div>

    <div className="grid gap-6 md:grid-cols-3">

      {/* Phone */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">
        <div className="text-3xl">📞</div>

        <h3 className="mt-4 font-bold">
          Phone
        </h3>

        <p className="mt-2 text-slate-400">
          {contact?.phone || "Not available"}
        </p>
      </div>

      {/* Email */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">
        <div className="text-3xl">✉️</div>

        <h3 className="mt-4 font-bold">
          Email
        </h3>

        <p className="mt-2 break-all text-slate-400">
          {contact?.email || "Not available"}
        </p>
      </div>

      {/* Address */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 text-center">
        <div className="text-3xl">📍</div>

        <h3 className="mt-4 font-bold">
          Address
        </h3>

        <p className="mt-2 text-slate-400">
          {contact?.address || "Not available"}
        </p>
      </div>

    </div>

  </div>
</section>

      </section>

      {/* Footer */}
<footer className="border-t border-slate-800 bg-slate-950 px-6 py-10">

  <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

    {/* Brand */}
    <div>
      <div className="text-xl font-bold">
        <span className="text-cyan-400">IT</span> Solutions
      </div>

      <p className="mt-2 text-sm text-slate-500">
        IT • Networking • CCTV • Support
      </p>
    </div>

    {/* Contact */}
    <div className="flex flex-col gap-2 text-sm text-slate-400 md:items-end">

      {contact?.phone && (
        <a
          href={`tel:${contact.phone}`}
          className="hover:text-cyan-400"
        >
          📞 {contact.phone}
        </a>
      )}

      {contact?.email && (
        <a
          href={`mailto:${contact.email}`}
          className="hover:text-cyan-400"
        >
          ✉️ {contact.email}
        </a>
      )}

    </div>

  </div>

  <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-600">
    © {new Date().getFullYear()} IT Solutions. All rights reserved.
  </div>

</footer>

    </main>
  );
}

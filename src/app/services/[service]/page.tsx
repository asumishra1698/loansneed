import HomeBanner from "@/components/Banner";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import serviceDetails, { ServiceKey } from "../serviceDetails";
import FAQList from "@/components/FAQList";
import TestimonialsSlider from "@/components/TestimonialsSlider";

export async function generateMetadata({ params }: { params: { service: string } }): Promise<Metadata> {
  const { service } = await params;
  const key = service as ServiceKey;
  const details = serviceDetails[key];
  if (!details) {
    return {
      title: "Service Not Found",
      description: "Requested service does not exist."
    };
  }
  return {
    title: details.title,
    description: details.metadescription
  };
}

export default async function ServicePage({ params }: { params: { service: string } }) {
  const { service } = await params;
  const key = service as ServiceKey;
  const details = serviceDetails[key];
  if (!details) return notFound();

  return (
    <div className="flex flex-col min-h-screen font-sans dark:bg-black">
      <HomeBanner title={details.title} features={details.features} bgImage={details.bgImage} formTitle={`Apply for ${details.title}`} />
      <nav className="max-w-full mx-auto px-20 py-4 text-sm text-gray-600" aria-label="Breadcrumb">
        <ol className="list-reset flex">
          <li><a href="/" className="hover:underline text-green-700">Home</a></li>
          <li><span className="mx-2">/</span></li>
          <li><a href="/services" className="hover:underline text-green-700">Services</a></li>
          <li><span className="mx-2">/</span></li>
          <li className="text-gray-800 font-semibold">{details.title}</li>
        </ol>
      </nav>
      <section className="max-w-full mx-auto py-10 px-2 md:px-20">
        <h2 className="text-2xl font-bold mb-4 text-green-700">About {details.title}</h2>

        {details.paragraph1 && (
          <div
            className="text-gray-600 mb-4 text-justify"
            dangerouslySetInnerHTML={{
              __html:
                details.paragraph1.split(' ').length > 150
                  ? details.paragraph1.split(' ').slice(0, 150).join(' ') + '...'
                  : details.paragraph1
            }}
          />
        )}

        {details.paragraph2 && (
          <div
            className="text-gray-600 mb-8 text-justify"
            dangerouslySetInnerHTML={{
              __html:
                details.paragraph2.split(' ').length > 150
                  ? details.paragraph2.split(' ').slice(0, 150).join(' ') + '...'
                  : details.paragraph2
            }}
          />
        )}

        {/* Documents Section */}
        {details.documents && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2 text-green-700">Documents Required</h3>
            <div className="text-gray-600">
              {(() => {
                if (/<li[ >]/i.test(details.documents)) {
                  const liTick = `<span style=\"display:inline-block;vertical-align:middle;margin-right:6px;\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6 10.5L9 13.5L14 8.5\" stroke=\"#22c55e\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></svg></span>`;
                  const html = details.documents.replace(/<li(.*?)>/gi, `<li$1>${liTick}`);
                  return <span dangerouslySetInnerHTML={{ __html: html }} />;
                } else {
                  return details.documents.split(/<br\s*\/?>(\s*)?/i).map((doc, idx) =>
                    doc.trim() ? (
                      <div key={idx} className="flex items-start gap-2 mb-1">
                        <span className="mt-1">
                          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 10.5L9 13.5L14 8.5" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: doc }} />
                      </div>
                    ) : null
                  );
                }
              })()}
            </div>
          </div>
        )}

        {details.faqs && details.faqs.length > 0 && (
          <div className="mt-12">
            <FAQList faqs={details.faqs} />
          </div>
        )}
      </section>
      <TestimonialsSlider
        serviceFilter={details.title}
        showFilterDropdown={false}
      />
    </div>
  );
}

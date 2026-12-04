import { FxLegalDocument } from "@/components/freight/pages/legal/legal-document";
import { FxRegister } from "@/components/freight/pages/legal/register";
import { company } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";

export const generateMetadata = metadataFor("legal");

export default async function LegalNoticePage({ params }: PageProps<"/[locale]/legal">) {
  const { locale, content } = await loadPage(params);
  const { operator } = content.legal;

  // Only confirmed company facts are shown; anything not yet supplied renders the pending state.
  const register = (
    <FxRegister
      pending={operator.pending}
      rows={[
        { label: operator.legalName, value: company.legalName },
        { label: operator.registeredOffice, value: company.registeredOffice },
        { label: operator.registration, value: company.registration },
        { label: operator.hosting, value: company.hostingProvider },
        {
          label: operator.email,
          value: company.email && (
            <a href={`mailto:${company.email}`} className="text-fx-brand underline decoration-fx-brand/35 underline-offset-4 hover:decoration-fx-brand">
              {company.email}
            </a>
          ),
        },
      ]}
    />
  );

  return <FxLegalDocument locale={locale} route="legal" doc={content.legal} content={content} slots={{ operator: register }} />;
}

import { createCollectionHandlers } from '@/lib/admin-crud';
import { DEFAULT_CERTIFICATES, getCertificatesData } from '@/lib/portfolio-data';

function normalizeCertificate(body) {
  return {
    title: String(body.title || '').trim(),
    issuer: String(body.issuer || '').trim(),
    description: String(body.description || '').trim(),
    category: String(body.category || 'AI & Cloud').trim(),
    badge: String(body.badge || 'Certificate').trim(),
    folder: String(body.folder || 'general').trim(),
    educationRef: String(body.educationRef || '').trim(),
    image: String(body.image || '').trim(),
    pdf: String(body.pdf || '').trim(),
  };
}

const handlers = createCollectionHandlers({
  collectionName: 'certificates',
  getItems: getCertificatesData,
  defaultIds: DEFAULT_CERTIFICATES.map((c) => c.id),
  prepareCreate: normalizeCertificate,
  prepareUpdate: normalizeCertificate,
});

export const { GET, POST, PUT, DELETE } = handlers;

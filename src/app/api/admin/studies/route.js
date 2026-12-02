import { createCollectionHandlers } from '@/lib/admin-crud';
import { DEFAULT_STUDIES, getStudiesData } from '@/lib/portfolio-data';

function normalizeStudy(body) {
  return {
    title: String(body.title || '').trim(),
    institution: String(body.institution || '').trim(),
    description: String(body.description || '').trim(),
    category: String(body.category || 'Academic').trim(),
    grade: String(body.grade || '').trim(),
    period: String(body.period || '').trim(),
    image: String(body.image || '/study/10th.png').trim(),
    pdf: String(body.pdf || '').trim(),
  };
}

const handlers = createCollectionHandlers({
  collectionName: 'studies',
  getItems: getStudiesData,
  defaultIds: DEFAULT_STUDIES.map((s) => s.id),
  prepareCreate: normalizeStudy,
  prepareUpdate: normalizeStudy,
});

export const { GET, POST, PUT, DELETE } = handlers;

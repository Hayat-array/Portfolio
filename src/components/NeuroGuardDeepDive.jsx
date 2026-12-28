'use client';

import { ProjectDeepDive } from './ProjectDeepDive';
import { getRepositoryAudit } from '@/lib/repository-audit';

export function NeuroGuardDeepDive({ project }) {
  const audit = getRepositoryAudit(project?.id || 'neuroguard-ai');
  return <ProjectDeepDive project={project || { id: 'neuroguard-ai', title: 'NeuroGuard AI' }} audit={audit} />;
}

'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  FaBootstrap,
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaReact,
  FaServer,
} from 'react-icons/fa';
import {
  SiAuth0,
  SiCanva,
  SiCplusplus,
  SiFirebase,
  SiGithubcopilot,
  SiMeta,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiOpenai,
  SiPerplexity,
  SiPycharm,
  SiReplit,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';
import { Section } from './section';

export const skillsList = [
  // AI, Machine Learning & Data Science (prioritized first)
  { name: 'Python', icon: 'python' },
  { name: 'Machine Learning', icon: 'machine learning' },
  { name: 'Jupyter Notebook', icon: 'jupyter notebook' },
  { name: 'Anaconda', icon: 'anaconda' },
  { name: 'Kaggle', icon: 'kaggle' },
  { name: 'Google Colab', icon: 'google colab' },

  // Generative AI, LLMs & AI Tools
  { name: 'ChatGPT', icon: 'chatgpt' },
  { name: 'Claude', icon: 'claude' },
  { name: 'Gemini', icon: 'gemini' },
  { name: 'DeepSeek', icon: 'deepseek' },
  { name: 'Perplexity', icon: 'perplexity' },
  { name: 'Mistral', icon: 'mistral' },
  { name: 'Qwen', icon: 'qwen' },
  { name: 'Grok', icon: 'grok' },
  { name: 'Kimi AI', icon: 'kimi' },
  { name: 'Google AI Studio', icon: 'google ai studio' },
  { name: 'GitHub Copilot', icon: 'copilot' },
  { name: 'Cursor', icon: 'cursor' },
  { name: 'Antigravity', icon: 'antigravity' },
  { name: 'Qoder', icon: 'qoder' },
  { name: 'Blackbox AI', icon: 'blackbox ai' },
  { name: 'Z AI', icon: 'z ai' },
  { name: 'ElevenLabs', icon: 'elevenlabs' },
  { name: 'Meta AI', icon: 'meta ai' },

  // Core Programming, Backend & Databases
  { name: 'C/C++', icon: 'c/c++' },
  { name: 'DSA', icon: 'dsa' },
  { name: 'Node.js', icon: 'node.js' },
  { name: 'Express.js', icon: 'express.js' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Auth.js', icon: 'auth.js' },
  { name: 'PHP', icon: 'php' },
  { name: 'XAMPP', icon: 'xampp' },
  { name: 'Firebase', icon: 'firebase' },

  // Frontend
  { name: 'React.js', icon: 'react' },
  { name: 'Next.js', icon: 'next.js' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css' },
  { name: 'Bootstrap', icon: 'bootstrap' },

  // Tools & Cloud
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'VS Code', icon: 'vscode' },
  { name: 'PyCharm', icon: 'pycharm' },
  { name: 'Vercel', icon: 'vercel' },
  { name: 'Netlify', icon: 'netlify' },
  { name: 'Replit', icon: 'replit' },
  { name: 'Canva', icon: 'canva' },
  { name: 'Microsoft Word', icon: 'word' },
  { name: 'Microsoft PowerPoint', icon: 'powerpoint' },
  { name: 'Microsoft Excel', icon: 'excel' },
];

const iconMap = {
  html: <FaHtml5 className="h-9 w-9 text-[#E34F26]" />,
  css: <FaCss3Alt className="h-9 w-9 text-[#1572B6]" />,
  javascript: <FaJs className="h-9 w-9 text-[#F7DF1E]" />,
  react: <FaReact className="h-9 w-9 text-[#087EA4] dark:text-[#61DAFB]" />,
  'next.js': <SiNextdotjs className="h-9 w-9 text-black dark:text-white" />,
  bootstrap: <FaBootstrap className="h-9 w-9 text-[#7952B3]" />,
  tailwindcss: <SiTailwindcss className="h-9 w-9 text-[#06B6D4]" />,
  'express.js': (
    <img src="https://cdn.simpleicons.org/express" alt="Express.js" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain dark:invert" />
  ),
  mongodb: <SiMongodb className="h-9 w-9 text-[#13AA52]" />,
  php: <FaPhp className="h-9 w-9 text-[#777BB4]" />,
  xampp: <FaServer className="h-9 w-9 text-[#FB7A24]" />,
  mysql: <SiMysql className="h-9 w-9 text-[#00758F] dark:text-[#4479A1]" />,
  'node.js': <FaNodeJs className="h-9 w-9 text-[#339933]" />,
  'c/c++': <SiCplusplus className="h-9 w-9 text-[#00599C] dark:text-[#659AD2]" />,
  dsa: <FaCode className="h-9 w-9 text-[#F43F5E]" />,
  git: <FaGitAlt className="h-9 w-9 text-[#F05032]" />,
  github: <FaGithub className="h-9 w-9 text-black dark:text-white" />,
  vscode: (
    <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" alt="VS Code" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  pycharm: <SiPycharm className="h-9 w-9 text-[#21D789]" />,
  'machine learning': (
    <img src="https://cdn.simpleicons.org/tensorflow" alt="Machine Learning" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  python: <FaPython className="h-9 w-9 text-[#3776AB] dark:text-[#60A5FA]" />,
  anaconda: (
    <img src="https://icon.icepanel.io/Technology/svg/Anaconda.svg" alt="Anaconda" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  'jupyter notebook': (
    <img src="https://cdn.simpleicons.org/jupyter" alt="Jupyter Notebook" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  'auth.js': <SiAuth0 className="h-9 w-9 text-[#EB5424]" />,
  antigravity: (
    <img src="/antigravity_logo.png" alt="Antigravity" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  chatgpt: <SiOpenai className="h-9 w-9 text-[#10A37F]" />,
  claude: (
    <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/claude-color.png" alt="Claude" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  gemini: (
    <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/gemini-color.png" alt="Gemini" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  deepseek: (
    <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/deepseek-color.png" alt="DeepSeek" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  grok: (
    <img src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-avatar/avatars/grok.webp" alt="Grok" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  kimi: (
    <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/kimi-color.png" alt="Kimi AI" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain dark:invert" />
  ),
  perplexity: <SiPerplexity className="h-9 w-9 text-[#1FB8CD]" />,
  vercel: <SiVercel className="h-9 w-9 text-black dark:text-white" />,
  netlify: <SiNetlify className="h-9 w-9 text-[#00C7B7]" />,
  firebase: <SiFirebase className="h-9 w-9 text-[#FFCA28]" />,
  'meta ai': <SiMeta className="h-9 w-9 text-[#0081FB]" />,
  copilot: <SiGithubcopilot className="h-9 w-9 text-[#8B5CF6]" />,
  replit: <SiReplit className="h-9 w-9 text-[#F26207]" />,
  'z ai': (
    <img src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-avatar/avatars/zai.webp" alt="Z AI" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  elevenlabs: (
    <img src="https://static.vecteezy.com/system/resources/previews/067/941/726/non_2x/elevenlabs-symbol-rounded-hd-free-png.png" alt="ElevenLabs" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  canva: <SiCanva className="h-9 w-9 text-[#00C4CC]" />,
  word: (
    <img src="https://mailmeteor.com/logos/assets/PNG/Microsoft_Office_Word_Logo_512px.png" alt="Microsoft Word" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  powerpoint: (
    <img src="https://mailmeteor.com/logos/assets/PNG/Microsoft_Office_PowerPoint_Logo_128px.png" alt="Microsoft PowerPoint" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  excel: (
    <img src="https://mailmeteor.com/logos/assets/PNG/Microsoft_Office_Excel_Logo_128px.png" alt="Microsoft Excel" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  cursor: (
    <img src="https://www.cursor.sh/favicon.ico" alt="Cursor" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  'blackbox ai': (
    <img src="https://www.blackbox.ai/favicon.ico" alt="Blackbox AI" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  mistral: (
    <img
      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACUCAMAAADMOLmaAAAAw1BMVEX////hBQD/ggX/rwD6UA//2ADysbH/iBv/1QD/hQD/rQD/qgD7ZR3zt7f/7bH/0AD/4s7wOgv/8Nz6QwD/dAD/4W3/xG3/uk3/zYb/eAD8pZP/6JP/9+r8gW36SgD+6OP7ZTz9x7v+3db6OQD97+7jLSzmTUzthob1wsH/9df/pG3/8sf/4GX/3n//5bD/tj38j237Xgj9nXf+0Lj8cjf+uZr+xKj8iXL7XTPxYFDxeGz2raXynpvwJgDiGhjlQ0P30dF8LevqAAABY0lEQVR4nO3XyVKDQBhFYTKRMCSocSJiooKaOMd5ivr+T2XplpuSptHCqnPWf93+WOI4RERERET0J50OVDP74UQOD8yHznqqHXvhLJLL5kMbHVElwp5cRogQIUKECBEiRIgQYS2FnVoJI9X5mkxPJPL2Qg5H5sLNwBcFsstETmzra7XrByWEfqto/tYyYeGJFkKECBEiRIgQIUKECBFWKWwtExpMlBCeeN3ieU2VwUA3LiGUj/5aCBEiRIgQIUKECBEiRFhA6Ima66pYnXpebHBcQng1D/PNr1dUN7fiNgzv5PG9Gg7H5sLdcTvfcCRvJ3vqeLwvjw9ScdtOESJEiBAhQoQIESJEiPCnHkyEj+kwX1qZsC97WhUtnuWtO5K9yOPXhVzWw9kXMHtr2PaeyU8/th5uTL+Fh9Y7RwgRIkSIECFChAgRIvxXwtr/pzh917apBDof1sPuRC8TEREREVH5PgEZCcxDs57UzQAAAABJRU5ErkJggg=="
      alt="Mistral"
      width={36}
      height={36}
      loading="lazy"
      className="h-9 w-9 object-contain"
    />
  ),
  'google ai studio': (
    <img src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-avatar/avatars/aistudio.webp" alt="Google AI Studio" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain dark:invert" />
  ),
  qwen: (
    <img src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/light/qwen-color.png" alt="Qwen" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain" />
  ),
  kaggle: (
    <img src="https://cdn.simpleicons.org/kaggle" alt="Kaggle" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
  qoder: (
    <img src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/light/qoder-color.png" alt="Qoder" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-md object-contain dark:invert" />
  ),
  'google colab': (
    <img src="https://colab.research.google.com/img/favicon.ico" alt="Google Colab" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
  ),
};

const groupNames = ['All', 'AI & Data', 'GenAI & LLMs', 'Backend & Databases', 'Frontend', 'Tools'];

function getSkillGroup(skill) {
  const name = String(skill.name || '').toLowerCase();
  if (/python|machine learning|jupyter|anaconda|kaggle|colab|tensorflow|deep learning|numpy|pandas|data/.test(name)) {
    return 'AI & Data';
  }
  if (/chatgpt|claude|gemini|deepseek|grok|kimi|perplexity|meta ai|copilot|z ai|elevenlabs|blackbox|mistral|google ai studio|qwen|antigravity|cursor|qoder|rag|llm|agent/.test(name)) {
    return 'GenAI & LLMs';
  }
  if (/node|express|mongo|mysql|php|xampp|auth|firebase|c\/c\+\+|dsa|database|sql/.test(name)) {
    return 'Backend & Databases';
  }
  if (/html|css|javascript|react|next|bootstrap|tailwind/.test(name)) {
    return 'Frontend';
  }
  return 'Tools';
}

function getRelatedProjects(skill, projects) {
  const name = String(skill.name || '').toLowerCase();
  const aliases = {
    'react.js': ['react'],
    'next.js': ['next.js'],
    'tailwind css': ['tailwind'],
    'machine learning': ['machine learning', 'tensorflow', 'scikit-learn', 'deep learning', 'rag', 'ai'],
    'jupyter notebook': ['jupyter', 'python', 'pandas'],
    'google colab': ['python', 'tensorflow', 'machine learning'],
    'express.js': ['express', 'node.js'],
    'node.js': ['node.js', 'express'],
    'auth.js': ['auth', 'nextauth', 'jwt'],
    git: ['git', 'github'],
    'c/c++': ['c++', 'c/c++'],
  };
  const needles = aliases[name] || [name];
  return projects
    .filter((project) => (project.tags || []).some((tag) => needles.some((needle) => String(tag).toLowerCase().includes(needle))))
    .slice(0, 6);
}

const PRIORITY_RANK = new Map(skillsList.map((item, idx) => [item.name.toLowerCase(), idx]));

function SkillLogo({ skill }) {
  const key = String(skill.icon || skill.name || '').toLowerCase();
  return iconMap[key] || <FaCode className="h-8 w-8 text-primary" />;
}

export function SkillsSection({ skills, projects = [], contact = {} }) {
  const list = useMemo(() => {
    const raw = skills?.items?.length ? skills.items : skillsList;
    return [...raw].sort((a, b) => {
      const ra = PRIORITY_RANK.get(String(a.name || '').toLowerCase()) ?? 999;
      const rb = PRIORITY_RANK.get(String(b.name || '').toLowerCase()) ?? 999;
      return ra - rb;
    });
  }, [skills?.items]);

  const [activeGroup, setActiveGroup] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showAllSkills, setShowAllSkills] = useState(false);

  const visibleSkills = useMemo(
    () => (activeGroup === 'All' ? list : list.filter((skill) => getSkillGroup(skill) === activeGroup)),
    [activeGroup, list],
  );
  const limit = activeGroup === 'All' ? 18 : 18;
  const shownSkills = showAllSkills ? visibleSkills : visibleSkills.slice(0, limit);
  const relatedProjects = selectedSkill ? getRelatedProjects(selectedSkill, projects) : [];

  return (
    <Section id="skills" className="scroll-mt-24 bg-secondary/40 fade-in-up">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-8 max-w-xl">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Tools and practice</p>
          <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Technologies I work with</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            AI, data science, generative AI, and full-stack tools. Select any card to view related projects.
          </p>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter skills by category">
          {groupNames.map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={activeGroup === group}
              onClick={() => {
                setActiveGroup(group);
                setSelectedSkill(null);
                setShowAllSkills(false);
              }}
              className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                activeGroup === group
                  ? 'border-transparent bg-gradient-to-r from-[#6d28d9] via-[#8400ff] to-[#c026d3] text-white shadow-sm'
                  : 'border-border bg-card/85 text-muted-foreground hover:border-primary/35 hover:text-foreground'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {shownSkills.map((skill) => {
            const selected = selectedSkill?.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedSkill((current) => (current?.name === skill.name ? null : skill))}
                className={`group flex flex-col items-center justify-center gap-2.5 rounded-2xl border bg-card px-3 py-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#6366f1]/60 hover:shadow-[0_14px_30px_-18px_rgba(99,102,241,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  selected
                    ? 'border-[#8400ff] bg-primary/[0.04] shadow-[0_0_0_2px_rgba(132,0,255,0.2)]'
                    : 'border-border'
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                  <SkillLogo skill={skill} />
                </span>
                <span className="line-clamp-2 text-[12px] font-semibold leading-4 text-foreground">
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>

        {visibleSkills.length > limit && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAllSkills((current) => !current)}
              className="rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-[#6366f1]/50 hover:text-primary"
            >
              {showAllSkills ? 'Show fewer skills' : `Show all ${visibleSkills.length} skills`}
            </button>
          </div>
        )}

        {selectedSkill && (
          <div className="mt-6 rounded-2xl border border-primary/25 bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center">
                  <SkillLogo skill={selectedSkill} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Related projects</p>
                  <h3 className="text-sm font-semibold text-foreground">{selectedSkill.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>
            {relatedProjects.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id || project.title}
                    href={project.id ? `/projects/${encodeURIComponent(project.id)}` : '/#projects'}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-[#6366f1]/50 hover:text-primary"
                  >
                    {project.title}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-muted-foreground">No current project is tagged with this skill yet.</p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border/70 pt-5">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Coding profiles</span>
          {[
            ['GitHub', contact.githubUrl || 'https://github.com/Hayat-array'],
            ['LinkedIn', contact.linkedinUrl],
            ['LeetCode', contact.leetcodeUrl || 'https://leetcode.com/u/Hayat-Ali/'],
          ]
            .filter(([, href]) => href)
            .map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
        </div>
      </div>
    </Section>
  );
}

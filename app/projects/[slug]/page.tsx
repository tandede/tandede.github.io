import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PiFileText, PiGithubLogo, PiGlobeHemisphereWest } from 'react-icons/pi';
import DetailPage from '../../detail-page';
import { featuredProjects } from '../../project-data';
import ProjectShowcase, { ProjectHeroAside } from '../../project-showcase';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = `${project.title}｜代表项目｜ZHEWEN TAN`;
  const description = project.intro;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: { title, description, url: `/projects/${project.slug}/`, images: [], type: 'article' },
    twitter: { card: 'summary', title, description, images: [] },
  };
}

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = featuredProjects[index];
  const previous = featuredProjects[index - 1];
  const next = featuredProjects[index + 1];

  return <DetailPage
    category="FEATURED PROJECT"
    title={project.title}
    subtitle={project.subtitle}
    intro={project.intro}
    accent={project.accent}
    highlight={project.highlight}
    externalHref={project.href}
    externalLabel={project.slug === 'nl2repo-bench' ? '查看 GitHub 项目' : '查看项目主页'}
    externalIcon={project.slug === 'nl2repo-bench' ? <PiGithubLogo aria-hidden="true" /> : <PiGlobeHemisphereWest aria-hidden="true" />}
    secondaryExternal={project.paperHref !== project.href ? {
      href: project.paperHref,
      label: project.slug === 'self-developing-agents' ? '查看预印本' : '查看论文',
      icon: <PiFileText aria-hidden="true" />,
    } : undefined}
    backHref={`/#project-${project.slug}`}
    backLabel="返回代表项目"
    contentHref="#project-showcase"
    contentLabel="进入项目"
    heroAside={<ProjectHeroAside slug={project.slug} />}
    pageClassName={`featured-detail featured-${project.slug}`}
    showcase={<ProjectShowcase project={project} />}
    previous={previous ? { href: `/projects/${previous.slug}/`, label: previous.title } : undefined}
    next={next ? { href: `/projects/${next.slug}/`, label: next.title } : undefined}
    previousBoundaryHref={`/#project-${featuredProjects[0].slug}`}
    nextBoundaryHref={`/#project-${featuredProjects[featuredProjects.length - 1].slug}`}
  />;
}

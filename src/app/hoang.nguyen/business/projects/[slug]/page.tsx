import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudyProjects } from "@/data/caseStudies";
import content from "@/data/caseStudyContent.json";
import screens from "@/data/caseStudyScreens.json";
import CaseStudyNarrative, { type NarrativeNode } from "@/components/CaseStudyNarrative";
import Navigation from "@/components/Navigation";
import CaseStudySystem from "@/components/CaseStudySystem";
import PhoneFrame from "@/components/PhoneFrame";
import styles from "@/components/case-study.module.css";

type CaseSlug = keyof typeof content;
type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(content).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudyProjects.find((item) => item.slug === slug);
  return { title: `${project?.name ?? "Project"} — Case Study | Hoang Nguyen`, description: project?.description };
}

export default async function ProjectCaseStudy({ params }: Params) {
  const { slug } = await params;
  if (!Object.hasOwn(content, slug)) notFound();
  const study = content[slug as CaseSlug];
  const project = caseStudyProjects.find((item) => item.slug === slug)!;
  const gallery = screens[slug as keyof typeof screens];
  const heroScreen = gallery.find((screen) => screen.src === project.thumbnail) ?? gallery[0];

  return (
    <div className={styles.page}>
      <Navigation mode="business" />
      <main id="main-content">
        <div className={styles.hero}>
          <p className={styles.eyebrow}>Product design · Case study</p>
          <h1>{project.name}</h1>
          <p className={styles.summary}>{project.description}</p>
          <div className={styles.meta}><span>{project.category}</span><span>{project.role}</span></div>
        </div>
        <div className={styles.heroPreview}>
          {slug === "myhealth360" ? (
            <div className={styles.phonePreview}>
              {[gallery[0], gallery[3], gallery[2]].map((screen) => (
                <div className={styles.heroPhone} key={screen.src}>
                  <PhoneFrame screen={screen} interactive={false} />
                </div>
              ))}
            </div>
          ) : (
            <Image src={heroScreen.src} alt={heroScreen.title} width={heroScreen.width} height={heroScreen.height} sizes="(min-width: 1360px) 1236px, 100vw" priority unoptimized />
          )}
        </div>
        <div className={styles.layout}>
          <nav className={styles.toc} aria-label={`${project.name} case study contents`}>
            <div className={styles.tocHeader}>
              <Link className={styles.tocBack} href="/hoang.nguyen/business#projects" scroll={false}><span aria-hidden="true">←</span> All projects</Link>
              <h2 className={styles.tocProjectName}>{project.name}</h2>
            </div>
            <div className={styles.tocLinks}>{study.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.key === "intro" ? "Project info" : section.label}</a>)}</div>
          </nav>
          <div>
            {study.sections.map((section) => (
              <section className={styles.section} id={section.id} key={section.id}>
                {section.key === "mockups" && (
                  <>
                    <h2 className={styles.galleryHeading}>Original interface screens</h2>
                    <div className={`${styles.gallery} ${slug === "myhealth360" ? styles.portraitGallery : ""}`}>
                      {gallery.map((screen) => (
                        <figure className={`${styles.screen} ${screen.width > screen.height ? styles.landscape : ""}`} key={screen.src}>
                          {slug === "myhealth360" && screen.width < screen.height ? <PhoneFrame screen={screen} /> : <a className={styles.imageLink} href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${screen.title} at full size`}>
                            <Image src={screen.src} alt={screen.title} width={screen.width} height={screen.height} unoptimized sizes={slug === "myhealth360" ? "(min-width: 1024px) 420px, (min-width: 601px) 45vw, 100vw" : "(min-width: 1360px) 970px, 100vw"} />
                          </a>}
                          <figcaption className={styles.caption}><h3>{screen.title}</h3><p>{screen.description}</p>{slug === "myhealth360" && screen.width < screen.height && <p className={styles.phoneHint}>Scroll inside the phone · <a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${screen.title} at full size`}>View full screen ↗</a></p>}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </>
                )}
                {section.key === "design-system" ? <CaseStudySystem slug={slug as CaseSlug} /> : <CaseStudyNarrative body={section.body as unknown as NarrativeNode[]} />}
              </section>
            ))}
          </div>
        </div>
      </main>
      <footer className={styles.footer}><Link className={styles.back} href="/hoang.nguyen/business#projects" scroll={false}>Back to all projects</Link></footer>
    </div>
  );
}

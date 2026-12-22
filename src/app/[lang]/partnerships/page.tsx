import { getT, tMeta } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Medallion from "@/components/shared/Medallion";
import { partnerGroups, siteHref, siteLabel, type Partner } from "@/data/partners";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return tMeta({
    title: "Partners & Affiliations — UAECNE",
    description:
      "The UAECNE's Armenian, regional and international partner churches and organizations, with links to their websites.",
  });
}

function CardBody({ partner, cta }: { partner: Partner; cta: string | null }) {
  return (
    <>
      {partner.logo ? (
        <span className={styles.logo} style={partner.logo.bg ? { background: partner.logo.bg } : undefined}>
          {/* The name is written right below, so the logo adds nothing for screen readers. */}
          <Image
            src={`/partners/${partner.logo.id}.webp`}
            alt=""
            width={partner.logo.width}
            height={partner.logo.height}
            unoptimized
          />
        </span>
      ) : (
        <span className={`${styles.logo} ${styles.noLogo}`} aria-hidden="true">
          {partner.short ?? (
            <svg className={styles.noLogoIcon}>
              <use href="#ic-people" />
            </svg>
          )}
        </span>
      )}
      <span className={styles.name}>{partner.name}</span>
      {cta && (
        <span className={styles.cta}>
          {cta}
          <svg className={styles.ctaIcon} aria-hidden="true">
            <use href="#ic-arrow" />
          </svg>
        </span>
      )}
    </>
  );
}

export default async function PartnershipsPage() {
  const tx = await getT();

  return (
    <>
      <section className={styles.hero}>
        <Medallion size={220} className={`${styles.med} ${styles.medLeft}`} />
        <Medallion size={220} className={`${styles.med} ${styles.medRight}`} />
        <div className={styles.heroInner}>
          <h1 className={styles.heroHeading}>{tx("Partners & Affiliations")}</h1>
          <nav className={styles.jump} aria-label={tx("Partners & Affiliations")}>
            {partnerGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className={styles.jumpLink}>
                {tx(g.title)}
                <span className={styles.jumpCount}>{g.partners.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {partnerGroups.map((group, gi) => (
        <section key={group.id} id={group.id} className={`${styles.section} ${gi % 2 ? styles.wash : ""}`}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <div className={styles.eyebrow}>
                {String(gi + 1).padStart(2, "0")} · {group.partners.length} {tx("organizations")}
              </div>
              <h2 className={styles.heading}>{tx(group.title)}</h2>
              <span className={styles.rule} aria-hidden="true" />
            </div>

            <ul className={styles.grid}>
              {group.partners.map((p) => (
                <li key={p.name} className={styles.item}>
                  {p.page ? (
                    <Link href={p.page} className={`${styles.card} ${styles.linked}`}>
                      <CardBody partner={p} cta={tx("Read more")} />
                    </Link>
                  ) : p.site ? (
                    <a
                      href={siteHref(p.site)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.card} ${styles.linked}`}
                    >
                      <CardBody partner={p} cta={siteLabel(p.site)} />
                    </a>
                  ) : (
                    <div className={styles.card}>
                      <CardBody partner={p} cta={null} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <p className={styles.note}>{tx("Website links open the organization’s own site in a new tab.")}</p>
    </>
  );
}

import { getT, tMeta } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Medallion from "@/components/shared/Medallion";
import { partnerGroups, siteHref, type Partner } from "@/data/partners";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return tMeta({
    title: "Partners & Affiliations — UAECNE",
    description:
      "The UAECNE's Armenian, regional and international partner churches and organizations, with links to their websites.",
  });
}

// Gives every logo about the same visual weight, whatever its shape.
function logoSize({ width, height }: { width: number; height: number }) {
  const ratio = width / height;
  const w = Math.min(Math.sqrt(8600 * ratio), 184, 92 * ratio);
  return { width: Math.round(w), height: Math.round(w / ratio) };
}

function Tile({ partner, linked }: { partner: Partner; linked: boolean }) {
  const arrow = linked && (
    <svg className={styles.arrow} aria-hidden="true">
      <use href="#ic-arrow" />
    </svg>
  );
  if (!partner.logo) {
    return (
      <span className={styles.wordmark}>
        {partner.name}
        {arrow}
      </span>
    );
  }
  return (
    <>
      <span className={styles.logo}>
        {/* The name is written right below, so the logo adds nothing for screen readers. */}
        <Image src={`/partners/${partner.logo.id}.webp`} alt="" {...logoSize(partner.logo)} unoptimized />
      </span>
      <span className={styles.name}>
        {partner.name}
        {arrow}
      </span>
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
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className={styles.page}>
        {partnerGroups.map((group) => (
          <section key={group.id} id={group.id} className={styles.section}>
            <h2 className={styles.heading}>{tx(group.title)}</h2>
            <ul className={styles.grid}>
              {group.partners.map((p) => (
                <li key={p.name} className={styles.item}>
                  {p.page ? (
                    <Link href={p.page} className={`${styles.tile} ${styles.linked}`}>
                      <Tile partner={p} linked />
                    </Link>
                  ) : p.site ? (
                    <a
                      href={siteHref(p.site)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.tile} ${styles.linked}`}
                    >
                      <Tile partner={p} linked />
                    </a>
                  ) : (
                    <div className={styles.tile}>
                      <Tile partner={p} linked={false} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

// UAECNE Partners & Affiliations.
// Source: "UAECNE PARTNERS & AFFILIATIONS", Rev. L. Nishan Bakalian
// (Coordinator of Church Relations), checked with Rev. Dr. Paul Haidostian,
// emailed to Garbis 18 Dec 2026 and forwarded to Yeghia 22 Dec 2026.
// Names, grouping and order are exactly as sent. An Armenian version of the
// list is to follow from Rev. Bakalian; until then the Armenian page shows
// these names as written here.

export type Partner = {
  name: string;
  // Website as given in the source, without the protocol.
  site?: string;
  // A page on this site about the partner.
  page?: string;
  // The partner's own logo, taken from its official website on 22 Dec 2026.
  // `bg` is set for logos made for a coloured or dark background.
  logo?: { id: string; width: number; height: number; bg?: string };
  // Shown in place of a logo until UAECNE supplies one.
  short?: string;
};

export type PartnerGroup = {
  id: "armenian" | "regional" | "international";
  title: string;
  partners: Partner[];
};

export const partnerGroups: PartnerGroup[] = [
  {
    id: "armenian",
    title: "Armenian Partners",
    partners: [
      {
        name: "Armenian Evangelical Union of North America (AEUNA)",
        site: "aeuna.org",
        logo: { id: "aeuna", width: 239, height: 240, bg: "#0a6e87" },
      },
      { name: "Armenian Evangelical World Council (AEWC)", short: "AEWC" },
      {
        name: "Armenian Missionary Association of America (AMAA)",
        site: "amaa.org",
        logo: { id: "amaa", width: 520, height: 63 },
      },
      {
        name: "Armenian Missionary Association of Canada (AMAC)",
        logo: { id: "amac", width: 476, height: 240 },
      },
      {
        name: "Armenian Missionary Association of Australia (AMAAus)",
        logo: { id: "amaaus", width: 520, height: 205 },
      },
      { name: "Armenian Theological Students’ Aid (ATSA)", short: "ATSA" },
      {
        name: "Calouste Gulbenkian Foundation",
        site: "gulbenkian.pt",
        logo: { id: "gulbenkian", width: 520, height: 79, bg: "#1f1f1f" },
      },
      { name: "EHLAN (Société Libano Arménienne d’entraide pour l’habitat)", short: "EHLAN" },
      {
        name: "Evangelical Church of Armenia (ECA)",
        site: "eca.am",
        logo: { id: "eca", width: 146, height: 240, bg: "#1f1f1f" },
      },
      {
        name: "Howard Karagheusian Commemorative Corporation",
        site: "thkcc.org",
        logo: { id: "karagheusian", width: 520, height: 168 },
      },
      {
        name: "Jinishian Memorial Program",
        site: "jinishian-lb.org/",
        logo: { id: "jinishian", width: 520, height: 76 },
      },
      { name: "Lebanese-Armenian Social Workers’ Union" },
      { name: "Union of the Armenian Evangelical Churches in Eurasia (UAECE)", short: "UAECE" },
      { name: "Union of the Armenian Evangelical Churches in France (UAECF)", site: "ueeaf.org", short: "UAECF" },
      {
        name: "Catholicosate of the Great House of Cilicia",
        site: "armenianorthodoxchurch.org",
        logo: { id: "catholicosate", width: 520, height: 95, bg: "#4a0000" },
      },
      {
        name: "Armenian Catholic Patriarchate of Cilicia",
        site: "armeniancatholic.org/",
        logo: { id: "armcatholic", width: 229, height: 240 },
      },
    ],
  },
  {
    id: "regional",
    title: "Regional Partners",
    partners: [
      {
        name: "Bible Society in Lebanon (BSL)",
        site: "biblesociety.org.lb",
        logo: { id: "bsl", width: 244, height: 240 },
      },
      { name: "Fellowship of Middle East Evangelical Churches (FMEEC)", short: "FMEEC" },
      {
        name: "Heart For Lebanon",
        site: "heartforlebanon.org",
        logo: { id: "heartforlebanon", width: 479, height: 240 },
      },
      {
        name: "Middle East Council of Churches (MECC)",
        site: "mecc.org",
        logo: { id: "mecc", width: 520, height: 129, bg: "#1f1f1f" },
      },
      {
        name: "NEO Leaders",
        site: "neous.org",
        logo: { id: "neo", width: 520, height: 192, bg: "#1f1f1f" },
      },
      {
        name: "Supreme Council of Evangelical Community in Syria and Lebanon",
        page: "/partnerships/ecumenical/supreme-council",
        logo: { id: "supremecouncil", width: 520, height: 195 },
      },
      {
        name: "World Vision Lebanon",
        site: "wvi.org/Lebanon",
        logo: { id: "worldvision", width: 520, height: 107, bg: "#1f1f1f" },
      },
    ],
  },
  {
    id: "international",
    title: "International Partners",
    partners: [
      {
        name: "Action Chretienne en Orient (ACO)",
        site: "action-chretienne-orient.fr",
        logo: { id: "aco", width: 440, height: 240 },
      },
      {
        name: "Christliche Hilfsbund im Orient",
        site: "www.hilfsbund.de",
        logo: { id: "hilfsbund", width: 520, height: 199 },
      },
      {
        name: "Common Global Ministries Board (of United Church of Christ and Christian Church-Disciples of Christ)",
        site: "globalministries.org",
        logo: { id: "globalministries", width: 520, height: 135, bg: "#1f1f1f" },
      },
      {
        name: "Département Missionnaire (DM – échange et mission)",
        site: "dmr.ch",
        logo: { id: "dm", width: 270, height: 240 },
      },
      {
        name: "Embrace the Middle East",
        site: "embraceme.org",
        logo: { id: "embrace", width: 236, height: 240, bg: "#4b1d52" },
      },
      {
        name: "Fellowship of the Least Coin (FLC)",
        site: "fellowshipoftheleastcoin.org",
        logo: { id: "flc", width: 228, height: 228 },
      },
      {
        name: "Fondation des Cèdres",
        site: "fondationdescedres.org",
        logo: { id: "cedres", width: 295, height: 222 },
      },
      {
        name: "Gustav Adolf Werk (GAW)",
        site: "gustav-adolf-werk.de",
        logo: { id: "gaw", width: 375, height: 240 },
      },
      {
        name: "GZB (Protestant Church in the Netherlands)",
        site: "gzb.nl/en",
        logo: { id: "gzb", width: 262, height: 240, bg: "#1f1f1f" },
      },
      {
        name: "HEKS (Protestant Church in Switzerland)",
        site: "en.heks.ch",
        logo: { id: "heks", width: 128, height: 240 },
      },
      { name: "Ishmael Foundation", site: "foundation.ishmaellolome.com" },
      {
        name: "Presbyterian Church USA (PC-USA)",
        site: "pcusa.org",
        logo: { id: "pcusa", width: 240, height: 240, bg: "#36345f" },
      },
      {
        name: "Reformed Church in Hungary",
        site: "reformatus.hu/english",
        logo: { id: "hungary", width: 520, height: 58 },
      },
      {
        name: "Relief Board of the Netherlands Reformed Congregations",
        site: "bijzonderenoden.nl/en/home",
        logo: { id: "bijzonderenoden", width: 520, height: 229 },
      },
      {
        name: "Uniting Church in Australia",
        site: "uniting.church",
        logo: { id: "uca", width: 520, height: 99 },
      },
      {
        name: "World Communion of Reformed Churches (WCRC)",
        site: "wcrc.eu",
        logo: { id: "wcrc", width: 520, height: 170 },
      },
      {
        name: "World Council of Churches (WCC)",
        site: "oikoumene.org",
        logo: { id: "wcc", width: 520, height: 157 },
      },
      {
        name: "World Day of Prayer International (WDPI)",
        site: "worlddayofprayer.net/index.html",
        logo: { id: "wdpi", width: 239, height: 240 },
      },
      {
        name: "World’s Christian Endeavor Union",
        site: "worldce.org",
        logo: { id: "worldce", width: 240, height: 240 },
      },
    ],
  },
];

// Shown on the card: the address without "www." or a trailing slash.
export const siteLabel = (site: string) =>
  site.replace(/^www\./, "").replace(/\/index\.html$/, "").replace(/\/$/, "");
export const siteHref = (site: string) => `https://${site}`;

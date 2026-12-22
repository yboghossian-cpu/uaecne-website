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
  // Logos made for a dark background are set dark on white here.
  // Partners without one are listed by name until UAECNE sends it.
  logo?: { id: string; width: number; height: number };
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
        logo: { id: "aeuna", width: 220, height: 220 },
      },
      { name: "Armenian Evangelical World Council (AEWC)" },
      {
        name: "Armenian Missionary Association of America (AMAA)",
        site: "amaa.org",
        logo: { id: "amaa", width: 440, height: 53 },
      },
      {
        name: "Armenian Missionary Association of Canada (AMAC)",
        logo: { id: "amac", width: 436, height: 220 },
      },
      {
        name: "Armenian Missionary Association of Australia (AMAAus)",
        logo: { id: "amaaus", width: 440, height: 173 },
      },
      { name: "Armenian Theological Students’ Aid (ATSA)" },
      {
        name: "Calouste Gulbenkian Foundation",
        site: "gulbenkian.pt",
        logo: { id: "gulbenkian", width: 440, height: 65 },
      },
      { name: "EHLAN (Société Libano Arménienne d’entraide pour l’habitat)" },
      {
        name: "Evangelical Church of Armenia (ECA)",
        site: "eca.am",
        logo: { id: "eca", width: 135, height: 220 },
      },
      {
        name: "Howard Karagheusian Commemorative Corporation",
        site: "thkcc.org",
        logo: { id: "karagheusian", width: 440, height: 141 },
      },
      {
        name: "Jinishian Memorial Program",
        site: "jinishian-lb.org/",
        logo: { id: "jinishian", width: 440, height: 63 },
      },
      { name: "Lebanese-Armenian Social Workers’ Union" },
      { name: "Union of the Armenian Evangelical Churches in Eurasia (UAECE)" },
      { name: "Union of the Armenian Evangelical Churches in France (UAECF)", site: "ueeaf.org" },
      {
        name: "Catholicosate of the Great House of Cilicia",
        site: "armenianorthodoxchurch.org",
        logo: { id: "catholicosate", width: 104, height: 127 },
      },
      {
        name: "Armenian Catholic Patriarchate of Cilicia",
        site: "armeniancatholic.org/",
        logo: { id: "armcatholic", width: 210, height: 220 },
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
        logo: { id: "bsl", width: 224, height: 220 },
      },
      { name: "Fellowship of Middle East Evangelical Churches (FMEEC)" },
      {
        name: "Heart For Lebanon",
        site: "heartforlebanon.org",
        logo: { id: "heartforlebanon", width: 440, height: 220 },
      },
      {
        name: "Middle East Council of Churches (MECC)",
        site: "mecc.org",
        logo: { id: "mecc", width: 440, height: 109 },
      },
      {
        name: "NEO Leaders",
        site: "neous.org",
        logo: { id: "neo", width: 440, height: 162 },
      },
      {
        name: "Supreme Council of Evangelical Community in Syria and Lebanon",
        page: "/partnerships/ecumenical/supreme-council",
        logo: { id: "supremecouncil", width: 440, height: 163 },
      },
      {
        name: "World Vision Lebanon",
        site: "wvi.org/Lebanon",
        logo: { id: "worldvision", width: 440, height: 89 },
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
        logo: { id: "aco", width: 405, height: 220 },
      },
      {
        name: "Christliche Hilfsbund im Orient",
        site: "www.hilfsbund.de",
        logo: { id: "hilfsbund", width: 440, height: 168 },
      },
      {
        name: "Common Global Ministries Board (of United Church of Christ and Christian Church-Disciples of Christ)",
        site: "globalministries.org",
        logo: { id: "globalministries", width: 440, height: 113 },
      },
      {
        name: "Département Missionnaire (DM – échange et mission)",
        site: "dmr.ch",
        logo: { id: "dm", width: 248, height: 220 },
      },
      {
        name: "Embrace the Middle East",
        site: "embraceme.org",
        logo: { id: "embrace", width: 216, height: 220 },
      },
      {
        name: "Fellowship of the Least Coin (FLC)",
        site: "fellowshipoftheleastcoin.org",
        logo: { id: "flc", width: 220, height: 220 },
      },
      {
        name: "Fondation des Cèdres",
        site: "fondationdescedres.org",
        logo: { id: "cedres", width: 293, height: 220 },
      },
      {
        name: "Gustav Adolf Werk (GAW)",
        site: "gustav-adolf-werk.de",
        logo: { id: "gaw", width: 345, height: 220 },
      },
      {
        name: "GZB (Protestant Church in the Netherlands)",
        site: "gzb.nl/en",
        logo: { id: "gzb", width: 241, height: 220 },
      },
      {
        name: "HEKS (Protestant Church in Switzerland)",
        site: "en.heks.ch",
        logo: { id: "heks", width: 117, height: 220 },
      },
      { name: "Ishmael Foundation", site: "foundation.ishmaellolome.com" },
      {
        name: "Presbyterian Church USA (PC-USA)",
        site: "pcusa.org",
        logo: { id: "pcusa", width: 220, height: 220 },
      },
      {
        name: "Reformed Church in Hungary",
        site: "reformatus.hu/english",
        logo: { id: "hungary", width: 440, height: 48 },
      },
      {
        name: "Relief Board of the Netherlands Reformed Congregations",
        site: "bijzonderenoden.nl/en/home",
        logo: { id: "bijzonderenoden", width: 440, height: 193 },
      },
      {
        name: "Uniting Church in Australia",
        site: "uniting.church",
        logo: { id: "uca", width: 440, height: 83 },
      },
      {
        name: "World Communion of Reformed Churches (WCRC)",
        site: "wcrc.eu",
        logo: { id: "wcrc", width: 440, height: 143 },
      },
      {
        name: "World Council of Churches (WCC)",
        site: "oikoumene.org",
        logo: { id: "wcc", width: 440, height: 132 },
      },
      {
        name: "World Day of Prayer International (WDPI)",
        site: "worlddayofprayer.net/index.html",
        logo: { id: "wdpi", width: 219, height: 220 },
      },
      {
        name: "World’s Christian Endeavor Union",
        site: "worldce.org",
        logo: { id: "worldce", width: 220, height: 220 },
      },
    ],
  },
];

export const siteHref = (site: string) => `https://${site}`;

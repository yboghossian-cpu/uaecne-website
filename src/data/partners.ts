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
      { name: "Armenian Evangelical Union of North America (AEUNA)", site: "aeuna.org" },
      { name: "Armenian Evangelical World Council (AEWC)" },
      { name: "Armenian Missionary Association of America (AMAA)", site: "amaa.org" },
      { name: "Armenian Missionary Association of Canada (AMAC)" },
      { name: "Armenian Missionary Association of Australia (AMAAus)" },
      { name: "Armenian Theological Students’ Aid (ATSA)" },
      { name: "Calouste Gulbenkian Foundation", site: "gulbenkian.pt" },
      { name: "EHLAN (Société Libano Arménienne d’entraide pour l’habitat)" },
      { name: "Evangelical Church of Armenia (ECA)", site: "eca.am" },
      { name: "Howard Karagheusian Commemorative Corporation", site: "thkcc.org" },
      { name: "Jinishian Memorial Program", site: "jinishian-lb.org/" },
      { name: "Lebanese-Armenian Social Workers’ Union" },
      { name: "Union of the Armenian Evangelical Churches in Eurasia (UAECE)" },
      { name: "Union of the Armenian Evangelical Churches in France (UAECF)", site: "ueeaf.org" },
      { name: "Catholicosate of the Great House of Cilicia", site: "armenianorthodoxchurch.org" },
      { name: "Armenian Catholic Patriarchate of Cilicia", site: "armeniancatholic.org/" },
    ],
  },
  {
    id: "regional",
    title: "Regional Partners",
    partners: [
      { name: "Bible Society in Lebanon (BSL)", site: "biblesociety.org.lb" },
      { name: "Fellowship of Middle East Evangelical Churches (FMEEC)" },
      { name: "Heart For Lebanon", site: "heartforlebanon.org" },
      { name: "Middle East Council of Churches (MECC)", site: "mecc.org" },
      { name: "NEO Leaders", site: "neous.org" },
      {
        name: "Supreme Council of Evangelical Community in Syria and Lebanon",
        page: "/partnerships/ecumenical/supreme-council",
      },
      { name: "World Vision Lebanon", site: "wvi.org/Lebanon" },
    ],
  },
  {
    id: "international",
    title: "International Partners",
    partners: [
      { name: "Action Chretienne en Orient (ACO)", site: "action-chretienne-orient.fr" },
      { name: "Christliche Hilfsbund im Orient", site: "hilfsbund.de" },
      {
        name: "Common Global Ministries Board (of United Church of Christ and Christian Church-Disciples of Christ)",
        site: "globalministries.org",
      },
      { name: "Département Missionnaire (DM – échange et mission)", site: "dmr.ch" },
      { name: "Embrace the Middle East", site: "embraceme.org" },
      { name: "Fellowship of the Least Coin (FLC)", site: "fellowshipoftheleastcoin.org" },
      { name: "Fondation des Cèdres", site: "fondationdescedres.org" },
      { name: "Gustav Adolf Werk (GAW)", site: "gustav-adolf-werk.de" },
      { name: "GZB (Protestant Church in the Netherlands)", site: "gzb.nl/en" },
      { name: "HEKS (Protestant Church in Switzerland)", site: "en.heks.ch" },
      { name: "Ishmael Foundation", site: "foundation.ishmaellolome.com" },
      { name: "Presbyterian Church USA (PC-USA)", site: "pcusa.org" },
      { name: "Reformed Church in Hungary", site: "reformatus.hu/english" },
      { name: "Relief Board of the Netherlands Reformed Congregations", site: "bijzonderenoden.nl/en/home" },
      { name: "Uniting Church in Australia", site: "uniting.church" },
      { name: "World Communion of Reformed Churches (WCRC)", site: "wcrc.eu" },
      { name: "World Council of Churches (WCC)", site: "oikoumene.org" },
      { name: "World Day of Prayer International (WDPI)", site: "worlddayofprayer.net/index.html" },
      { name: "World’s Christian Endeavor Union", site: "worldce.org" },
    ],
  },
];

// Shown on the card: the address without "www." or a trailing slash.
export const siteLabel = (site: string) =>
  site.replace(/^www\./, "").replace(/\/index\.html$/, "").replace(/\/$/, "");
export const siteHref = (site: string) => `https://${site}`;

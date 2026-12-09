export interface LifecycleStep {
  num: string;
  title: string;
  description: string;
  procedureDetail: string;
}

export interface ServiceItem {
  category: string;
  name: string;
  description: string;
  rfqKey: string;
}

export interface DiagnosticItem {
  tag: string;
  name: string;
  description: string;
}

export interface PrincipleItem {
  name: string;
  description: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
}

export const NAV_ITEMS = [
  { label: 'Palvelut', href: '#palvelut' },
  { label: 'Käytönjohto', href: '#kaytonjohto' },
  { label: 'Mittaukset', href: '#mittaukset' },
  { label: 'Toimintaperiaate', href: '#toimintaperiaate' },
  { label: 'Yhteystiedot', href: '#yhteydenotto' },
] as const;

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    num: '01',
    title: 'Kartoitus ja öljydiagnostiikka',
    description:
      'Selvitämme muuntajan sisäisen tilan DGA-analyysillä ilman laitteiston purkamista tai katkoa.',
    procedureDetail:
      'Öljynäyte otetaan muuntajan ollessa normaalissa käytössä. Laboratorion kaasuerittely paljastaa alkavat lämpö- ja purkausviat ennen katkon suunnittelua.',
  },
  {
    num: '02',
    title: 'Muuntamohuolto sovitun katkon aikana',
    description:
      'Kiskostojen ja erottimien huollot, puhdistus, momenttikiristykset ja maadoitusmittaukset.',
    procedureDetail:
      'Laadimme SFS 6002 -mukaisen turvallistamissuunnitelman etukäteen. Kaikki kojeisto-, erotin- ja katkaisijahuollot tehdään samassa 4–8 tunnin seisokissa.',
  },
  {
    num: '03',
    title: 'Suojareleiden koestus ja pöytäkirjat',
    description:
      'Toiminnan varmistus toisiokoestuksella sekä virallinen tarkastusraportti vakuutusyhtiölle.',
    procedureDetail:
      'Koestamme sähkömekaaniset ja numeeriset suojareleet laukaisuketjuineen ja toimitamme allekirjoitetut pöytäkirjat viranomais- ja vakuutustarpeisiin.',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    category: 'Huolto',
    name: 'Muuntamohuollot',
    description:
      'Määräaikaistarkastukset, kiskostojen liitosten momenttikiristykset ja katkaisijoiden huollot yhden katkon aikana.',
    rfqKey: 'Muuntamohuolto',
  },
  {
    category: 'Analytiikka',
    name: 'Muuntajaöljyanalyysit',
    description:
      'DGA-kaasuerittely ja öljyn kuntotutkimus paljastavat sisäiset kuumenemiset ja alkavat viat ennen häiriöitä.',
    rfqKey: 'Öljyanalyysi (DGA)',
  },
  {
    category: 'Koestus',
    name: 'Suojarelekoestus',
    description:
      'Sähkömekaanisten ja digitaalisten suojareleiden testaukset toisiokoestuslaittein sekä viralliset tarkastuspöytäkirjat.',
    rfqKey: 'Suojarelekoestus',
  },
  {
    category: 'Modernisointi',
    name: 'Kojeistouusinnat',
    description:
      'Sähkönjakelukojeistojen modernisointi, kompensointilaitteiden huolto ja maadoitusmittaukset teollisuudelle.',
    rfqKey: 'Kojeistouusinta',
  },
];

export const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  {
    tag: '20 kV ja PJ katkaisijat',
    name: 'Merkkiriippumaton katkaisijahuolto',
    description:
      'Tyhjiö-, SF6- ja ilmakatkaisijoiden mekaaninen huolto, kärkivälimittaukset ja laukaisutestaukset. Kattava kunto- ja suosituspöytäkirja.',
  },
  {
    tag: 'Käynninaikainen mittaus',
    name: 'Lämpökamerakuvaukset',
    description:
      'Laitteiston lämpötilojen seuranta täydessä kuormassa ilman tuotantokatkoa. Löytää löystyneet liitokset ja ylikuumentuvat kojeet.',
  },
  {
    tag: 'Verkkoanalytiikka',
    name: 'Sähkönlaadun mittaus',
    description:
      'Yliaaltojen (THD), jännitevaihteluiden ja loistehon kartoitus. Oikein mitoitettu kompensointi estää sakkomaksut ja muuntajien ylikuumenemisen.',
  },
  {
    tag: '20 kV kaapeloinnit',
    name: 'Keskijännitepäätteet ja jatkokset',
    description:
      'Keskijännitekaapeleiden päätteet, jatkokset, vaihdot ja eristysvastusmittaukset vaativissa teollisuusympäristöissä.',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    name: 'Yhden katkon taktiikka',
    description:
      'Huollamme muuntamon kojeistot, kiskostot, erottimet ja suojalaitteet samanaikaisesti. Tuotantoseisokin kesto minimoidaan tarkasti sovittuun aikaikkunaan.',
  },
  {
    name: 'Öljyanalyysin ennakointi',
    description:
      'DGA-kaasuerittely paljastaa muuntajan sisäiset mikroskooppiset lämpenemiset, purkaukset ja kosteusriskit vuosia ennen kriittistä oikosulkua.',
  },
  {
    name: 'Viranomais- ja Tukes-valmius',
    description:
      'Täytä sähköturvallisuuslain ja SFS 6002 -standardin vaatimukset. Toimitamme kattavat ja viralliset tarkastuspöytäkirjat vakuutusyhtiöitä varten.',
  },
];

export const CONTACTS: ContactPerson[] = [
  {
    name: 'Jorma Pasuri',
    role: 'Myyntijohtaja',
    phoneDisplay: '044 435 0401',
    phoneHref: 'tel:+358444350401',
    email: 'jorma.pasuri@zennez.fi',
  },
  {
    name: 'Niklas Viemerö',
    role: 'Huoltopäällikkö',
    phoneDisplay: '044 435 0404',
    phoneHref: 'tel:+358444350404',
    email: 'niklas.viemero@zennez.fi',
  },
  {
    name: 'Timo Teräluoto',
    role: 'Toimitusjohtaja',
    phoneDisplay: '044 435 0400',
    phoneHref: 'tel:+358444350400',
    email: 'timo.teraluoto@zennez.fi',
  },
];

export const RFQ_SERVICES = [
  'Muuntamohuolto',
  'Öljyanalyysi (DGA)',
  'Suojarelekoestus',
  'Kojeistouusinta',
  'Sähkökäytönjohto',
  'Katkaisijat & lämpökuvaus',
] as const;

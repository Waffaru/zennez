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
    title: 'Kartoitus ja muuntajaöljyanalyysi',
    description:
      'Öljyanalyysi antaa kattavasti tietoa muuntajan sisäisestä tilasta ja auttaa havaitsemaan alkavat vikaantumiset varhaisessa vaiheessa.',
    procedureDetail:
      'Öljyanalyysin ja laitekartoituksen perusteella arvioidaan muuntajan kunto ja käyttöikä sekä suunnitellaan ennakkohuollon laajuus yhdessä asiakkaan kanssa.',
  },
  {
    num: '02',
    title: 'Muuntamohuolto sovitun katkon aikana',
    description:
      'Huollamme muuntamon sähkönjakelulaitteistot yhden käyttökatkon aikana yhdessä sovitussa laajuudessa.',
    procedureDetail:
      'Asiakkaan kanssa suunnitellaan yhdessä muuntamohuollon laajuus ja tarkka käyttökatkon pituus. Samassa katkosikkunassa tehdään kytkinlaite-, katkaisija- ja maadoitusmittaustyöt.',
  },
  {
    num: '03',
    title: 'Suojareleiden koestus ja pöytäkirjat',
    description:
      'Koestamme suojareleet merkkiriippumattomasti ja toimitamme jokaisesta laitteesta selkeän kuntopöytäkirjan.',
    procedureDetail:
      'Koestamme ensiöreleet, sähkömekaaniset ja uudemman sukupolven numeeriset suojareleet. Jokaisesta laitteesta ja mittauksesta toimitetaan pöytäkirja tuleviin määräaikaistarkastuksiin.',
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
      'Varmistamme katkaisijoiden toiminnan merkkiriippumattomasti keskijännite- ja pienjännitetasossa. Jokaisesta huolletusta katkaisijasta toimitetaan kattava kunto- ja suosituspöytäkirja.',
  },
  {
    tag: 'Käynninaikainen mittaus',
    name: 'Lämpökuvaus',
    description:
      'Luotettava tapa seurata sähkölaitteiden, liitospintojen, kaapeleiden ja kaapelipäätteiden kuntoa kaikilla jännitetasoilla. Raportti sisältää havaitut vikakohteet, syyt ja toimenpide-ehdotukset.',
  },
  {
    tag: 'Verkkoanalytiikka',
    name: 'Sähkönlaadun mittaus',
    description:
      'Selvitämme loistehomäärän, kompensoinnin tarpeen, kuormitustason, jännitetasot, yliaallot sekä verkossa esiintyvät häiriöt ja laadimme korjaavat toimenpidesuositukset.',
  },
  {
    tag: '20 kV kaapeloinnit',
    name: 'Keskijännitepäätteet ja jatkokset',
    description:
      'Toteutamme 20 kV kaapelipäätteet, kaapelijatkokset, kaapelointityöt sekä kojeistojen, muuntajien ja pienjännitekeskusten uusinta- ja asennustyöt vaativiinkin kohteisiin.',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    name: 'Yhden katkon taktiikka',
    description:
      'Muuntamohuollossa pyrimme huoltamaan kaikki sähkönjakelulaitteistot yhden käyttökatkon aikana. Huollon laajuus ja tarkka käyttökatkon pituus suunnitellaan yhdessä asiakkaan kanssa.',
  },
  {
    name: 'Öljyanalyysin ennakointi',
    description:
      'Muuntajaöljyanalyysillä saadaan kattavasti tietoa muuntajan sisäisestä tilasta ja havaitaan alkavat vikaantumiset ajoissa, jolloin kaasutuksesta johtuvat käyttökatkot minimoidaan.',
  },
  {
    name: 'Selkeä dokumentointi tarkastuksiin',
    description:
      'Jokaisesta huolletusta laitteesta, suojarelekoestuksesta ja maadoitusmittauksesta toimitetaan kattava pöytäkirja tulevia määräaikaistarkastuksia ja kunnossapidon suunnittelua varten.',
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

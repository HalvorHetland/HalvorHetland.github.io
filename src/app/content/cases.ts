// Innholdet i casene. Tekstene er skrevet inn ordrett fra porteføljebriefen
// (18.11.2026), bortsett fra Studentguiden, som kom til 22.12.2026. Alt som er merket med todo(...) er fakta bare Halvor har, og vises
// som en gul boks på siden. scripts/sjekk-todo.mjs stopper produksjonsbygget så
// lenge det finnes todo(...) igjen i src/.

import guidacleHjem from "../../assets/guidacle-hjem.webp";
import guidacleWalk from "../../assets/guidacle-walk.webp";
import guidacleForslag from "../../assets/guidacle-spiller-forslag.webp";
import sgHjem from "../../assets/studentguiden-hjem.webp";
import sgSveip from "../../assets/studentguiden-sveip.webp";
import sgMineFor from "../../assets/studentguiden-mine-for.webp";
import sgMineEtter from "../../assets/studentguiden-mine-etter.webp";
import tabellNy from "../../assets/consultant-tabell-ny.webp";
import masterStand from "../../assets/master-stand.webp";
import masterToSvar from "../../assets/master-to-svar.webp";
import masterStorskjerm from "../../assets/master-storskjerm.webp";
import sbvLyser from "../../assets/sbv-dukken-lyser.webp";
import sbvTraader from "../../assets/sbv-dukken-traader.webp";
import sbvPostit from "../../assets/sbv-postit.webp";
import sbvVerksted from "../../assets/sbv-verksted.webp";
import sbvUtstilling from "../../assets/sbv-utstilling.webp";
import sbvElektronikk from "../../assets/sbv-elektronikk.webp";
import tabellGammel from "../../assets/consultant-tabell-gammel.webp";
import dhis2 from "../../assets/dhis2-skoleinspeksjon.webp";
import dhis2Skisser from "../../assets/dhis2-papirskisser.webp";
import dhis2Steg1 from "../../assets/dhis2-steg1.webp";
import dhis2Steg2 from "../../assets/dhis2-steg2.webp";
import dhis2Steg3 from "../../assets/dhis2-steg3.webp";
import dhis2Steg4 from "../../assets/dhis2-steg4.webp";
import bachelorReport from "../../assets/Sluttrapport_Gruppe20.pdf";

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Telefonskjermbilde, vises smalere og side om side. */
  phone?: boolean;
};

export type Todo = {
  kind: "todo";
  type: "FYLL INN" | "BEKREFT";
  text: string;
  /** Det jeg fant i kildene, som hjelp til Halvor. Vises bare lokalt. */
  found?: string;
};

export type Block =
  | { kind: "p"; text: string; lead?: string }
  | { kind: "list"; intro?: string; items: { label: string; text: string }[] }
  | { kind: "figure"; images: Img[]; caption?: string }
  | Todo;

export type Section = { heading: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  title: string;
  /** Setningen på kortet på forsiden. */
  cardText: string;
  /** Rollen på kortet på forsiden. */
  cardRole: string | Todo;
  featured?: boolean;
  /** Merkelappen over tittelen når kortet er stort. */
  featuredLabel?: string;
  links: { label: string; href: string }[];
  linksNote?: string;
  linksTodo?: Todo;
  hero: { kind: "figure"; images: Img[]; caption?: string } | Todo;
  sections: Section[];
};

export function todo(type: Todo["type"], text: string, found?: string): Todo {
  return { kind: "todo", type, text, found };
}

const p = (text: string, lead?: string): Block => ({ kind: "p", text, lead });

export const cases: CaseStudy[] = [
  {
    slug: "guidacle",
    title: "Guidacle",
    featured: true,
    featuredLabel: "Hovedcase",
    cardText: "En AI-lydguide som lager guiden for stedet du står på.",
    cardRole: "Medgründer med ansvar for produkt og design.",
    links: [
      { label: "guidacle.com", href: "https://guidacle.com" },
      { label: "App Store", href: "https://apps.apple.com/app/id6829468837" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.guidacle.app",
      },
    ],
    hero: {
      kind: "figure",
      images: [
        {
          src: guidacleHjem,
          alt: "Skjermbilde av hjemskjermen i Guidacle. Øverst står «Good afternoon» og «You are in Oslo, Norway», med en oransje knapp «Guide me now», snarveier til lagrede steder og rute, og Akershus festning som dagens sted.",
          width: 600,
          height: 1305,
          phone: true,
        },
        {
          src: guidacleWalk,
          alt: "Skjermbilde av Walk & Talk-spilleren i Guidacle mens den forteller om Kirkegata i Oslo. Under avspillingskontrollene vises neste sted, Engebret Café, 92 meter unna, som spilles av når du kommer fram.",
          width: 600,
          height: 1305,
          phone: true,
        },
      ],
      caption: "Hjemskjermen og Walk & Talk-spilleren i Guidacle.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "Vanlige lydguider dekker bare stedene noen har laget en guide for. Guidacle lager guiden der du står, når du kommer dit. Appen bruker posisjonen din, henter åpne kilder som Wikipedia, Wikivoyage og Wikidata, og forteller om stedet mens du går. Appen støtter norsk, engelsk, tysk, fransk og spansk, og drives av Pluzz AS.",
          ),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Jeg er medgründer og har ansvaret for produkt og design, og for helheten i løsningen: appen for iOS og Android, backend og KI-tjenestene bak. Koden skrives i stor grad med KI-verktøy. Jeg bestemmer hva som skal bygges, tar arkitektur- og teknologivalgene, tester og kvalitetssikrer.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "Folk på tur vil vite mer om det de går forbi, men vil ikke stoppe og lese på telefonen. Guiden må fungere med telefonen i lomma, og den må ha noe å si også på steder ingen har skrevet en guide for.",
          ),
          p(
            "Vi startet med en spørreundersøkelse blant 74 voksne og ti dybdeintervjuer. 28 prosent sa at de ikke hadde en god løsning på dette i dag, og 24 prosent ville betalt for det til riktig pris. Ni av ti av dem vi intervjuet reiste på storbyferie i utlandet. Vi så også på konkurrentene: hos VoiceMap koster det 4 000 til 10 000 dollar å lage én guidet tur, så de fleste steder får aldri en guide.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          {
            kind: "list",
            intro: "Funksjonene i appen i dag:",
            items: [
              {
                label: "Walk & Talk:",
                text: "start en tur, og appen forteller om stedene du passerer.",
              },
              {
                label: "Om området:",
                text: "episoder om området du er i, som kan høres hjemme eller på stedet.",
              },
              {
                label: "Spør Guidacle:",
                text: "still spørsmål om stedet du står på, og få forslag til rute.",
              },
              {
                label: "Ruter og lagrede steder:",
                text: "lagre steder og bygg en tur der fortellingen starter når du kommer fram.",
              },
            ],
          },
          {
            kind: "figure",
            images: [
              {
                src: guidacleWalk,
                alt: "Skjermbilde av den gamle tur-spilleren i Guidacle. Et kvadratisk bilde av Kirkegata står midt på skjermen, med navnet under og avspillingskontrollene nederst.",
                width: 600,
                height: 1305,
                phone: true,
              },
            ],
            caption: "Før: tur-spilleren slik den så ut 1. november, med et kvadratisk bilde.",
          },
          {
            kind: "figure",
            images: [
              {
                src: guidacleForslag,
                alt: "Tre forslag til ny tur-spiller side om side, alle med et bilde av Sentrum kino. A har en hard kant under bildet. B lar bildet gli over i den mørke bakgrunnen, med navnet på overgangen. C lar bildet fortsette bak avspillingskontrollene.",
                width: 1328,
                height: 993,
              },
            ],
            caption:
              "Tre forslag til ny tur-spiller, laget som ekte skjermer: A med hard kant under bildet, B der bildet glir over i det mørke, og C der bildet fortsetter bak knappene. Jeg valgte B.",
          },
          p(
            "Vi testet appen i åpen testing på Google Play og på egne testturer i Oslo, der jeg snakket inn notater underveis. Etter hver tur fikk testerne et kort spørsmål i appen om turen var verdt tiden. De viktigste funnene: appen brukte for mye tid på steder som ikke var interessante, fortellingen sa ikke hvor stedet lå i forhold til deg, og det ble for lenge stille mellom delene av en fortelling.",
            "Testing.",
          ),
          p(
            "På en testtur ble turen registrert som null kilometer. Appen mistet posisjonen når telefonen ble låst og lagt i lomma, som er akkurat slik den skal brukes. Nå ber appen om posisjon i bakgrunnen én gang når du starter en tur, og viser en tydelig melding med vei til innstillingene hvis du sier nei.",
            "Det vi endret.",
          ),
          p(
            "Hver fortelling er et KI-kall som koster penger. Guiden må være god nok til at folk vil høre på, og billig nok til at tjenesten kan vokse. Jeg målte derfor kostnad mot kvalitet i produksjon, og brukte målingene til å velge løsning.",
          ),
          p(
            "Jeg målte hva hver fortelling kostet og hvor lenge folk ventet før lyden startet. Valget ble å lage hver fortelling én gang og dele den med alle som går forbi stedet. Da koster et nytt sted rundt 0,31 dollar per språk, mot 4 000 til 10 000 dollar for én tur laget av mennesker hos VoiceMap. Det som koster per bruker, som spørsmål til Spør Guidacle, ligger på rundt 0,55 dollar per aktiv bruker i måneden. For ventetiden begynte vi å forberede fortellingen før du kommer fram. Etter det startet 90 prosent av fortellingene på under tre sekunder.",
          ),
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "Å måle før jeg optimaliserer, og å ta ansvar for hele løsningen, også de kjedelige delene som utrulling, feilsøking hos ekte brukere og kostnader.",
          ),
          p(
            "Jeg ville testet med ekte brukere tidligere og oftere, i stedet for å stole så mye på mine egne turer.",
          ),
        ],
      },
    ],
  },
  {
    slug: "studentguiden",
    title: "Studentguiden",
    featured: true,
    featuredLabel: "Nyeste prosjekt",
    cardText: "En app som viser studenter hva de har krav på, hvem som gir det og hvordan de får det.",
    cardRole: "Medgründer med ansvar for produkt, design og innhold.",
    links: [{ label: "Studentguiden på nett", href: "https://pluzzas.github.io/studentguiden/app/" }],
    linksNote: "Appen er i testing på iOS og Android, og er ikke lansert ennå.",
    hero: {
      kind: "figure",
      images: [
        {
          src: sgHjem,
          alt: "Skjermbilde av første skjerm i Studentguiden. Øverst står det hvor mange goder som er i bruk og hva de er verdt. Under ligger «Ukens gode», et blått kort om halv pris på Flytoget, med knappene «Ikke nå», «Har allerede» og «Legg til».",
          width: 600,
          height: 1305,
          phone: true,
        },
        {
          src: sgSveip,
          alt: "Skjermbilde av sveipebunken i Studentguiden. Ett kort fyller skjermen: Trening hos SiO Athletica, 5 868 kroner spart i året, med en kort forklaring på hvordan du gjør det.",
          width: 600,
          height: 1305,
          phone: true,
        },
      ],
      caption: "Første skjerm med «Ukens gode», og bunken du sveiper gjennom når du starter.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "Studenter har krav på mer enn de fleste vet om: stipend, billigere trening og reise, gratis programvare, helsetilbud og rabatter. Informasjonen ligger spredt hos Lånekassen, samskipnaden, lærestedet og kommunen. Studentguiden samler den i én app. Den har nesten 800 goder og dekker alle de 48 universitetene og høyskolene i lista vår, på alle studiestedene. Appen er laget i Pluzz AS.",
          ),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Jeg har ansvaret for produkt, design og innhold, og for helheten i appen på iOS og Android. Koden skrives i stor grad med KI-verktøy. Jeg bestemmer hva som skal bygges, tar designvalgene, tester og kvalitetssikrer.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "For å finne et gode må du vite at det finnes. Da hjelper det lite med et godt søk. Appen måtte derfor vise fram det som gjelder deg, uten at du trenger å lete eller skrive noe inn.",
          ),
          p(
            "Den må også være til å stole på. Et feil beløp fra Lånekassen er verre enn ingen informasjon.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          {
            kind: "list",
            intro: "Valgene som former appen:",
            items: [
              {
                label: "Sveip i stedet for søk:",
                text: "du velger lærested, svarer på et par spørsmål og får ett gode om gangen, med de mest verdifulle først.",
              },
              {
                label: "Noe nytt hver uke:",
                text: "første skjerm følger kalenderen, med ett gode som passer uka og fristene som nærmer seg.",
              },
              {
                label: "Ingen innlogging:",
                text: "svarene dine lagres bare på telefonen.",
              },
              {
                label: "Kilde på alt:",
                text: "hvert gode har lenke til kilden og datoen det sist ble sjekket. Et skript går gjennom kildene og sier fra når et tall ikke står der lenger.",
              },
            ],
          },
          p(
            "I desember 2026 prøvde den første studenten utenfor prosjektet appen på egen hånd. Hun fant ikke skolen sin, fordi hun skrev «skolen» der navnet har «skulen». Hun forsto ikke rekkefølgen på logoene øverst på siden med hennes egne goder, og var redd for at et gode ble likt og aldri sett igjen. Hun ville også legge inn egne frister, som husleia, og gjøre appen mer til sin egen.",
            "Første brukertest.",
          ),
          p(
            "Søket tåler nå skrivefeil og ulike skrivemåter. Logoene ble byttet ut med kategorier du kan trykke deg inn på. Du kan feste de viktigste godene øverst, og appen har fått en kalender der egne frister står sammen med fristene for godene.",
            "Det vi endret.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: sgMineFor,
                alt: "Skjermbilde av siden «Godene dine» før brukertesten. Øverst ligger et lilla kort med en rad av ikoner og logoer uten navn, blant annet Spotify og Ruter.",
                width: 600,
                height: 1305,
                phone: true,
              },
              {
                src: sgMineEtter,
                alt: "Skjermbilde av den samme siden etter brukertesten, nå kalt «Mine». Det lilla kortet er lavere og viser kategoriene Trening og Reise med navn og antall, og en bryter øverst skiller goder fra tilbud.",
                width: 600,
                height: 1305,
                phone: true,
              },
            ],
            caption: "Før og etter brukertesten: fra en rad med logoer til kategorier med navn og antall.",
          },
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "At én test med én student ga mer enn mange runder på egen hånd. Flere av de største endringene i appen kom fra den ene samtalen. Én bruker er likevel bare én bruker, så neste steg er å teste med flere, fra ulike studiesteder.",
          ),
        ],
      },
    ],
  },
  {
    slug: "masteroppgave",
    title: "Masteroppgaven og Sundvollen-stasjonen",
    cardText:
      "Hva koster det når en KI leser en nettside? Masteroppgave ved UiO med et eksperiment og en stand der besøkende testet det selv.",
    cardRole: "Dette er mitt eget forskningsprosjekt.",
    links: [],
    hero: {
      kind: "figure",
      images: [
        {
          src: masterStand,
          alt: "Standen på Sundvollen. Et stort lerret viser spørsmålet «Hvor lenge må du sveive?» med tall fra standen. Foran står et bord med en grønn sveiv koblet til ledninger og en Arduino.",
          width: 900,
          height: 794,
        },
      ],
      caption: "Standen «Agent-avgiften» på Sundvollen, med storskjermen og sveiva foran.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "Stadig flere bruker KI-assistenter til å finne svar på nettsider. For å svare må modellen lese siden, og alt den leser koster regnekraft og energi. Masteroppgaven min undersøker hvordan designvalg på offentlige tjenestesider påvirker hvor mye en KI-modell må lese, og om svarene blir like gode. Oppgaven leveres i mai 2027.",
          ),
          p("Arbeidstittelen er «Designing What the Machine Reads»."),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Dette er mitt eget forskningsprosjekt. Jeg har utformet eksperimentet, bygget måleverktøyene og designet standen.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "Nettsider er laget for mennesker. En forside kan være mange ganger større for en maskin enn teksten et menneske faktisk ser.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          p(
            "For å vise problemet for folk som ikke jobber med KI, laget jeg en stand der besøkende brukte sin egen telefon. De valgte en av tre offentlige forsider (Oslo kommune, Posten eller Ruter) og en av ti oppgaver. Det samme spørsmålet ble sendt til en KI-modell to ganger: en gang med hele siden, og en gang med bare hovedinnholdet. Begge svarene ble vist ved siden av hverandre, sammen med hva de kostet. På 65 minutter kom det inn 50 spørsmål.",
            "Stand på Sundvollen, september 2026.",
          ),
          p(
            "Standen het «Agent-avgiften» og sto på et studentseminar på Sundvollen 10. september 2026. De besøkende var studenter, og få av dem visste hva tokens er.",
          ),
          p(
            "Ved siden av telefonene sto en sveiv. Tavla viste hvor lenge man måtte sveive for å lage strømmen til ett spørsmål, rundt to måneder, og for hele dagen, rundt sju år. Tallene var ærlige og ment som en aha-opplevelse. En deltaker spurte i stedet «hva er vitsen med å sveive når det vil ta så lang tid?». Den ærlige størrelsen ble lest som et argument for å la være.",
            "Sveiva.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: masterStorskjerm,
                alt: "Storskjermen «Hva koster det å spørre?». Den viser hvor mange tokens AI-en har lest i løpet av dagen mot tokens i selve teksten på sidene, de siste innsendte spørsmålene med side og forskjell, og hvor mye strøm og kjølevann lesingen og svarene har brukt.",
                width: 1400,
                height: 788,
              },
            ],
            caption:
              "Storskjermen oppdaterte seg hver gang noen sendte inn et spørsmål fra telefonen.",
          },
          p(
            "Å lese hele siden kostet omtrent 45 ganger mer enn å lese utdraget. Men det billige svaret var ikke like godt. I 30 av 50 tilfeller ga hele siden noe utdraget manglet, og ingen av svarene fra utdraget inneholdt en lenke, mot 29 av 50 for hele siden. Å fjerne innhold for maskinen er altså ikke gratis.",
            "Det jeg fant.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: masterToSvar,
                alt: "To skjermbilder fra telefonen, med overskriften «To svar, to helt ulike regninger». Hvert viser svaret etter å ha lest hele siden og svaret etter å ha lest bare teksten, og hvor mange tokens hver variant kostet. Til venstre måtte AI-en lese 62 ganger mer enn selve teksten, til høyre 304 ganger mer.",
                width: 900,
                height: 1337,
              },
            ],
            caption:
              "Steg 2 på telefonen: de to svarene side om side, med hvor mye AI-en måtte lese for hvert av dem.",
          },
          p(
            "Funnene ble grunnlaget for et eksperiment. Jeg tar eksisterende offentlige nettsider og lager versjoner som følger fire designpraksiser: semantisk HTML, tekstalternativer etter WCAG, retningslinjer for bærekraftig webdesign og minimalt innhold. Deretter måler jeg hvor mye modellen må lese, hvor mye energi det bruker, og om svarene holder samme kvalitet.",
            "Hovedstudien.",
          ),
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "Standen lærte meg mye om ærlighet i grensesnitt. Telleren på skjermen viste omtrent en fjerdedel av den reelle kostnaden, og noen av tekstene lovet mer presisjon enn målingene kunne gi. Når et grensesnitt viser tall, må usikkerheten vises like tydelig som tallet.",
          ),
        ],
      },
    ],
  },
  {
    slug: "sustained-by-voices",
    title: "Sustained by voices",
    cardText:
      "En dukke som bare reiser seg når rommet snakker til den. Utstilling i masteremnet IN5120 Tangible Interaction, bygget med Arduino, lydsensor og motor.",
    cardRole: "Mye av det tekniske: Arduino, lydsensoren og motorbasen dukken står på.",
    links: [],
    hero: {
      kind: "figure",
      images: [
        {
          src: sbvLyser,
          alt: "Den tildekkede dukken i et helt mørkt rom. Lys fra innsiden får det hvite stoffet til å gløde nederst, mens resten av figuren forsvinner i mørket.",
          width: 900,
          height: 900,
        },
      ],
      caption: "Dukken lyser innenfra når det er lyd i rommet.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "Våren 2026 laget vi en utstilling i IN5120 Tangible Interaction ved UiO. Midt i et mørkt rom sitter en dukke tildekket av hvitt stoff, med hodet bøyd. Når noen i rommet lager lyd, løfter den seg og begynner å lyse med en puls. Blir det stille, synker den sammen igjen. Utstillingen het «Sustained by voices».",
          ),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Vi var fem på gruppa. Jeg jobbet mest med det tekniske: Arduino-oppsettet, lydsensoren og basen med motoren som dukken står på.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "Vi jobbet med puls. Vi ville vise at noe levende trenger at noen gir det oppmerksomhet: dukken har bare liv så lenge stemmene i rommet holder den oppe. Utfordringen var å få de besøkende til å forstå det uten skilt eller forklaring, bare gjennom det de så, hørte og gjorde selv.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          p(
            "Vi startet med post-it-lapper og raske skisser. På lappene står ideer som resonans, solstorm, ringvirkninger og puls-storm. Det som gikk igjen, var at noe skulle reagere på menneskene rundt seg og vokse eller dø ut med dem.",
            "Ideer.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: sbvPostit,
                alt: "Gule post-it-lapper på et bord med ideer som «Ripple effect», «Resonans», «Trender (g)jentagelse», «Puls-storm (tornado-storm)» og «Solstorm», og en skisse av en figur under en sol.",
                width: 900,
                height: 785,
              },
              {
                src: sbvVerksted,
                alt: "Utstillingsdukken i verkstedet, med grått hode og armer pakket i svart plast, drapert i hvitt stoff. Rundt ligger verktøy, ledninger og en treplate dukken står på.",
                width: 900,
                height: 1079,
              },
            ],
            caption: "Fra post-it-lappene til verkstedet, der utstillingsdukken fikk stoff og en base å stå på.",
          },
          p(
            "Et program på en datamaskin lytter på lyden i rommet. Omtrent hvert andre sekund sjekker det om det har vært lyd over en terskel. Med lyd går dukken ett trinn opp, uten lyd ett trinn ned, på en skala fra 1 til 5. En Arduino styrer en trinnmotor i basen som løfter dukken i tynne tråder. En annen Arduino styrer 300 lysdioder som pulserer raskere og sterkere jo høyere dukken kommer. Med noen sekunders mellomrom spiller dukken en lyd som ber om å bli snakket til.",
            "Slik virker den.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: sbvElektronikk,
                alt: "Dukken uten det hvite stoffet over seg, pakket i svart plast og opplyst fra under av en lysstripe. Ved siden av ligger Arduino-kort og ledninger, en bærbar datamaskin og en mikrofon med rødt lys.",
                width: 900,
                height: 1144,
              },
              {
                src: sbvTraader,
                alt: "Dukken under hvitt stoff, hengt opp i tynne tråder og plassert på svart stoff. Hodet henger ned mot brystet.",
                width: 900,
                height: 1080,
              },
            ],
            caption: "Oppsettet under testing, med lysstripen, Arduino-kortene og mikrofonen, og dukken i trådene som motoren løfter ett trinn for hver gang det er lyd.",
          },
          p(
            "Vi kunne også ta livet av dukken med en knapp. Da slukker lyset, stemmene i rommet kommer tilbake som ekko, og dukken synker sakte sammen.",
            "Når lyden forsvinner.",
          ),
          p(
            "Rommet var mørkt, med en dyster bakgrunnslyd. Mange av de besøkende ble litt skremt, særlig når dukken plutselig rykket opp fordi noen sa noe. Det ga en spenning vi ikke hadde planlagt: blir du stille av skrekk, synker dukken sammen igjen.",
            "Utstillingen.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: sbvUtstilling,
                alt: "Utstillingen i et mørkt rom. Dukken lyser hvitt i midten, med hodet løftet, mens de besøkende står rundt som mørke silhuetter.",
                width: 900,
                height: 637,
              },
            ],
            caption: "Besøkende rundt dukken under utstillingen.",
          },
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "At timing er en del av designet. Dukken bestemmer seg bare omtrent hvert andre sekund, med litt tilfeldig variasjon, og den lille forsinkelsen gjorde at bevegelsen føltes levende i stedet for mekanisk.",
          ),
          p(
            "Og at rommet styrer opplevelsen like mye som teknologien. Mørket og lyden gjorde at folk tolket helt enkle bevegelser som noe uhyggelig.",
          ),
        ],
      },
    ],
  },
  {
    slug: "consultant-services",
    title: "Consultant Services, bacheloroppgave hos Intility",
    cardText:
      "Nytt system for timeføring og fakturering for konsulentene i Intility. Bacheloroppgave i gruppe på fem, karakter A.",
    cardRole: "Backendutvikler. Jobbet med databasemodellen, API-et og brukertestene.",
    links: [
      { label: "Sluttrapporten (PDF)", href: bachelorReport },
      { label: "Koden på GitHub", href: "https://github.com/HalvorHetland/Bachelor-Prosjekt" },
    ],
    hero: {
      kind: "figure",
      images: [
        {
          src: tabellNy,
          alt: "Skjermbilde av ordrelinjetabellen i Consultant Services med kolonnene beskrivelse, dato, tid, avdeling, produkt, pris og type. Den øverste raden er åpnet og viser konsulent, konsulentnivå, oppmøte, oppmøtepris og reise i en nedtrekksrad.",
          width: 1209,
          height: 568,
        },
      ],
      caption:
        "Den nye tabellen for ordrelinjer, med en nedtrekksrad for informasjonen som varierer. Figur 1.12 i sluttrapporten.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "Våren 2023 bygde vi Consultant Services for Intility: en webløsning der teknikere og konsulenter registrerer timer og kostnader, og der økonomiavdelingen fakturerer. Løsningen skulle erstatte et verktøy de ansatte unngikk å bruke.",
          ),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Vi var fem studenter som jobbet smidig med Scrum og Kanban, og tre av oss satt hos Intility.",
          ),
          p(
            "Jeg var backendutvikler i teamet. De første ukene var jeg på utveksling i Amsterdam og var med på designarbeidet gjennom digitale møter. Da jeg kom tilbake, jobbet jeg med databasemodellen og REST-API-et i .NET, og jeg var med på samtalene med brukerne, prioriteringen av kravene og brukertestene.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "Intility hadde en konsulentkalkulator fra 2020 som skulle gi oversikt over fakturerbare timer. Brukerundersøkelser viste mangler i både brukervennlighet og funksjonalitet, og mange opplevde verktøyet som tungvint. Resultatet var manuelt arbeid for økonomiavdelingen.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          p(
            "Intility hadde skrevet en kravspesifikasjon på forhånd. Vi gikk gjennom den sammen med dem og delte kravene i tre prioritetsnivåer. I tillegg snakket vi direkte med teknikerne og konsulentene som brukte det gamle verktøyet. Den direkte kontakten ga mer enn de oppsummerte tilbakemeldingene vi fikk fra økonomiavdelingen.",
            "Innsikt.",
          ),
          p(
            "Vi skisserte i Figma og bygde på Bifrost, som er Intilitys designsystem. Universell utforming etter WCAG var et krav gjennom hele prosjektet.",
            "Design.",
          ),
          p(
            "Tre i gruppa laget hvert sitt designforslag i Figma. Vi brukertestet forslagene, slo sammen de delene brukerne likte best, og testet den samlede løsningen på nytt.",
          ),
          p(
            "Vi gjennomførte utforskende testing, brukbarhetstesting og akseptansetesting, og brukte et spørreskjema i brukertestene.",
            "Testing.",
          ),
          p(
            "Vi gjennomførte ni brukbarhetstester. Etter tilbakemeldingene laget vi om tabellen for ordrelinjer, slik at informasjonen som varierer ligger i en nedtrekksrad. I timeregistreringen fjernet vi felt og skjulte de valgfrie.",
          ),
          {
            kind: "figure",
            images: [
              {
                src: tabellGammel,
                alt: "Skjermbilde av ordrelinjetabellen i den gamle konsulentkalkulatoren. Alle rader deler de samme ti kolonnene, og felt som ikke gjelder raden står som N/A eller NaN.",
                width: 1209,
                height: 444,
              },
            ],
            caption:
              "Før: tabellen i den gamle konsulentkalkulatoren, der felt som ikke gjaldt raden ble fylt med N/A eller NaN. Figur 1.11 i sluttrapporten.",
          },
          p(
            "React, .NET, Entity Framework, REST-API, GitLab med CI/CD, OpenShift.",
            "Teknologi:",
          ),
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "En kravspesifikasjon viser hva kunden har bestilt, men ikke om løsningen passer for dem som skal bruke den. Kravene endret seg underveis, og vi måtte prioritere på nytt sammen med kunden flere ganger.",
          ),
        ],
      },
    ],
  },
  {
    slug: "skoleinspeksjon",
    title: "Skoleinspeksjon på DHIS2",
    cardText:
      "App for skoleinspektører bygget på helse- og utdanningsplattformen DHIS2. Gruppeprosjekt i masteremnet IN5320, karakter A i emnet.",
    cardRole: "Jobbet på tvers av hele appen, fra skjema og planlegger til analyse og DHIS2-data.",
    links: [],
    hero: {
      kind: "figure",
      images: [
        {
          src: dhis2,
          alt: "Skjermbilde av forsiden i School Inspection App for Edutopia. Til venstre er menyen med datainnsamling, besøksplanlegger og skoledashbord, og hurtigtall for seks skoler der tre trenger oppfølging. Til høyre er kort for å starte datainnsamling, planlegge skolebesøk, se siste inspeksjoner og analysere skolene.",
          width: 1200,
          height: 689,
        },
      ],
      caption: "Forsiden i appen, med snarveier til de fire hoveddelene.",
    },
    sections: [
      {
        heading: "Kort fortalt",
        blocks: [
          p(
            "I IN5320 ved UiO bygde gruppa mi en app for skoleinspektører i det fiktive landet Edutopia. Inspektørene bruker appen til å planlegge skolebesøk, gjennomføre inspeksjoner og analysere hvordan skolene utvikler seg.",
          ),
        ],
      },
      {
        heading: "Min rolle",
        blocks: [
          p(
            "Vi var fem på gruppa, høsten 2025. Jeg jobbet på tvers av hele appen: inspeksjonsskjemaet, besøksplanleggeren, analysedashbordet og koblingen mot DHIS2.",
          ),
        ],
      },
      {
        heading: "Problemet",
        blocks: [
          p(
            "Skoleinspektørene i Edutopia brukte papirskjemaer. Hver inspektør registrerte data på sin egen måte, en rapport kunne ta opptil tre måneder, nye inspeksjoner bygde ikke på de forrige, og rektorene fikk lite eller ingen tilbakemelding. Mange inspektører sluttet, og det var lite tid til hvert besøk.",
          ),
        ],
      },
      {
        heading: "Prosessen",
        blocks: [
          p(
            "velg skole, registrer data, gå gjennom funnene med rektor og lag tiltak, og til slutt oppsummering og signering.",
            "Inspeksjon i fire steg:",
          ),
          {
            kind: "figure",
            images: [{ src: dhis2Steg1, alt: "Skjermbilde av steg 1 i inspeksjonsskjemaet. Inspektøren har valgt skolen Bethel LBS. Under står det at skolen sist ble inspisert 11. november og at ett tiltak fortsatt er åpent, og inspektøren velger mellom rutineinspeksjon og oppfølging.", width: 766, height: 568 }],
            caption: "Steg 1: inspektøren velger skole og type inspeksjon, og ser når skolen sist ble inspisert og hvor mange tiltak som fortsatt er åpne. Skjermbildene er tatt i november 2026, etter at appen ble flyttet over til en nyere DHIS2-instans.",
          },
          {
            kind: "figure",
            images: [{ src: dhis2Steg2, alt: "Skjermbilde av steg 2. Under hvert felt for klasserom og toaletter står verdien fra forrige inspeksjon. Toalettfeltet har en advarsel om at tallet har økt med 50 prosent siden sist og avviker fra skoletellingen.", width: 766, height: 568 }],
            caption: "Steg 2: hvert spørsmål viser hva som ble funnet sist. Når et tall endrer seg mye, ber appen inspektøren sjekke det.",
          },
          {
            kind: "figure",
            images: [{ src: dhis2Steg3, alt: "Skjermbilde av steg 3. En gul boks lister sju verdier som bør dobbeltsjekkes, med en avkrysningsboks for å bekrefte dem. Under er en tabell som sammenligner dette besøket med forrige inspeksjon og skoletellingen fra 2025.", width: 766, height: 568 }],
            caption: "Steg 3: før gjennomgangen med rektor samler appen verdiene som bør dobbeltsjekkes, og sammenligner med forrige inspeksjon og skoletellingen.",
          },
          {
            kind: "figure",
            images: [{ src: dhis2Steg4, alt: "Skjermbilde av steg 4 med inspeksjonsrapporten: skole, dato, inspektør, type inspeksjon og samlet tilstand, fulgt av en tabell med funnene.", width: 766, height: 568 }],
            caption: "Steg 4: rapporten som inspektøren og rektor går gjennom og signerer sammen.",
          },
          p(
            "Vi måtte bygge appen med komponentene og designsystemet til DHIS2. Det er derfor den ser ut som resten av plattformen, og ikke som noe vi ville tegnet fra bunnen. Når vi ikke kunne velge farger og komponenter fritt, handlet designarbeidet mest om flyten: rekkefølgen på stegene, og hva inspektøren får se når.",
            "Designsystemet.",
          ),
          p(
            "en oversikt som sorterer skolene etter hvor kritisk situasjonen er, med kalender og historikk fra tidligere inspeksjoner.",
            "Planlegging:",
          ),
          p(
            "sammendrag, etterlevelse av standarder, utvikling over tid og sammenligning mellom skoler.",
            "Analyse:",
          ),
          {
            kind: "figure",
            images: [
              {
                src: dhis2Skisser,
                alt: "Tre papirskisser fra gruppearbeidet. Den første viser flyten i planleggeren fra skoleliste til kalender. Den andre viser skjemaflyten med skjermer for skole, fasiliteter og klasserom. Den tredje viser et kart med skoler som nåler og fargekoder i rødt, gult og grønt.",
                width: 1538,
                height: 670,
              },
            ],
            caption:
              "Papirskisser fra starten av prosjektet: flyten i planleggeren, skjemaflyten og et kart med fargekoder for skolene.",
          },
          p(
            "Vi skisserte først et kart med fargekoder for skolene, men valgte bevisst en sorterbar tabell. Den gjør det lett å sammenligne poeng, besøksdatoer og status, og den laster raskt på enkle enheter med ustabilt nett.",
          ),
        ],
      },
      {
        heading: "Hva jeg lærte",
        blocks: [
          p(
            "Å designe innenfor en stor plattform betyr å bruke det plattformen allerede kan. I ettertid ville vi flyttet mer av valideringen inn i programreglene i DHIS2 i stedet for å skrive den selv i React. Det hadde gjort appen enklere å vedlikeholde.",
          ),
          p(
            "Plattformen formet designet mer enn jeg trodde. Hierarkiet av skoler og distrikter i DHIS2 bestemte hvordan planleggeren ble bygget, og UI-biblioteket ga et enhetlig uttrykk, men ga mindre frihet.",
          ),
        ],
      },
    ],
  },
];

export const otherProjects = [
  {
    title: "School Dashboard",
    text: "En dashbordapp der skoler kan følge med på resultater og oppmøte.",
    href: "https://github.com/HalvorHetland/SchoolDashboardApp",
  },
  {
    title: "Organizer AI",
    text: "En KI-drevet organisator som håndterer oppgaver og timeplaner med naturlig språk.",
    href: "https://github.com/HalvorHetland/OrganizerAi",
  },
];


export function caseUrl(slug: string) {
  return `/prosjekter/${slug}/`;
}

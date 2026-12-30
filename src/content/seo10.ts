import type { CopyBlock } from "./product-bodies";

export type SeoSection = { h2: string; paragraphs: string[] };
export type SeoFaq = { question: string; answer: string };
export type SeoLink = { sentence: string; anchor: string; url: string };

export function linkSentence(link: SeoLink): string {
  if (!link.sentence.includes(link.anchor)) {
    throw new Error(`Kotva „${link.anchor}“ není ve větě: ${link.sentence}`);
  }
  return link.sentence.replace(link.anchor, `[${link.anchor}](${link.url})`);
}

export function sectionsToBlocks(sections: SeoSection[]): CopyBlock[] {
  return sections.flatMap((section) => [
    { t: "h2" as const, text: section.h2 },
    ...section.paragraphs.map((text) => ({ t: "p" as const, text })),
  ]);
}

export function linksToBlocks(links: SeoLink[]): CopyBlock[] {
  return links.map((link) => ({ t: "p" as const, text: linkSentence(link) }));
}

export function faqsFromSeo(faqs: SeoFaq[]): { q: string; a: string }[] {
  return faqs.map((faq) => ({ q: faq.question, a: faq.answer }));
}

export const pergolySeo = {
  title: "Pergoly na míru Brno – dřevěné pergoly | DRAXOR",
  description:
    "Dřevěné pergoly na míru k domu, chatě i do zahrady a přehled dalších možností. Brno a Jihomoravský kraj. Pošlete nezávaznou poptávku.",
  h1: "Pergoly na míru: dřevěné pergoly k domu i do zahrady",
  sections: [
    {
      h2: "Pergola navržená podle vašeho místa",
      paragraphs: [
        "Pergola dokáže z kusu zahrady nebo z volné plochy u domu udělat místo, kde se dobře sedí, obědvá i odpočívá. V DRAXOR navrhujeme a stavíme pergoly na míru v Brně a v Jihomoravském kraji. Nevycházíme jen z rozměru na papíře. Zajímá nás, kde má pergola stát, jak k ní budete chodit a k čemu vám má sloužit.",
        "Někdo chce zastíněný stůl hned u kuchyně, jiný klidné posezení v zadní části pozemku nebo zázemí u chaty. Každé z těch míst má jiné slunce, jiný terén a jiné okolní stavby. Proto rozměr, umístění i napojení na terasu řešíme společně s vámi a podle toho, co na pozemku skutečně je.",
      ],
    },
    {
      h2: "Typy pergol, které stavíme",
      paragraphs: [
        "Základní volbou je dřevěná pergola. Hodí se tam, kde chcete, aby stavba působila přirozeně a navazovala na zahradu, dřevěný obklad nebo terasu. Tesařská konstrukce se dá přizpůsobit tvaru místa a vzhledu domu či chaty, takže pergola nepůsobí jako cizí prvek dodatečně postavený vedle.",
        "Pergola k domu navazuje na vchod do zahrady nebo na obytnou místnost. U ní sledujeme hlavně fasádu, okna, dveře a výšky, aby konstrukce nebránila v průchodu a zbytečně nestínila uvnitř. Samostatně stojící pergola dává větší volnost v umístění. Můžete ji postavit tam, kde je hezký výhled, příjemný stín nebo dost místa pro větší stůl.",
        "Vedle dřevěných stavíme také hliníkové bioklimatické pergoly s natáčecími lamelami, u kterých si regulujete stín a proudění vzduchu. Nosnou část pergoly může tvořit i kovová konstrukce. Všechny možnosti se liší vzhledem i péčí, proto je s vámi porovnáme ještě před návrhem.",
      ],
    },
    {
      h2: "Materiály a jejich vzhled",
      paragraphs: [
        "U dřevěných pergol přichází v úvahu smrk v podobě hranolů KVH nebo lepených profilů BSH. Jde o sušené, tříděné a rozměrově klidné dřevo, které se dobře uplatní v nosné konstrukci. Modřín má výraznou přirozenou kresbu a hodí se tam, kde chcete, aby dřevo bylo na pohled opravdu znát.",
        "Pro obklady a detaily můžeme probrat také thermowood, tedy tepelně upravené dřevo s klidnějším povrchem. Konkrétní dřevinu volíme podle toho, jak je místo vystavené slunci a dešti, jaký vzhled se vám líbí a kolik péče chcete pergole věnovat. Dřevo venku se postupně mění, a proto se vyplatí povrch průběžně kontrolovat.",
        "Hliník používáme u bioklimatických pergol. Má čistý technický vzhled a dobře se doplňuje s moderní architekturou. Který materiál dává smysl právě u vás, poznáme nejlépe podle fotek a popisu místa.",
      ],
    },
    {
      h2: "Založení pergoly na zemních vrutech",
      paragraphs: [
        "Pergola potřebuje stabilní založení, ke kterému se sloupky bezpečně ukotví. Jednou z možností jsou zemní vruty. Zavádějí se do země a slouží jako bodové založení, takže podpírají konstrukci v místech, kde to návrh potřebuje.",
        "Vruty se ale nehodí automaticky na každý pozemek. Záleží na podloží, sklonu terénu, velikosti pergoly a také na tom, co je v zemi. Víte-li o vedeních, starých základech, navážce nebo kamení, napište nám to hned v poptávce. Pokud na místě už je zpevněná plocha nebo terasa, posoudíme, jak na ni pergolu napojit. Způsob založení doporučíme až podle konkrétní situace, protože to, co fungovalo u souseda, nemusí být správné u vás.",
      ],
    },
    {
      h2: "Jak chcete pergolu během roku používat",
      paragraphs: [
        "Než se začne řešit vzhled, zkuste si představit běžný den pod pergolou. Bude to místo pro rodinné obědy, klidný kout na čtení, nebo krytý přechod mezi domem a zahradou? Stůl s židlemi potřebuje prostor i na pohodlné odsunutí, lehátka zase jiné rozvržení než posezení u grilu. Vyplatí se myslet také na to, kudy budete procházet, aby sloupky nestály v cestě ke dveřím nebo na trávník.",
        "Všímejte si, odkud na vybrané místo svítí slunce v době, kdy tam nejraději sedáváte, a ze které strany fouká nebo je vidět od sousedů. Podle toho se dá přemýšlet o stínění nebo markýze. Nabízíme obojí a je praktické zmínit tento požadavek už při první domluvě, aby stínění ladilo s konstrukcí.",
        "U pergoly připojené k domu se podívejte také na okna, dveře a okapy v okolí. Na fotce by proto měla být vidět celá stěna i kus zahrady, nejen samotná plocha pro posezení. U samostatně stojící pergoly zase pomůže záběr, ze kterého je zřejmá cesta od domu nebo chaty.",
      ],
    },
    {
      h2: "Jak probíhá zakázka",
      paragraphs: [
        "Začínáme konzultací. Stačí nám poslat přibližný rozměr, obec, fotku místa a pár vět o tom, jak si pergolu představujete. Ptáme se na to, odkud svítí slunce, kde chcete sedět, zda má stavba přiléhat k domu a jestli k ní plánujete terasu nebo jiné prvky.",
        "Následuje návrh. Upřesníme v něm tvar, materiál, umístění sloupků a napojení na okolí. V této fázi se věci mění nejsnáz, proto se nebojte říct, co vám nesedí. Po odsouhlasení připravíme konstrukci a domluvíme montáž na místě.",
        "Před montáží je dobré zajistit k místu volný přístup a přesunout věci, které by překážely. Hotovou pergolu s vámi projdeme a poradíme, na co se při péči zaměřit. Pokud chcete řešit zároveň terasu, navrhneme obě části společně, aby seděly výšky, rozměry i materiály a nemuseli jste se k napojení vracet dodatečně.",
      ],
    },
  ] satisfies SeoSection[],
  faqs: [
    {
      question: "Kam pergolu umístit?",
      answer:
        "K domu, k chatě, k terase nebo samostatně do zahrady. Umístění volíme podle slunce, provozu kolem domu a možností pozemku.",
    },
    {
      question: "Dřevo, hliník, nebo kovová konstrukce?",
      answer:
        "Každá možnost má jiný vzhled a jinou péči. Dřevo působí přirozeně, hliník používáme u bioklimatických pergol s natáčecími lamelami a kov může tvořit nosnou část.",
    },
    {
      question: "Může pergola navazovat na terasu?",
      answer: "Ano. Obě části je nejlepší navrhnout společně, aby na sebe navazovaly rozměry, výšky i založení.",
    },
    {
      question: "Je možné pergolu založit na zemních vrutech?",
      answer: "Ano, pokud to pozemek a stavba dovolují. Vhodnost posuzujeme podle podloží, terénu a velikosti konstrukce.",
    },
    {
      question: "Co poslat do poptávky?",
      answer: "Přibližný rozměr, obec, fotku místa a informaci, zda má pergola navazovat na dům nebo terasu.",
    },
    {
      question: "Kolik pergola stojí?",
      answer: "Cena na zakázku. Záleží na velikosti, materiálu, založení a podmínkách na místě.",
    },
  ] satisfies SeoFaq[],
  links: [
    {
      sentence: "Chcete si stín nastavovat lamelami? Prohlédněte si hliníkové bioklimatické pergoly.",
      anchor: "hliníkové bioklimatické pergoly",
      url: "/bioklimaticke-pergoly/",
    },
    {
      sentence: "K pergole můžete poptat i dřevěné a WPC terasy.",
      anchor: "dřevěné a WPC terasy",
      url: "/terasy/",
    },
    {
      sentence: "Pro posezení dál od domu se podívejte také na dřevěné altány.",
      anchor: "dřevěné altány",
      url: "/altany/",
    },
    {
      sentence: "Jak o dřevo a konstrukci pečovat, popisuje článek o údržbě pergoly.",
      anchor: "údržbě pergoly",
      url: "/blog/udrzba-pergoly/",
    },
    {
      sentence: "Váháte mezi typy? Přečtěte si srovnání klasické a bioklimatické pergoly.",
      anchor: "srovnání klasické a bioklimatické pergoly",
      url: "/blog/klasicka-pergola-nebo-bioklimaticka/",
    },
    {
      sentence: "Pošlete nám nezávaznou poptávku pergoly s fotkou místa.",
      anchor: "nezávaznou poptávku pergoly",
      url: "/#poptavka",
    },
    {
      sentence: "Chcete mít nad posezením natáčecí lamely? Prohlédněte si hliníkové bioklimatické pergoly.",
      anchor: "hliníkové bioklimatické pergoly",
      url: "/bioklimaticke-pergoly/",
    },
  ] satisfies SeoLink[],
  imageAlts: [
    "Dřevěná pergola u rodinného domu",
    "Samostatně stojící dřevěná pergola v zahradě",
    "Pergola s posezením na terase",
  ],
};

export const terasySeo = {
  title: "Dřevěné a WPC terasy na míru Brno | DRAXOR",
  description:
    "Dřevěné a WPC terasy na míru k domu, chatě i bazénu, také na zemních vrutech. Porovnáme materiály a navrhneme řešení. Pošlete poptávku.",
  h1: "Dřevěné a WPC terasy na míru – Brno a Jihomoravský kraj",
  sections: [
    {
      h2: "Terasa, která navazuje na dům i zahradu",
      paragraphs: [
        "Terasa je místo, po kterém se chodí bosky, stojí na něm stůl a často propojuje obývací pokoj se zahradou. V DRAXOR stavíme dřevěné a WPC terasy na míru k domu, chatě i kolem bazénu v Brně a v Jihomoravském kraji. Tvar, skladbu prken i napojení na okolí volíme podle konkrétního místa.",
        "Nejde jen o to, jak bude vypadat povrch. Stejně důležité je to, co po dokončení neuvidíte: spodní konstrukce, spád, odvětrání a kotvení. Právě těmto částem věnujeme pozornost už při návrhu, protože pozdější úpravy pod hotovou plochou jsou pracné.",
      ],
    },
    {
      h2: "Typy teras podle umístění",
      paragraphs: [
        "Terasa u domu obvykle navazuje na dveře do zahrady. Řešíme u ní výšku vůči podlaze v interiéru, odtok vody směrem od stavby a to, kudy budete chodit dál na pozemek. Dobře zvolená šířka dovolí posadit se ke stolu a zároveň pohodlně projít.",
        "Terasa u chaty bývá prodloužením obytného prostoru. Může mít jednoduchý tvar před vstupem, nebo obíhat část stavby podle výhledu a slunce. Na svažitém pozemku je potřeba promyslet, jak bude plocha usazená do terénu a jak se na ni bude nastupovat.",
        "Terasa kolem bazénu je ve styku s vodou častěji než jiné plochy. Tvar a šířku ochozu určíme podle bazénu a pozemku. Plocha musí být dobře odvodněná a navržená tak, aby dřevo nebo kompozit mohly po namočení znovu vyschnout.",
      ],
    },
    {
      h2: "Dřevo, nebo WPC",
      paragraphs: [
        "Dřevěná terasa má přirozenou kresbu a každé prkno vypadá trochu jinak. Typickou volbou je modřín, který se pro udržení barvy olejuje. Pokud o povrch pečovat nebudete, jeho odstín se vlivem počasí změní. Někomu se taková patina líbí, jiný chce původní barvu udržovat, a to je dobré si ujasnit předem.",
        "WPC je dřevoplastový kompozit. Neolejuje se, stačí ho pravidelně zametat a mýt. Počítejte ale s tím, že nejde o masivní dřevo: nemá stejnou kresbu ani stejný dojem na dotek a tmavé odstíny se na slunci mohou víc zahřívat. To je znát hlavně na plochách, po kterých se chodí bez bot.",
        "Při rozhodování proto porovnejte vzhled, péči a polohu terasy. Dřevo vyberte, pokud je pro vás důležitý přírodní materiál a nevadí vám starat se o povrch. WPC dává smysl, když chcete jednodušší běžnou údržbu a vyhovuje vám jeho vzhled. Ani u jedné varianty se neobejdete bez dobře řešené spodní konstrukce. Zajímá-li vás thermowood, tedy tepelně upravené dřevo, probereme s vámi, zda se pro vaše místo hodí.",
      ],
    },
    {
      h2: "Založení terasy na zemních vrutech",
      paragraphs: [
        "Spodní konstrukce terasy se ukládá na stabilní podklad. Jednou z možností jsou zemní vruty, které se zavádějí do země a tvoří bodové opory pro nosný rošt. Pod terasou tak může proudit vzduch a voda má prostor odtéct.",
        "Vhodnost vrutů závisí na podloží, terénu, výšce a velikosti terasy. Na některých místech může být lepší jiné řešení, zejména když už tam leží zpevněná plocha nebo jsou v zemi překážky. Pošlete nám proto fotky a napište, co o pozemku víte, včetně vedení, jímek nebo starších základů. Založení doporučíme podle skutečné situace.",
      ],
    },
    {
      h2: "Promyslete si, co bude na terase stát",
      paragraphs: [
        "Velikost terasy se nejlépe odhaduje podle toho, co se na ní bude dít. Jídelní stůl potřebuje místo i pro odsunuté židle, lehátka chtějí klidnější část a gril je dobré umístit tak, aby kouř netáhl přímo do otevřených dveří. Zamyslete se i nad průchodem z domu do zahrady, ať vede přirozeně a nemusíte kličkovat mezi nábytkem.",
        "Pokud uvažujete o vířivce, větších truhlících nebo jiném těžším vybavení, napište to rovnou do poptávky. Takovou věc je potřeba zohlednit už při návrhu spodní konstrukce. Stejně tak nám řekněte, zda chcete terasu později doplnit pergolou nebo stíněním.",
      ],
    },
    {
      h2: "Návaznost na dům, zahradu a bazén",
      paragraphs: [
        "Důležité je, jak se bude na terasu vstupovat a jak na ni naváže okolní plocha. Vyfoťte dveře, práh, fasádu a terén, na kterém má terasa ležet. Upozorněte nás na svah, místa, kde po dešti stojí voda, nebo na šachty a poklopy, ke kterým potřebujete zachovat přístup.",
        "U bazénu přemýšlejte, odkud do něj budete chodit a kde chcete mít suché místo na ručníky. Směr kladení prken a barevný odstín pak můžete sladit s fasádou, okny nebo zahradním nábytkem. Tmavý odstín WPC působí elegantně, na přímém slunci se ale může víc zahřát, což poznáte hlavně bosou nohou.",
        "Myslete i na běžnou péči. Spadané listí a hlínu je dobré průběžně zametat, aby povrch zůstal příjemný. U modřínu počítejte s olejováním, pokud chcete udržet jeho barvu.",
      ],
    },
    {
      h2: "Jak probíhá zakázka",
      paragraphs: [
        "Začíná to konzultací. Potřebujeme znát přibližné rozměry, obec a představu o materiálu, pomohou i fotky místa z více úhlů. Řekněte nám, jestli má na terase stát velký stůl, gril, lehátka nebo pergola a zda bude navazovat na bazén.",
        "V návrhu upřesníme tvar, směr pokládky prken, výšku, spád, založení a ukončení hran. Zkontrolujte si zejména vstupy, průchody a místa, ke kterým budete potřebovat přístup i po dokončení. Změny je nejlepší vyřešit právě teď.",
        "Po odsouhlasení připravíme potřebné prvky a domluvíme montáž. Nejprve vzniká založení a spodní konstrukce, na ni se pokládá povrch a dokončují se hrany a napojení. Hotovou terasu spolu projdeme a připomeneme si, jak o zvolený materiál pečovat.",
      ],
    },
  ] satisfies SeoSection[],
  faqs: [
    {
      question: "Dřevo, nebo WPC?",
      answer:
        "Dřevo má přirozenou kresbu a potřebuje péči o povrch. WPC se neolejuje, ale vypadá jinak a jeho tmavé odstíny se na slunci mohou víc zahřívat.",
    },
    {
      question: "Jak se o terasu starat?",
      answer: "Modřín se pro udržení barvy olejuje. WPC stačí pravidelně zametat a mýt. U obou dbejte na to, aby voda mohla odtékat.",
    },
    {
      question: "Hodí se terasa k bazénu?",
      answer: "Ano, dřevěná i WPC. Navrhneme ji tak, aby voda odtékala a materiál mohl vysychat.",
    },
    {
      question: "Lze terasu postavit na zemních vrutech?",
      answer: "Ano, terasy na zemních vrutech stavíme. Vhodnost ale posuzujeme podle pozemku a konkrétní stavby.",
    },
    {
      question: "Může být na terase pergola?",
      answer: "Pergolu je nejlepší plánovat spolu s terasou, aby se s jejím založením a sloupky počítalo už v návrhu.",
    },
    {
      question: "Kolik bude terasa stát?",
      answer: "Cena na zakázku. Záleží na velikosti, materiálu a terénu, pošlete proto přibližné rozměry a fotku místa.",
    },
  ] satisfies SeoFaq[],
  links: [
    {
      sentence: "Stín nad posezením vám zajistí pergoly na míru.",
      anchor: "pergoly na míru",
      url: "/pergoly/",
    },
    {
      sentence: "Vlastnosti kompozitu shrnuje článek o WPC na terasy.",
      anchor: "článek o WPC na terasy",
      url: "/blog/wpc-kompozit-na-terasy/",
    },
    {
      sentence: "Přečtěte si také, čím se liší modřín a sibiřský modřín.",
      anchor: "modřín a sibiřský modřín",
      url: "/blog/modrin-a-sibirsky-modrin/",
    },
    {
      sentence: "Více o materiálu najdete v článku o tepelně upraveném dřevě.",
      anchor: "článku o tepelně upraveném dřevě",
      url: "/blog/thermowood-tepelne-upravene-drevo/",
    },
    {
      sentence: "Další prvky k domu ukazuje přehled exteriéru a zahrady.",
      anchor: "přehled exteriéru a zahrady",
      url: "/zahrada/",
    },
    {
      sentence: "Pošlete nám nezávaznou poptávku terasy.",
      anchor: "nezávaznou poptávku terasy",
      url: "/#poptavka",
    },
    {
      sentence: "Přečtěte si, kdy se hodí zemní vruty pro terasu a co o pozemku připravit.",
      anchor: "zemní vruty pro terasu",
      url: "/blog/zemni-vruty-terasa-a-chata/",
    },
  ] satisfies SeoLink[],
  imageAlts: ["Dřevěná terasa u rodinného domu", "Terasa z WPC prken", "Terasový ochoz kolem bazénu"],
};

export const aFrameSeo = {
  title: "A-frame chata Alpin na klíč | DRAXOR",
  description:
    "A-frame chata Alpin o ploše kolem 50 m²: strmá střecha, prosklený štít a obytné podkroví. Na klíč v Brně a Jihomoravském kraji.",
  h1: "A-frame chata na klíč Alpin – Brno a Jihomoravský kraj",
  sections: [
    {
      h2: "Chata, kterou poznáte podle štítu",
      paragraphs: [
        "Strmá sedlová střecha sahající téměř k zemi, prosklený štít a vzdušný interiér pod přiznanými trámy. To je A-frame. Náš model Alpin má kompaktní plochu kolem 50 m² a stavíme ho na klíč v Brně a po celém Jihomoravském kraji.",
        "Alpin se hodí jako rekreační chata na vlastním pozemku, zázemí pro glamping i ubytování k pronájmu. Je to výchozí model, který upravíme podle vašich představ a pozemku.",
      ],
    },
    {
      h2: "Dispozice a vnitřní prostor",
      paragraphs: [
        "Štítové prosklení pouští do interiéru světlo a z obytné části dělá vyhlídku do krajiny. Proto se vyplatí promyslet, kam bude štít mířit: za výhledem, za sluncem, nebo raději stranou od sousedů a cesty.",
        "Pod vrcholem střechy je obytné podkroví, které poslouží na spaní nebo jako klidná pracovna. Šikmé stěny ovlivňují využití prostoru, takže nábytek a úložná místa je dobré řešit už v návrhu. Nižší části u okrajů se hodí pro postel, lavici nebo skříňky, vyšší střed pro pohyb a vaření.",
        "K chatě patří terasa, kde začíná ranní káva i večery venku. Dispozici, velikost terasy i vybavení navrhujeme individuálně, ať dáváte přednost víc ložnicím, větší kuchyni, nebo prostornější koupelně.",
      ],
    },
    {
      h2: "Materiál a provedení",
      paragraphs: [
        "Stavíme z kvalitního severského dřeva: borovice, modřínu a severského smrku. Masivní trámy zůstávají v interiéru přiznané a dávají prostoru charakter. Fasádní palubky i trámy můžeme kartáčovat a ošetřit přírodními oleji, aby vynikla kresba dřeva.",
        "Stejnou péči věnujeme vrstvám, které po dokončení nejsou vidět, tedy izolaci, membránám a jejich pečlivému přelepení. Skladbu stěn a střechy i typ krytiny volíme podle projektu a toho, zda chatu chcete užívat o víkendech, nebo i v zimě.",
        "Kombinujeme CNC opracování s tradičními tesařskými a truhlářskými postupy, díky čemuž spoje přesně sedí. Chatu lze založit na betonových patkách, zemních vrutech nebo základové desce. Volba závisí na terénu, podloží a velikosti stavby.",
      ],
    },
    {
      h2: "Postup od první myšlenky po předání",
      paragraphs: [
        "Při konzultaci probereme vaše představy, pozemek a způsob užívání chaty. Pomohou fotky místa, informace o příjezdu a o tom, co už na pozemku stojí.",
        "Potom připravíme návrh s vizualizací Alpinu upraveného na míru. Ještě před stavbou uvidíte, jak bude chata vypadat, kam se otevře prosklený štít a jak se usadí do terénu. Úpravy nejprve promítneme do návrhu, takže víte, do čeho jdete.",
        "Velkou část konstrukce připravíme díky prefabrikaci předem. Na pozemku pak náš tým chatu postaví a předá vám ji. Co bude dodávka na klíč zahrnovat, od základů po interiér, domluvíme individuálně podle projektu. Při předání vám vysvětlíme, jak pečovat o dřevěné povrchy.",
      ],
    },
    {
      h2: "Co si ujasnit před návrhem",
      paragraphs: [
        "Tvar A-frame chaty přináší osobitý interiér se šikmými stěnami, a proto se vyplatí přemýšlet o nábytku předem. Vyšší skříně se lépe uplatní u rovných stěn, nízké úložné prostory naopak dobře využijí místa pod sklonem střechy. Napište nám, kolik lidí bude na chatě obvykle přespávat, zda chcete v podkroví spát, nebo pracovat, a jestli tam budete jezdit jen v létě, nebo i v chladnější části roku.",
        "Promyslete také orientaci prosklené stěny. Štít může mířit do zahrady, k lesu nebo k výhledu, ale stojí za to zvážit i slunce a soukromí. Terasa před vchodem pak může sloužit jako přirozené pokračování obytné části.",
        "K poptávce připojte fotografie pozemku, obec a popis příjezdu. Protože velkou část konstrukce připravujeme předem, je dobré vědět, jak se na místo dá dostat. Rozsah dodávky na klíč si domluvíme individuálně, takže rovnou uveďte, co od nás očekáváte a co si chcete zajistit sami.",
      ],
    },
  ] satisfies SeoSection[],
  faqs: [
    {
      question: "Na jakých základech A-frame chata stojí?",
      answer: "Na betonových patkách, zemních vrutech nebo základové desce. Řešení doporučíme po prohlídce pozemku.",
    },
    {
      question: "Dá se v ní bydlet celoročně?",
      answer: "Záleží na projektu. Podle způsobu užívání navrhneme izolaci, skladbu konstrukce a vytápění.",
    },
    {
      question: "Můžu si Alpin upravit?",
      answer: "Ano. Alpin je výchozí model, který přizpůsobíme vašim představám i pozemku.",
    },
    {
      question: "Jak dlouho stavba trvá?",
      answer: "Doba se odvíjí od projektu, velikosti a rozsahu dodávky. Harmonogram probereme při konzultaci.",
    },
    {
      question: "Jakou údržbu dřevo potřebuje?",
      answer: "Povrchy vystavené slunci a dešti pravidelně kontrolujte a podle potřeby obnovte nátěr olejem nebo lazurou.",
    },
  ] satisfies SeoFaq[],
  links: [
    {
      sentence: "Rozdíly mezi tvary chat popisuje článek A-frame chata versus klasická chata.",
      anchor: "A-frame chata versus klasická chata",
      url: "/blog/a-frame-versus-klasicka-chata/",
    },
    {
      sentence: "Možnosti založení porovnává článek o patkách, zemních vrutech a pasech.",
      anchor: "článek o patkách, zemních vrutech a pasech",
      url: "/blog/zaklady-patky-zemni-vruty-pasy/",
    },
    {
      sentence: "Pošlete nám poptávku chaty Alpin s popisem pozemku.",
      anchor: "poptávku chaty Alpin",
      url: "/#poptavka",
    },
    {
      sentence: "Dáváte-li přednost tradičnějšímu tvaru, podívejte se na dřevěné chaty s obkladem.",
      anchor: "dřevěné chaty s obkladem",
      url: "/chaty/",
    },
    {
      sentence: "Plánujete spíš rodinný dům? Podívejte se na naše dřevostavby na míru.",
      anchor: "dřevostavby na míru",
      url: "/drevostavby/",
    },
  ] satisfies SeoLink[],
  imageAlts: [
    "A-frame chata se strmou střechou a proskleným štítem",
    "Interiér A-frame chaty s přiznanými trámy",
  ],
};

export const chatySeo = {
  title: "Dřevěné chaty s obkladem 25, 40 a 60 m² | DRAXOR",
  description:
    "Dřevěné chaty s obkladem v rámové konstrukci, orientačně 25, 40 a 60 m². Navrhneme je podle vašeho pozemku v Brně a Jihomoravském kraji.",
  h1: "Dřevěné chaty s obkladem 25, 40 a 60 m² na zakázku",
  links: [
    {
      sentence: "Hledáte zázemí spíš pro trvalé bydlení? Prohlédněte si dřevostavby a rodinné domy na míru.",
      anchor: "dřevostavby a rodinné domy na míru",
      url: "/drevostavby/",
    },
    {
      sentence: "Láká vás výrazný štít a obytné podkroví? Prohlédněte si, jak vypadá A-frame chata Alpin.",
      anchor: "A-frame chata Alpin",
      url: "/a-frame-chata/",
    },
    {
      sentence:
        "U menších staveb mohou být řešením zemní vruty pro chatu, záleží ale na podloží a konkrétní stavbě.",
      anchor: "zemní vruty pro chatu",
      url: "/blog/zemni-vruty-terasa-a-chata/",
    },
  ] satisfies SeoLink[],
};

export const drevostavbySeo = {
  title: "Dřevostavby a domy na míru Brno | DRAXOR",
  description:
    "Panelové dřevostavby a rodinné domy na míru. Konstrukci, izolaci i vzhled řešíme podle projektu. Brno a Jihomoravský kraj.",
  h1: "Dřevostavby a rodinné domy na míru",
  links: [
    {
      sentence: "Pro víkendy a rekreaci se podívejte na naše dřevěné chaty s obkladem.",
      anchor: "dřevěné chaty s obkladem",
      url: "/chaty/",
    },
    {
      sentence: "Pro rekreační bydlení se strmou střechou může být zajímavá A-frame chata Alpin.",
      anchor: "A-frame chata Alpin",
      url: "/a-frame-chata/",
    },
  ] satisfies SeoLink[],
};

export const bioklimatickeSeo = {
  title: "Hliníkové bioklimatické pergoly s lamelami | DRAXOR",
  description:
    "Hliníkové pergoly s natáčecími lamelami, kterými regulujete stín a proudění vzduchu. K domu, chatě i terase v Brně a okolí.",
  h1: "Hliníkové bioklimatické pergoly s natáčecími lamelami",
  links: [
    {
      sentence: "Je vám bližší přírodní vzhled dřeva? Podívejte se na dřevěné pergoly na míru.",
      anchor: "dřevěné pergoly na míru",
      url: "/pergoly/",
    },
  ] satisfies SeoLink[],
};

export const zahradaSeoCopy = {
  title: "Zahrada a exteriér na míru Brno | DRAXOR",
  description:
    "Přehled prvků k domu a do zahrady: terasy, pergoly, altány, ploty, brány i střechy. Vyberte si, co řešit. Brno a Jihomoravský kraj.",
  h1: "Zahrada a exteriér: přehled prvků k domu i chatě",
  links: [
    {
      sentence: "Záhony, lavice nebo zástěny najdete na stránce zahradní práce a drobné dřevěné prvky.",
      anchor: "zahradní práce a drobné dřevěné prvky",
      url: "/zahradni-prace/",
    },
  ] satisfies SeoLink[],
};

export const zahradniPraceSeo = {
  title: "Zahradní práce a drobné dřevěné prvky | DRAXOR",
  description:
    "Vyvýšené záhony, lavice, zástěny a drobné přístřešky ze dřeva na míru. Zahradní práce v Brně a Jihomoravském kraji.",
  h1: "Zahradní práce: záhony, lavice, zástěny a přístřešky",
  links: [
    {
      sentence: "Pokud řešíte exteriér jako celek, projděte si přehled prvků pro zahradu a exteriér.",
      anchor: "přehled prvků pro zahradu a exteriér",
      url: "/zahrada/",
    },
  ] satisfies SeoLink[],
};

export const podlahySeo = {
  title: "Dřevěné podlahy na míru Brno | DRAXOR",
  description:
    "Dřevěné podlahy na míru místnosti pro domy, chaty i dřevostavby v Brně a Jihomoravském kraji. Cena na zakázku, pošlete poptávku.",
  h1: "Dřevěné podlahy na míru pro dům i chatu",
  sections: [
    {
      h2: "Přírodní povrch podle vaší místnosti",
      paragraphs: [
        "Podlaha je v místnosti vidět pořád a chodíte po ní každý den. Dřevěná podlaha od DRAXOR vychází z rozměrů a účelu konkrétního prostoru a nabízí přírodní povrch, který může navázat na strop, obklad nebo nábytek. Působíme v Brně a v Jihomoravském kraji.",
        "Ať zařizujete obývací pokoj, ložnici v podkroví nebo interiér chaty, nejprve potřebujeme vědět, jak se bude místnost používat. Jiné nároky má klidná ložnice a jiné vstupní prostor, kam se chodí rovnou ze zahrady.",
      ],
    },
    {
      h2: "Výběr dřeva a vzhledu",
      paragraphs: [
        "Při výběru nejde jen o barvu. Dřeviny se liší kresbou, tvrdostí i tím, jak na nich vypadají stopy běžného používání. Dub má výraznou kresbu a patří mezi tvrdé dřeviny, proto se často zvažuje do obytných místností. Světlejší a měkčí dřevo, například smrk, vytváří jiný dojem a otlaky na něm bývají vidět dříve.",
        "Rozhodnout se vám pomůže také pohled na zbytek interiéru. Světlá podlaha prostor opticky projasní, tmavší působí výrazněji a lépe na ní vyniknou světlé stěny. Pokud už máte v místnosti dřevěný strop nebo obklad, nemusí být vše ze stejné dřeviny. Důležité je, aby spolu odstíny a kresba ladily.",
        "Pošlete nám fotky nábytku, dveří a stěn. Podle nich se o vzhledu mluví mnohem snáz než jen podle názvu dřeviny. Vzorky a fotografie navíc posuzujte při denním i umělém světle, protože odstín může působit pokaždé trochu jinak.",
      ],
    },
    {
      h2: "Co si promyslet před poptávkou",
      paragraphs: [
        "Napište nám přibližnou plochu, tvar místnosti a popište současný podklad. Zajímá nás, zda jde o novostavbu, úpravu staršího domu nebo chatu, která se užívá jen část roku. Kolísání teploty a vlhkosti má na dřevo vliv, proto je dobré o něm vědět předem.",
        "Máte-li podlahové vytápění nebo ho plánujete, uveďte to hned na začátku, protože ovlivňuje úvahu o materiálu i skladbě. Zmiňte také přechody do sousedních místností, výšku dveří a místa, kde bude stát kuchyňská linka nebo těžší nábytek.",
        "Pokud si nejste jistí stavem podkladu, stačí popsat, co o něm víte, a přiložit fotky. Rozsah prací upřesníme podle konkrétní situace.",
      ],
    },
    {
      h2: "Od představy k nabídce",
      paragraphs: [
        "Začneme poptávkou a konzultací. Probereme vzhled, dřevinu, používání místnosti i návaznost na ostatní dřevěné prvky. Podle toho připravíme řešení a domluvíme další postup.",
        "O hotovou podlahu je potřeba pečovat podle zvolené povrchové úpravy. Obecně jí prospívá odstranění písku a nečistot, které mohou povrch odírat, a rychlé setření rozlité vody. Na úklid používejte jen přiměřeně vlhký hadr a prostředky vhodné pro daný povrch.",
      ],
    },
  ] satisfies SeoSection[],
  faqs: [
    {
      question: "Jakou dřevinu na podlahu vybrat?",
      answer:
        "Záleží na vzhledu a zatížení místnosti. Dub je tvrdší a má výraznou kresbu, měkčí dřevo působí jinak a snáz se na něm objeví otlaky.",
    },
    {
      question: "Lze podlahu sladit se stropem nebo obkladem?",
      answer: "Ano, dřevěná podlaha může navázat na strop, obklad i nábytek. Pomohou nám fotky interiéru.",
    },
    {
      question: "Hodí se dřevěná podlaha do chaty?",
      answer: "Může se hodit. Napište nám, zda chatu vytápíte celoročně, nebo jen občas, a podle toho probereme materiál.",
    },
    {
      question: "Co poslat do poptávky?",
      answer: "Přibližnou plochu, obec, fotky místnosti, popis podkladu a představu o vzhledu.",
    },
    {
      question: "Kolik podlaha stojí?",
      answer: "Cena na zakázku. Závisí na ploše, materiálu, provedení a podmínkách v místnosti.",
    },
  ] satisfies SeoFaq[],
  links: [
    {
      sentence: "Inspiraci najdete v článku o dřevěných stropech a podlahách v interiéru.",
      anchor: "dřevěných stropech a podlahách v interiéru",
      url: "/blog/drevene-stropy-a-podlahy-v-interieru/",
    },
    {
      sentence: "Přečtěte si také, jak se uplatní dubové dřevo v interiéru.",
      anchor: "dubové dřevo v interiéru",
      url: "/blog/dubove-drevo-v-interieru/",
    },
    {
      sentence: "Interiér mohou doplnit dřevěné akustické panely.",
      anchor: "dřevěné akustické panely",
      url: "/akusticke-panely/",
    },
    {
      sentence: "Dřeviny a další suroviny představuje přehled materiálů.",
      anchor: "přehled materiálů",
      url: "/materialy/",
    },
  ] satisfies SeoLink[],
  imageAlts: ["Dřevěná podlaha v obytné místnosti", "Detail kresby dřevěné podlahy"],
  cta: {
    price: "Cena na zakázku",
    text: "Pošlete nám přibližnou plochu, fotky místnosti a svou představu. Připravíme nezávaznou nabídku.",
    button: "Poptat dřevěnou podlahu",
    url: "/?typ=Dřevěné podlahy#poptavka",
  },
};

export const strechySeo = {
  title: "Střechy a sendvičové panely PUR/PIR Brno | DRAXOR",
  description:
    "Opravy střech, výměna krytiny, oplechování a sendvičové panely PUR/PIR v Brně a Jihomoravském kraji. Cena na zakázku.",
  h1: "Střechy, opravy a sendvičové panely PUR/PIR",
  sections: [
    {
      h2: "Střecha, která odpovídá vaší stavbě",
      paragraphs: [
        "Střecha chrání všechno pod sebou a zároveň hodně určuje, jak stavba vypadá. V Brně a Jihomoravském kraji se staráme o střechy domů, chat i garáží. Pomůžeme s opravou, s výměnou krytiny i s dalšími úpravami, které stávající střecha potřebuje.",
        "Žádné dvě stavby nejsou úplně stejné. Jinak přemýšlíme o střeše rodinného domu, jinak o chatě na zahradě a jinak o garáži. Proto se nejdřív zajímáme o stav konstrukce, o to, k čemu prostor pod střechou slouží, a jak má výsledek vypadat. Teprve potom dává smysl vybírat materiál a rozsah prací.",
      ],
    },
    {
      h2: "Opravy střech a výměna krytiny",
      paragraphs: [
        "Někdy je závada jen na určitém místě, jindy už dosluhuje celá krytina. Když se na nás obrátíte, popište nám, co vás trápí. Může to být zatékání, poškozená část krytiny, uvolněné plechy nebo vzhled, který už k domu nesedí. Hodně napoví fotografie zvenku a případně i zevnitř, pokud se do podkroví nebo pod střechu dá bezpečně dostat.",
        "Na střechu sami raději nelezte. Pro první představu stačí snímky ze zahrady nebo z okna. Podle stavu konstrukce potom probereme, jestli bude rozumnější oprava, nebo výměna krytiny. Stejně důležité je, aby nová část ladila se zbytkem stavby a s jejím okolím.",
      ],
    },
    {
      h2: "Sendvičové panely PUR a PIR",
      paragraphs: [
        "Pracujeme také se sendvičovými panely PUR nebo PIR s plechem po obou stranách. Panely mají šířku přibližně 100 cm. Hodí se na střechy i na fasády, vždy podle typu stavby a provedení, které od ní čekáte.",
        "Jestli panely dávají smysl právě u vás, záleží na konstrukci, na které mají ležet, na tvaru střechy a na způsobu užívání. U garáže můžete mít jiné požadavky než u chaty, kde chcete trávit volný čas, nebo u domu určeného k bydlení. Také vzhled plechu stojí za úvahu předem, protože panel bude na stavbě vidět. Napište nám, co stavbu čeká, a vhodné řešení spolu projdeme.",
      ],
    },
    {
      h2: "Oplechování střech, říms a parapetů",
      paragraphs: [
        "Krytina sama nestačí. O tom, jak bude střecha sloužit a vypadat, rozhodují i detaily. Provádíme oplechování střech, říms, parapetů a dalších míst, kde se potkávají různé materiály nebo kde je potřeba chránit hranu před vodou.",
        "Pokud chystáte výměnu krytiny, je dobré řešit oplechování zároveň. Barvu i tvar prvků tak můžete sladit s novou střechou a fasádou. Potřebujete-li upravit jen parapety nebo římsu, pošlete nám fotku daného místa a krátký popis.",
      ],
    },
    {
      h2: "Falcovaná střecha u dřevostaveb",
      paragraphs: [
        "U některých dřevostaveb kombinujeme modřínovou fasádu s falcovanou plechovou střechou. Teplá kresba dřeva a klidné linie plechu se dobře doplňují a stavba působí čistě. Není to ale jediná možnost. Skladbu stěn a střechy i typ krytiny volíme podle projektu a toho, jak budete stavbu používat.",
        "Když teprve plánujete novou stavbu, řekněte nám svou představu o střeše hned na začátku. Tvar střechy, krytina a fasáda spolu úzce souvisejí a je příjemnější je ladit společně než dodatečně.",
      ],
    },
    {
      h2: "Jak probíhá zakázka",
      paragraphs: [
        "Začínáme konzultací. Probereme, o jakou stavbu jde, v jakém je stavu a co od úpravy očekáváte. Následuje návrh řešení a materiálu. Potom připravíme potřebné prvky ve výrobě a pustíme se do montáže.",
        "Do poptávky uveďte obec, typ stavby, přibližné rozměry střechy a současnou krytinu, pokud ji znáte. Přidejte fotografie a napište, zda jde o opravu, výměnu, oplechování nebo panely. Když si něčím nejste jistí, nevadí. Stačí popsat situaci vlastními slovy a společně upřesníme, co bude potřeba. Cenu stanovujeme na zakázku, protože se odvíjí od konkrétní stavby a zvoleného řešení.",
      ],
    },
  ] satisfies SeoSection[],
  faqs: [
    {
      question: "Opravujete i střechy chat a garáží?",
      answer:
        "Ano. Upravujeme střechy domů, chat i garáží v Brně a Jihomoravském kraji. Řešení přizpůsobíme stavu konstrukce a vzhledu stavby.",
    },
    {
      question: "Dají se sendvičové panely použít i na fasádu?",
      answer: "Ano, panely PUR a PIR se hodí na střechy i fasády. Záleží na typu stavby a požadovaném provedení.",
    },
    {
      question: "Jakou šířku mají sendvičové panely?",
      answer: "Panely mají šířku přibližně 100 cm a plech po obou stranách.",
    },
    {
      question: "Co mám poslat k poptávce?",
      answer: "Pomůže nám obec, typ stavby, přibližné rozměry, fotografie a popis toho, co chcete opravit nebo změnit.",
    },
    {
      question: "Kolik bude úprava střechy stát?",
      answer: "Cena na zakázku. Vychází z rozsahu prací, stavu konstrukce a zvoleného materiálu.",
    },
  ] satisfies SeoFaq[],
  links: [
    {
      sentence: "Plánujete novou stavbu? Podívejte se, jak přistupujeme k tématu dřevostavby a domy na míru.",
      anchor: "dřevostavby a domy na míru",
      url: "/drevostavby/",
    },
    {
      sentence: "Pro rekreaci si můžete prohlédnout naše dřevěné chaty s obkladem.",
      anchor: "dřevěné chaty s obkladem",
      url: "/chaty/",
    },
    {
      sentence: "Při výběru materiálu vám pomůže článek o tom, jaké jsou střešní krytiny pro chaty a altány.",
      anchor: "střešní krytiny pro chaty a altány",
      url: "/blog/stresni-krytiny-pro-chaty-a-altany/",
    },
  ] satisfies SeoLink[],
  imageAlts: [
    "Plechová střecha na dřevěné stavbě",
    "Sendvičový střešní panel s oboustranným plechem",
    "Detail oplechování na okraji střechy",
  ],
  cta: {
    price: "Cena na zakázku",
    text: "Pošlete nám fotky a popis střechy, ozveme se a probereme vhodné řešení.",
    button: "Poptat střechu",
    url: "/?typ=Střechy#poptavka",
  },
};

export const zemniVrutySeo = {
  title: "Zemní vruty pro terasu a chatu v Brně",
  h1: "Zemní vruty pro terasu a chatu v Brně",
  description:
    "Kdy se hodí zemní vruty pro terasu nebo menší chatu v Brně a okolí a jaké informace o pozemku a stavbě připravit k poptávce.",
  imageAlt: "Zemní vruty připravené pod dřevěnou konstrukci",
};

export const homepageAframeLink = {
  sentence: "Objevte, co nabízí A-frame chata Alpin s proskleným štítem a obytným podkrovím.",
  anchor: "A-frame chata Alpin",
  url: "/a-frame-chata/",
} satisfies SeoLink;

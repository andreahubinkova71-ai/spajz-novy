export const recipes = [
  {
    id: 1001,
    name: "Tvarohové lívance s borůvkami",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "mléko", amount: 30, unit: "ml" },
      { name: "borůvky", amount: 50, unit: "g" }
    ],
    steps: ["Smíchej tvaroh, vejce, mouku a mléko.", "Na pánvi tvoř malé lívance.", "Opeč z obou stran a podávej s borůvkami."]
  },
  {
    id: 1002,
    name: "Slané palačinky se šunkou a sýrem",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 50, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto.", "Usmaž tenké palačinky.", "Naplň šunkou a sýrem a přelož.", "Krátce prohřej na pánvi."]
  },
  {
    id: 1003,
    name: "Vaječná tortilla se špenátem",
    category: "Snídaně",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "baby špenát", amount: 30, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Vejce rozšlehej a nalij na pánev.", "Přidej špenát a sýr.", "Polož na směs tortillu.", "Po ztuhnutí obrať a krátce opeč."]
  },
  {
    id: 1004,
    name: "Jablečný toast s tvarohem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "jablko", amount: 70, unit: "g" },
      { name: "měkký tvaroh", amount: 60, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Tvaroh promíchej se skořicí.", "Namaž na toastový chléb.", "Přidej nastrouhané jablko.", "Opeč v toastovači."]
  },
  {
    id: 1005,
    name: "Bramborová omeleta se sýrem",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 120, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej na plátky.", "Rozšlehej vejce.", "Na pánvi prohřej brambory, zalij vejci.", "Přidej sýr a nech omeletu ztuhnout."]
  },
  {
    id: 1006,
    name: "Jogurtová miska s hruškou",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "hruška", amount: 100, unit: "g" },
      { name: "kukuřičné lupínky", amount: 25, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Hrušku nakrájej na malé kousky.", "Dej ji do misky s jogurtem.", "Přidej lupínky a med."]
  },
  {
    id: 1007,
    name: "Celozrnný toast s avokádem a cottage",
    category: "Snídaně",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "celozrnný toast", amount: 2, unit: "plátky" },
      { name: "avokádo", amount: 50, unit: "g" },
      { name: "cottage", amount: 60, unit: "g" }
    ],
    steps: ["Toast opeč.", "Avokádo rozmačkej vidličkou.", "Namaž na toast a přidej cottage."]
  },
  {
    id: 1008,
    name: "Krupicová kaše s kakaem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Mléko zahřej v kastrůlku.", "Za stálého míchání vsyp krupičku.", "Vař do zhoustnutí.", "Přidej máslo a posyp kakaem."]
  },
  {
    id: 1009,
    name: "Rýžová kaše s banánem",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 50, unit: "g" },
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "banán", amount: 80, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Rýži uvař v mléce doměkka.", "Podle potřeby přidej trochu vody.", "Banán nakrájej a vmíchej do kaše.", "Posyp skořicí."]
  },
  {
    id: 1010,
    name: "Zapečený toast se špenátem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "baby špenát", amount: 30, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Chléb lehce potřete máslem.", "Přidej špenát a sýr.", "Přiklop druhým plátkem.", "Opeč v toastovači."]
  },
  {
    id: 1011,
    name: "Tvarohový krém s broskví",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "broskev", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s jogurtem.", "Broskev nakrájej na kostičky.", "Vmíchej do krému."]
  },
  {
    id: 1012,
    name: "Banánové jednohubky s arašídovým máslem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 100, unit: "g" },
      { name: "arašídové máslo", amount: 15, unit: "g" },
      { name: "piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Banán nakrájej na kolečka.", "Každé kolečko lehce potřete arašídovým máslem.", "Podávej s piškoty."]
  },
  {
    id: 1013,
    name: "Okurkové chlebíčky s cottage",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 50, unit: "g" },
      { name: "cottage", amount: 70, unit: "g" },
      { name: "okurka", amount: 60, unit: "g" }
    ],
    steps: ["Chléb nakrájej na menší kousky.", "Potři cottage.", "Navrch dej plátky okurky."]
  },
  {
    id: 1014,
    name: "Jahodový tvarohový pohár",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "jahody", amount: 70, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Jahody nakrájej.", "Do skleničky vrstvi tvaroh, jahody a piškoty.", "Nech krátce odležet."]
  },
  {
    id: 1015,
    name: "Sýrové tyčinky s paprikou",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "eidam", amount: 40, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr nakrájej na tyčinky.", "Paprikou odstraň semínka a nakrájej ji.", "Podávej s rohlíkem."]
  },
  {
    id: 1016,
    name: "Jablečné pyré s jogurtem",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 120, unit: "g" },
      { name: "bílý jogurt", amount: 80, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Jablko oloupej a nakrájej.", "Podlij trochou vody a podus doměkka.", "Rozmačkej nebo rozmixuj.", "Po vychladnutí přidej jogurt a skořici."]
  },
  {
    id: 1017,
    name: "Tortillové rolky se sýrem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "lučina", amount: 30, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "šunka", amount: 30, unit: "g" }
    ],
    steps: ["Tortillu potřete lučinou.", "Přidej šunku a sýr.", "Pevně zaroluj a nakrájej na kolečka."]
  },
  {
    id: 1018,
    name: "Tvaroh s kakaem a banánem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "banán", amount: 70, unit: "g" },
      { name: "kakao", amount: 4, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej dohladka.", "Banán rozmačkej a vmíchej.", "Přidej kakao."]
  },
  {
    id: 1019,
    name: "Mrkvové hranolky s jogurtovým dipem",
    category: "Dopolední svačina",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "bílý jogurt", amount: 60, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Mrkev nakrájej na hranolky.", "Lehce promíchej s olejem.", "Upeč v horkovzdušné fritéze doměkka.", "Jogurt smíchej s pažitkou a podávej jako dip."]
  },
  {
    id: 1020,
    name: "Hruška s ricottovým krémem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 100, unit: "g" },
      { name: "ricotta", amount: 70, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Hrušku nakrájej na kousky.", "Ricottu promíchej s medem.", "Podávej společně."]
  },
  {
    id: 1021,
    name: "Kuřecí rizoto s hráškem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "eidam", amount: 15, unit: "g" }
    ],
    steps: ["Rýži uvař doměkka.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej mrkev a hrášek a podus.", "Promíchej s rýží a posyp sýrem."]
  },
  {
    id: 1022,
    name: "Těstoviny s krůtím masem a rajčaty",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "krůtí prsa", amount: 100, unit: "g" },
      { name: "rajčatová passata", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Cibuli nakrájej a orestuj.", "Přidej krůtí maso a důkladně opeč.", "Přilij passatu a krátce povař.", "Podávej s těstovinami."]
  },
  {
    id: 1023,
    name: "Bramborové placičky s cottage",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "cottage", amount: 60, unit: "g" }
    ],
    steps: ["Brambory nastrouhej a vymačkej přebytečnou vodu.", "Přidej vejce a mouku.", "Tvoř placičky a opeč je na pánvi.", "Podávej s cottage."]
  },
  {
    id: 1024,
    name: "Krůtí kuličky v rajčatové omáčce",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "mleté krůtí maso", amount: 120, unit: "g" },
      { name: "strouhanka", amount: 15, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "rajčatová passata", amount: 120, unit: "g" },
      { name: "rýže", amount: 60, unit: "g" }
    ],
    steps: ["Maso smíchej se strouhankou a vejcem.", "Vytvaruj malé kuličky.", "Opeč je na pánvi a přidej passatu.", "Podus do úplného propečení.", "Podávej s uvařenou rýží."]
  },
  {
    id: 1025,
    name: "Zeleninové těstoviny s mozzarellou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "cuketa", amount: 70, unit: "g" },
      { name: "červená paprika", amount: 50, unit: "g" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Cuketu a papriku nakrájej a opeč na pánvi.", "Promíchej s těstovinami.", "Přidej mozzarellu."]
  },
  {
    id: 1026,
    name: "Kuřecí nudličky s bramborovou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "brambory", amount: 220, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 8, unit: "g" }
    ],
    steps: ["Brambory uvař doměkka.", "Rozšťouchej je s mlékem a máslem.", "Kuřecí maso nakrájej na nudličky a důkladně opeč.", "Podávej společně."]
  },
  {
    id: 1027,
    name: "Čočkový dhal s rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 75, unit: "g" },
      { name: "rýže", amount: 60, unit: "g" },
      { name: "rajčatová passata", amount: 80, unit: "g" },
      { name: "kokosové mléko", amount: 60, unit: "ml" },
      { name: "cibule", amount: 30, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cibuli orestuj.", "Přidej čočku, passatu a kokosové mléko.", "Podlij vodou a vař doměkka.", "Podávej s rýží."]
  },
  {
    id: 1028,
    name: "Krémové těstoviny s kuřetem a špenátem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "baby špenát", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej špenát a smetanu.", "Krátce povař a vmíchej sýr.", "Promíchej s těstovinami."]
  },
  {
    id: 1029,
    name: "Zapečené brambory s brokolicí na pánvi",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Brokolici krátce povař.", "Vše dej do pánve, přidej smetanu a sýr.", "Pod pokličkou prohřej, až se sýr rozpustí."]
  },
  {
    id: 1030,
    name: "Mleté maso s kuskusem a cuketou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 110, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "cuketa", amount: 70, unit: "g" },
      { name: "rajčatová passata", amount: 60, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou.", "Maso opeč na pánvi.", "Přidej cuketu a passatu.", "Podus do změknutí a podávej s kuskusem."]
  },
  {
    id: 1031,
    name: "Rýžové nudle s kuřecím masem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýžové nudle", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" },
      { name: "sojová omáčka", amount: 10, unit: "ml" }
    ],
    steps: ["Nudle připrav podle návodu.", "Kuřecí maso nakrájej a opeč.", "Přidej zeleninu a krátce restuj.", "Vmíchej nudle a sojovou omáčku."]
  },
  {
    id: 1032,
    name: "Fazolový guláš s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červené fazole", amount: 100, unit: "g" },
      { name: "brambory", amount: 120, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "rajčatová passata", amount: 80, unit: "g" },
      { name: "sladká paprika", amount: 2, unit: "g" }
    ],
    steps: ["Cibuli orestuj.", "Přidej papriku, brambory a passatu.", "Podlij vodou a vař do změknutí brambor.", "Vmíchej scezené fazole a prohřej."]
  },
  {
    id: 1033,
    name: "Kuřecí karbanátek s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 120, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 15, unit: "g" },
      { name: "brambory", amount: 200, unit: "g" }
    ],
    steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj karbanátek.", "Opeč na pánvi nebo v horkovzdušné fritéze do úplného propečení.", "Podávej s vařenými bramborami."]
  },
  {
    id: 1034,
    name: "Rajčatové rizoto s mozzarellou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "rajčatová passata", amount: 100, unit: "g" },
      { name: "mozzarella", amount: 50, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli orestuj.", "Přidej rýži a krátce promíchej.", "Postupně přilévej vodu a vař doměkka.", "Vmíchej passatu a mozzarellu."]
  },
  {
    id: 1035,
    name: "Krůtí maso s hráškovou kaší",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 120, unit: "g" },
      { name: "mražený hrášek", amount: 150, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "máslo", amount: 8, unit: "g" }
    ],
    steps: ["Brambory a hrášek uvař doměkka.", "Rozmixuj je s máslem na kaši.", "Krůtí maso opeč na pánvi.", "Podávej s kaší."]
  },
  {
    id: 1036,
    name: "Těstovinový salát s kuřetem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 90, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "okurka", amount: 40, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Kuřecí maso důkladně opeč a nakrájej.", "Přidej kukuřici a okurku.", "Promíchej s jogurtem."]
  },
  {
    id: 1037,
    name: "Bramborové noky s rajčatovou omáčkou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "rajčatová passata", amount: 100, unit: "g" },
      { name: "mozzarella", amount: 40, unit: "g" },
      { name: "bazalka", amount: 3, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Passatu prohřej s bazalkou.", "Vmíchej noky.", "Přidej mozzarellu a nech rozpustit."]
  },
  {
    id: 1038,
    name: "Cizrnové kari s rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "cizrna", amount: 120, unit: "g" },
      { name: "rýže", amount: 60, unit: "g" },
      { name: "kokosové mléko", amount: 80, unit: "ml" },
      { name: "rajčatová passata", amount: 60, unit: "g" },
      { name: "kari koření", amount: 2, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cizrnu propláchni.", "V kastrůlku zahřej kokosové mléko s passatou a kari.", "Přidej cizrnu a krátce povař.", "Podávej s rýží."]
  },
  {
    id: 1039,
    name: "Kuřecí maso na paprice s těstovinami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 60, unit: "ml" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "sladká paprika", amount: 2, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Cibuli orestuj a přidej kuřecí maso.", "Maso důkladně opeč, přidej papriku a smetanu.", "Krátce povař a podávej s těstovinami."]
  },
  {
    id: 1040,
    name: "Zeleninové lečo s vejcem a chlebem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rajče", amount: 120, unit: "g" },
      { name: "paprika", amount: 80, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Cibuli orestuj.", "Přidej papriku a rajčata.", "Podus do změknutí.", "Přidej vejce a míchej do ztuhnutí.", "Podávej s chlebem."]
  },
  {
    id: 1041,
    name: "Tvarohová pomazánka s ředkvičkami",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "ředkvičky", amount: 40, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Ředkvičky nastrouhej nebo nasekej.", "Smíchej s tvarohem a pažitkou.", "Namaž na chléb."]
  },
  {
    id: 1042,
    name: "Šunkové rolky s lučinou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "šunka", amount: 70, unit: "g" },
      { name: "lučina", amount: 40, unit: "g" },
      { name: "okurka", amount: 60, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Plátky šunky potřete lučinou.", "Přidej tenké proužky okurky.", "Zaroluj a podávej s rohlíkem."]
  },
  {
    id: 1043,
    name: "Cizrnová pomazánka s paprikou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "cizrna", amount: 90, unit: "g" },
      { name: "bílý jogurt", amount: 25, unit: "g" },
      { name: "červená paprika", amount: 30, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Cizrnu propláchni a rozmixuj.", "Vmíchej jogurt.", "Přidej najemno nakrájenou papriku.", "Namaž na chléb."]
  },
  {
    id: 1044,
    name: "Vajíčkový salát s kukuřicí",
    category: "Studená večeře",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "chléb", amount: 70, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Přidej kukuřici a jogurt.", "Promíchej a podávej s chlebem."]
  },
  {
    id: 1045,
    name: "Mozzarella s rajčaty a pečivem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "mozzarella", amount: 80, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "bageta", amount: 60, unit: "g" },
      { name: "bazalka", amount: 3, unit: "g" }
    ],
    steps: ["Mozzarellu a rajče nakrájej.", "Rozlož na talíř a přidej bazalku.", "Podávej s bagetou."]
  },
  {
    id: 1046,
    name: "Tuňáková pomazánka s kukuřicí",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "tuňák ve vlastní šťávě", amount: 70, unit: "g" },
      { name: "kukuřice", amount: 30, unit: "g" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Tuňáka slij.", "Smíchej s kukuřicí a pomazánkovým máslem.", "Namaž na chléb."]
  },
  {
    id: 1047,
    name: "Zeleninový wrap s cottage",
    category: "Studená večeře",
    time: 7,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "cottage", amount: 80, unit: "g" },
      { name: "mrkev", amount: 30, unit: "g" },
      { name: "okurka", amount: 40, unit: "g" }
    ],
    steps: ["Tortillu potřete cottage.", "Mrkev nastrouhej a okurku nakrájej.", "Rozlož zeleninu na tortillu.", "Zabal do wrapu."]
  },
  {
    id: 1048,
    name: "Hermelínová pomazánka s jogurtem",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "hermelín", amount: 60, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "jarní cibulka", amount: 10, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Hermelín nastrouhej nebo rozmačkej.", "Vmíchej jogurt a nakrájenou cibulku.", "Namaž na chléb."]
  },
  {
    id: 1049,
    name: "Salát z kuskusu a balkánského sýra",
    category: "Studená večeře",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 60, unit: "g" },
      { name: "balkánský sýr", amount: 40, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou a nech nabobtnat.", "Zeleninu nakrájej.", "Vmíchej zeleninu a rozdrobený sýr."]
  },
  {
    id: 1050,
    name: "Chléb s fazolovou pomazánkou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "bílé fazole", amount: 90, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "česnek", amount: 2, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Fazole slij a rozmixuj.", "Přidej olej a trochu česneku.", "Promíchej a namaž na chléb."]
  },
  {
    id: 1051,
    name: "Cuketové placičky s jogurtovým dipem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 150, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 50, unit: "g" }
    ],
    steps: ["Cuketu nastrouhej a vymačkej.", "Přidej vejce a mouku.", "Tvoř malé placičky a opeč je na pánvi.", "Podávej s jogurtem."]
  },
  {
    id: 1052,
    name: "Bramborová kaše s dušenou mrkví a vejcem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mrkev", amount: 100, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mléko", amount: 30, unit: "ml" },
      { name: "máslo", amount: 8, unit: "g" }
    ],
    steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Mrkev nakrájej a podus doměkka.", "Vejce uvař nebo připrav jako volské oko.", "Podávej společně."]
  },
  {
    id: 1053,
    name: "Těstoviny s brokolicovou omáčkou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Brokolici uvař doměkka.", "Rozmixuj ji se smetanou.", "Omáčku prohřej, přidej sýr a promíchej s těstovinami."]
  },
  {
    id: 1054,
    name: "Rýžové placičky se sýrem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "uvařená rýže", amount: 150, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" }
    ],
    steps: ["Rýži smíchej se sýrem a vejcem.", "Přidej strouhanku.", "Vytvaruj placičky.", "Opeč na pánvi z obou stran."]
  },
  {
    id: 1055,
    name: "Květákové placičky s bramborem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 150, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 25, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" }
    ],
    steps: ["Květák uvař doměkka a nasekej.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč.", "Podávej s vařenými bramborami."]
  },
  {
    id: 1056,
    name: "Kuskus s pečenou zeleninou a fetou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "cuketa", amount: 60, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "balkánský sýr", amount: 40, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou.", "Zeleninu nakrájej a opeč na pánvi.", "Promíchej s kuskusem.", "Přidej rozdrobený sýr."]
  },
  {
    id: 1057,
    name: "Zeleninová polévka s červenou čočkou",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 50, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "brambory", amount: 70, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" }
    ],
    steps: ["Cibuli nakrájej a krátce orestuj.", "Přidej mrkev, brambory a čočku.", "Zalij vodou a vař doměkka.", "Část polévky můžeš rozmixovat."]
  },
  {
    id: 1058,
    name: "Domácí quesadilla se sýrem a kukuřicí",
    category: "Teplá večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "eidam", amount: 50, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "červená paprika", amount: 30, unit: "g" }
    ],
    steps: ["Na polovinu tortilly dej sýr, kukuřici a papriku.", "Přehni napůl.", "Opeč na suché pánvi z obou stran, až se sýr rozpustí."]
  },
  {
    id: 1059,
    name: "Krémová polévka z hrášku a brambor",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mražený hrášek", amount: 100, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Brambory nakrájej a uvař.", "Přidej hrášek a vař několik minut.", "Přilij mléko a rozmixuj.", "Vmíchej máslo a prohřej."]
  },
  {
    id: 1060,
    name: "Zeleninové rizoto s vejcem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 70, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" }
    ],
    steps: ["Rýži uvař.", "Mrkev s hráškem podus na pánvi.", "Přidej vejce a míchej do ztuhnutí.", "Vmíchej rýži a prohřej."]
  },
  {
    id: 1061,
    name: "Banánové muffiny z pánve",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Banán rozmačkej.", "Smíchej s vejcem, moukou a jogurtem.", "Těsto rozděl do silikonových formiček vhodných do horkovzdušné fritézy.", "Upeč dozlatova."]
  },
  {
    id: 1062,
    name: "Jablečný tvarohový pohár se skořicí",
    category: "Odpolední svačina",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 90, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" },
      { name: "piškoty", amount: 15, unit: "g" }
    ],
    steps: ["Jablko nastrouhej.", "Tvaroh promíchej se skořicí.", "Do skleničky vrstvi tvaroh, jablko a piškoty."]
  },
  {
    id: 1063,
    name: "Domácí sýrové krekry",
    category: "Odpolední svačina",
    time: 18,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "máslo", amount: 15, unit: "g" },
      { name: "bílý jogurt", amount: 10, unit: "g" }
    ],
    steps: ["Mouku smíchej s nastrouhaným sýrem a máslem.", "Přidej jogurt a vypracuj těsto.", "Vyválej a nakrájej malé krekry.", "Upeč v horkovzdušné fritéze dozlatova."]
  },
  {
    id: 1064,
    name: "Jahodové smoothie s tvarohem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "jahody", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 60, unit: "g" },
      { name: "mléko", amount: 120, unit: "ml" },
      { name: "banán", amount: 40, unit: "g" }
    ],
    steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj do hladkého nápoje.", "Podávej ihned."]
  },
  {
    id: 1065,
    name: "Rohlík s banánovým krémem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 1, unit: "ks" },
      { name: "banán", amount: 50, unit: "g" },
      { name: "měkký tvaroh", amount: 40, unit: "g" }
    ],
    steps: ["Banán rozmačkej.", "Smíchej s tvarohem.", "Namaž na rozkrojený rohlík."]
  },
  {
    id: 1066,
    name: "Hruškový jogurt s piškoty",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 90, unit: "g" },
      { name: "bílý jogurt", amount: 120, unit: "g" },
      { name: "piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Hrušku nakrájej.", "Smíchej s jogurtem.", "Přidej rozdrcené piškoty."]
  },
  {
    id: 1067,
    name: "Domácí tvarohová zmrzlina",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "mražené jahody", amount: 80, unit: "g" },
      { name: "banán", amount: 40, unit: "g" }
    ],
    steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj do husté krémové konzistence.", "Podávej ihned nebo krátce zamraz."]
  },
  {
    id: 1068,
    name: "Křupavá cizrna z horkovzdušné fritézy",
    category: "Odpolední svačina",
    time: 18,
    servings: 1,
    ingredients: [
      { name: "cizrna", amount: 100, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "sladká paprika", amount: 1, unit: "g" }
    ],
    steps: ["Cizrnu slij a dobře osuší.", "Promíchej s olejem a paprikou.", "V horkovzdušné fritéze opeč dokřupava."]
  },
  {
    id: 1069,
    name: "Tvarohové kuličky s kokosem",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "strouhaný kokos", amount: 20, unit: "g" },
      { name: "dětské piškoty", amount: 25, unit: "g" }
    ],
    steps: ["Piškoty rozdrť.", "Smíchej s tvarohem a kokosem.", "Vytvaruj malé kuličky a nech vychladit."]
  },
  {
    id: 1070,
    name: "Slané šneky z tortilly",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "lučina", amount: 25, unit: "g" },
      { name: "šunka", amount: 35, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Tortillu potřete lučinou.", "Přidej šunku a nastrouhaný sýr.", "Zaroluj a nakrájej na šneky.", "Krátce opeč v horkovzdušné fritéze."]
  },
  {
    id: 1071,
    name: "Kuřecí pánev s rýží a kukuřicí",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej papriku a kukuřici.", "Promíchej s rýží a prohřej."]
  },
  {
    id: 1072,
    name: "Těstoviny s mletým krůtím masem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "mleté krůtí maso", amount: 110, unit: "g" },
      { name: "rajčatová passata", amount: 100, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Cibuli orestuj a přidej mleté maso.", "Maso důkladně opeč.", "Přidej passatu a povař.", "Podávej s těstovinami."]
  },
  {
    id: 1073,
    name: "Brokolicové rizoto s kuřecím masem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 75, unit: "g" },
      { name: "kuřecí prsa", amount: 90, unit: "g" },
      { name: "brokolice", amount: 80, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Brokolici rozděl na malé růžičky a uvař.", "Kuřecí maso opeč.", "Vše promíchej a posyp sýrem."]
  },
  {
    id: 1074,
    name: "Bramborový guláš s fazolemi",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "bílé fazole", amount: 80, unit: "g" },
      { name: "cibule", amount: 35, unit: "g" },
      { name: "sladká paprika", amount: 2, unit: "g" },
      { name: "rajčatová passata", amount: 50, unit: "g" }
    ],
    steps: ["Cibuli orestuj.", "Přidej papriku, brambory a passatu.", "Zalij vodou a vař do změknutí.", "Vmíchej fazole a prohřej."]
  },
  {
    id: 1075,
    name: "Krůtí nudličky s bulgurem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 110, unit: "g" },
      { name: "bulgur", amount: 70, unit: "g" },
      { name: "cuketa", amount: 50, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" }
    ],
    steps: ["Bulgur uvař podle návodu.", "Krůtí maso nakrájej a opeč.", "Přidej zeleninu a podus.", "Podávej s bulgurem."]
  },
  {
    id: 1076,
    name: "Špenátové noky se sýrovou omáčkou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "baby špenát", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 30, unit: "g" }
    ],
    steps: ["Noky uvař.", "Špenát krátce podus.", "Přidej smetanu a sýr.", "Nech omáčku zhoustnout a promíchej s noky."]
  },
  {
    id: 1077,
    name: "Cizrnové karbanátky s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "cizrna", amount: 110, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" }
    ],
    steps: ["Cizrnu slij a rozmačkej.", "Přidej vejce a strouhanku.", "Vytvaruj karbanátky a opeč.", "Podávej s vařenými bramborami."]
  },
  {
    id: 1078,
    name: "Kuřecí maso s rajčatovým kuskusem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "rajčatová passata", amount: 60, unit: "g" },
      { name: "cuketa", amount: 50, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej cuketu a passatu.", "Krátce podus a podávej s kuskusem."]
  },
  {
    id: 1079,
    name: "Zeleninová pánev s vejcem a bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 160, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "červená paprika", amount: 40, unit: "g" },
      { name: "cuketa", amount: 50, unit: "g" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Zeleninu opeč na pánvi.", "Přidej brambory a vejce.", "Míchej, dokud vejce neztuhnou."]
  },
  {
    id: 1080,
    name: "Krémové fazole s rajčaty a pečivem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bílé fazole", amount: 120, unit: "g" },
      { name: "rajčatová passata", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" },
      { name: "bageta", amount: 60, unit: "g" }
    ],
    steps: ["Passatu zahřej v kastrůlku.", "Přidej scezené fazole a smetanu.", "Krátce povař.", "Podávej s bagetou."]
  },
  {
    id: 1081,
    name: "Kuřecí nudličky s hráškovou rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Hrášek krátce povař a vmíchej do rýže s máslem.", "Kuřecí maso nakrájej a důkladně opeč.", "Podávej společně."]
  },
  {
    id: 1082,
    name: "Těstoviny s cuketou a ricottou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "cuketa", amount: 100, unit: "g" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "česnek", amount: 2, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Cuketu nakrájej a opeč s trochou česneku.", "Vmíchej ricottu a trochu vody z těstovin.", "Promíchej s těstovinami."]
  },
  {
    id: 1083,
    name: "Rýžové karbanátky s mrkví",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "uvařená rýže", amount: 150, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" }
    ],
    steps: ["Mrkev nastrouhej.", "Smíchej s rýží, vejcem a strouhankou.", "Vytvaruj placičky.", "Opeč na pánvi dozlatova."]
  },
  {
    id: 1084,
    name: "Kuřecí maso s bramborovými noky",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Noky uvař.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej smetanu a sýr.", "Krátce povař a promíchej s noky."]
  },
  {
    id: 1085,
    name: "Rajčatová polévka s rýží a sýrem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rajčatová passata", amount: 150, unit: "g" },
      { name: "rýže", amount: 35, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" },
      { name: "mrkev", amount: 30, unit: "g" }
    ],
    steps: ["Rýži uvař v osolené vodě.", "Passatu zahřej s nastrouhanou mrkví a trochou vody.", "Krátce povař.", "Přidej rýži a nastrouhaný sýr."]
  },
  {
    id: 1086,
    name: "Krůtí maso s čočkou a zeleninou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 100, unit: "g" },
      { name: "červená čočka", amount: 60, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "rajčatová passata", amount: 50, unit: "g" }
    ],
    steps: ["Čočku uvař doměkka.", "Krůtí maso nakrájej a opeč.", "Přidej mrkev a passatu.", "Podus a promíchej s čočkou."]
  },
  {
    id: 1087,
    name: "Bulgur s rajčaty a mozzarellou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bulgur", amount: 70, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "bazalka", amount: 3, unit: "g" }
    ],
    steps: ["Bulgur uvař.", "Rajčata nakrájej a krátce prohřej.", "Promíchej s bulgurem.", "Přidej mozzarellu a bazalku."]
  },
  {
    id: 1088,
    name: "Kuřecí pánev s fazolemi a paprikou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "červené fazole", amount: 80, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "rajčatová passata", amount: 60, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a opeč.", "Přidej papriku a krátce restuj.", "Vmíchej fazole a passatu.", "Podus do změknutí papriky."]
  },
  {
    id: 1089,
    name: "Bramborové noky s hráškem a sýrem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "hrášek", amount: 60, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" }
    ],
    steps: ["Noky uvař.", "Hrášek krátce povař.", "Přidej smetanu a nastrouhaný sýr.", "Vmíchej noky a prohřej."]
  },
  {
    id: 1090,
    name: "Zeleninové kari s kuskusem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "cuketa", amount: 60, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "kokosové mléko", amount: 60, unit: "ml" },
      { name: "kari koření", amount: 2, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou.", "Zeleninu nakrájej a podus.", "Přidej kokosové mléko a kari.", "Krátce povař a podávej s kuskusem."]
  },
  {
    id: 1091,
    name: "Zapečená tortilla s kuřetem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "kuřecí prsa", amount: 70, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "kukuřice", amount: 30, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a důkladně opeč.", "Tortillu naplň masem, kukuřicí a sýrem.", "Přehni a opeč v toastovači nebo na pánvi."]
  },
  {
    id: 1092,
    name: "Sýrová polenta s hráškem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kukuřičná polenta", amount: 60, unit: "g" },
      { name: "mléko", amount: 180, unit: "ml" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" }
    ],
    steps: ["Polentu uvař v mléce podle návodu.", "Hrášek krátce povař.", "Vmíchej sýr a hrášek do polenty."]
  },
  {
    id: 1093,
    name: "Vaječné nudle se zeleninou",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vaječné nudle", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" }
    ],
    steps: ["Nudle uvař.", "Mrkev s hráškem opeč na pánvi.", "Přidej vejce a míchej do ztuhnutí.", "Vmíchej nudle a prohřej."]
  },
  {
    id: 1094,
    name: "Bramborové měsíčky s bylinkovým dipem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "bílý jogurt", amount: 70, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory nakrájej na měsíčky.", "Promíchej s olejem a upeč v horkovzdušné fritéze.", "Jogurt smíchej s pažitkou.", "Podávej s dipem."]
  },
  {
    id: 1095,
    name: "Těstoviny s hráškovým pestem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "hrášek", amount: 80, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Hrášek uvař a rozmixuj s olejem a trochou vody z těstovin.", "Vmíchej sýr.", "Promíchej s těstovinami."]
  },
  {
    id: 1096,
    name: "Zeleninové placičky s mozzarellou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 80, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" },
      { name: "mozzarella", amount: 35, unit: "g" }
    ],
    steps: ["Zeleninu nastrouhej a vymačkej.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč.", "Podávej s mozzarellou."]
  },
  {
    id: 1097,
    name: "Krémová rýže s mrkví a sýrem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 70, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "mléko", amount: 80, unit: "ml" },
      { name: "eidam", amount: 30, unit: "g" }
    ],
    steps: ["Rýži uvař doměkka.", "Mrkev najemno nastrouhej a krátce podus.", "Přidej mléko a sýr.", "Vmíchej rýži a prohřej."]
  },
  {
    id: 1098,
    name: "Fazolové quesadilly",
    category: "Teplá večeře",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "červené fazole", amount: 70, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" }
    ],
    steps: ["Fazole slij a lehce rozmačkej.", "Rozlož na polovinu tortilly.", "Přidej rajče a sýr.", "Přehni a opeč na pánvi."]
  },
  {
    id: 1099,
    name: "Brokolice s bramborem a sýrovou omáčkou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brokolice", amount: 120, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "mléko", amount: 70, unit: "ml" },
      { name: "eidam", amount: 35, unit: "g" }
    ],
    steps: ["Brambory a brokolici uvař doměkka.", "Mléko zahřej a rozpusť v něm sýr.", "Podávej zeleninu přelitou sýrovou omáčkou."]
  },
  {
    id: 1100,
    name: "Kuřecí kuskusové placičky",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 80, unit: "g" },
      { name: "kuskus", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 15, unit: "g" }
    ],
    steps: ["Kuskus zalij horkou vodou a nech nabobtnat.", "Kuřecí maso velmi jemně nasekej a důkladně tepelně uprav.", "Smíchej s kuskusem, vejcem a strouhankou.", "Vytvaruj malé placičky a opeč je až do úplného propečení."]
  }
  ,
{
  id: 1101,
  name: "Jogurtové lívance s jablkem",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 45, unit: "g" },
    { name: "jablko", amount: 60, unit: "g" }
  ],
  steps: ["Jogurt smíchej s vejcem a moukou.", "Jablko nastrouhej a vmíchej do těsta.", "Na pánvi opeč malé lívance z obou stran."]
},
{
  id: 1102,
  name: "Snídaňová tortilla s míchanými vejci",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "eidam", amount: 25, unit: "g" },
    { name: "rajče", amount: 40, unit: "g" }
  ],
  steps: ["Vejce rozmíchej na pánvi.", "Přidej nakrájené rajče a sýr.", "Směs zabal do tortilly."]
},
{
  id: 1103,
  name: "Tvarohová pomazánka s medem a skořicí",
  category: "Snídaně",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "med", amount: 8, unit: "g" },
    { name: "skořice", amount: 1, unit: "g" },
    { name: "rohlík", amount: 1, unit: "ks" }
  ],
  steps: ["Tvaroh rozmíchej s medem a skořicí.", "Namaž na rozkrojený rohlík."]
},
{
  id: 1104,
  name: "Sýrové tousty s kukuřicí",
  category: "Snídaně",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "kukuřice", amount: 30, unit: "g" },
    { name: "šunka", amount: 30, unit: "g" }
  ],
  steps: ["Na chléb dej šunku, kukuřici a sýr.", "Přiklop druhým plátkem.", "Opeč v toastovači."]
},
{
  id: 1105,
  name: "Banánová krupicová kaše",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 250, unit: "ml" },
    { name: "dětská krupička", amount: 35, unit: "g" },
    { name: "banán", amount: 70, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mléko zahřej.", "Za stálého míchání přisyp krupičku.", "Uvař hustou kaši.", "Přidej máslo a nakrájený banán."]
},
{
  id: 1106,
  name: "Cottage toast s paprikou",
  category: "Snídaně",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "červená paprika", amount: 40, unit: "g" }
  ],
  steps: ["Toast opeč.", "Potři cottage sýrem.", "Přidej nakrájenou papriku."]
},
{
  id: 1107,
  name: "Jablečné palačinky s jogurtem",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "hladká mouka", amount: 45, unit: "g" },
    { name: "mléko", amount: 90, unit: "ml" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "jablko", amount: 60, unit: "g" },
    { name: "bílý jogurt", amount: 40, unit: "g" }
  ],
  steps: ["Z mouky, mléka a vejce připrav těsto.", "Usmaž tenké palačinky.", "Naplň nastrouhaným jablkem a jogurtem."]
},
{
  id: 1108,
  name: "Bramborové rösti s cottage",
  category: "Snídaně",
  time: 18,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 160, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "cottage", amount: 50, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Brambory nastrouhej a vymačkej.", "Smíchej s vejcem.", "Vytvaruj placičky a opeč na pánvi.", "Podávej s cottage."]
},
{
  id: 1109,
  name: "Rýžová kaše s jablkem",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 50, unit: "g" },
    { name: "mléko", amount: 200, unit: "ml" },
    { name: "jablko", amount: 70, unit: "g" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Rýži vař v mléce doměkka.", "Jablko nastrouhej.", "Vmíchej do kaše a dochuť skořicí."]
},
{
  id: 1110,
  name: "Slané vafle se sýrem",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "hladká mouka", amount: 45, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mléko", amount: 60, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Smíchej mouku, vejce a mléko.", "Vmíchej nastrouhaný sýr.", "Upeč ve vaflovači dozlatova."]
},
{
  id: 1111,
  name: "Tvaroh s malinami",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "maliny", amount: 60, unit: "g" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Tvaroh rozmíchej s medem.", "Přidej maliny a lehce promíchej."]
},
{
  id: 1112,
  name: "Jablečné plátky s arašídovým máslem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 120, unit: "g" },
    { name: "arašídové máslo", amount: 15, unit: "g" }
  ],
  steps: ["Jablko omyj a nakrájej na plátky.", "Podávej s tenkou vrstvou arašídového másla."]
},
{
  id: 1113,
  name: "Mini sendviče se šunkou",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "šunka", amount: 35, unit: "g" },
    { name: "lučina", amount: 25, unit: "g" },
    { name: "okurka", amount: 30, unit: "g" }
  ],
  steps: ["Chléb potřete lučinou.", "Přidej šunku a okurku.", "Přiklop a nakrájej na menší sendviče."]
},
{
  id: 1114,
  name: "Broskvový jogurtový pohár",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 120, unit: "g" },
    { name: "broskev", amount: 80, unit: "g" },
    { name: "piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Broskev nakrájej.", "Do misky dej jogurt.", "Přidej broskev a rozdrcené piškoty."]
},
{
  id: 1115,
  name: "Sýrová pomazánka s mrkví",
  category: "Dopolední svačina",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "eidam", amount: 35, unit: "g" },
    { name: "měkký tvaroh", amount: 50, unit: "g" },
    { name: "mrkev", amount: 30, unit: "g" },
    { name: "chléb", amount: 50, unit: "g" }
  ],
  steps: ["Sýr a mrkev nastrouhej.", "Smíchej s tvarohem.", "Namaž na chléb."]
},
{
  id: 1116,
  name: "Banánové smoothie s jahodami",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 70, unit: "g" },
    { name: "jahody", amount: 70, unit: "g" },
    { name: "mléko", amount: 150, unit: "ml" }
  ],
  steps: ["Ovoce očisti a nakrájej.", "Přidej mléko a rozmixuj."]
},
{
  id: 1117,
  name: "Rohlík s vajíčkovou pomazánkou",
  category: "Dopolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "rohlík", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 20, unit: "g" },
    { name: "pažitka", amount: 3, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a rozmačkej.", "Smíchej s jogurtem a pažitkou.", "Namaž na rohlík."]
},
{
  id: 1118,
  name: "Okurkové rolky se sýrem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "okurka", amount: 100, unit: "g" },
    { name: "lučina", amount: 35, unit: "g" },
    { name: "šunka", amount: 30, unit: "g" }
  ],
  steps: ["Okurku nakrájej na dlouhé tenké plátky.", "Potři lučinou a přidej šunku.", "Zaroluj."]
},
{
  id: 1119,
  name: "Tvarohový krém s kakaem a piškoty",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 90, unit: "g" },
    { name: "kakao", amount: 4, unit: "g" },
    { name: "piškoty", amount: 20, unit: "g" },
    { name: "mléko", amount: 15, unit: "ml" }
  ],
  steps: ["Tvaroh rozmíchej s mlékem a kakaem.", "Přidej rozdrcené piškoty."]
},
{
  id: 1120,
  name: "Hruškové smoothie s jogurtem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "hruška", amount: 100, unit: "g" },
    { name: "bílý jogurt", amount: 100, unit: "g" },
    { name: "mléko", amount: 50, unit: "ml" }
  ],
  steps: ["Hrušku omyj a nakrájej.", "Rozmixuj s jogurtem a mlékem."]
},
{
  id: 1121,
  name: "Kuřecí těstoviny s kukuřicí",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej kukuřici a smetanu.", "Krátce povař a promíchej s těstovinami."]
},
{
  id: 1122,
  name: "Krůtí rizoto s mrkví",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 75, unit: "g" },
    { name: "krůtí prsa", amount: 100, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Krůtí maso nakrájej a opeč.", "Přidej mrkev a hrášek.", "Promíchej s rýží a prohřej."]
},
{
  id: 1123,
  name: "Zeleninové bramboráky s cottage",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 20, unit: "g" },
    { name: "cottage", amount: 50, unit: "g" }
  ],
  steps: ["Brambory a mrkev nastrouhej.", "Přidej vejce a mouku.", "Opeč malé bramboráky na pánvi.", "Podávej s cottage."]
},
{
  id: 1124,
  name: "Rajčatové fazole s rýží",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "červené fazole", amount: 100, unit: "g" },
    { name: "rýže", amount: 60, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "cibule", amount: 25, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Cibuli orestuj.", "Přidej passatu a scezené fazole.", "Krátce povař a podávej s rýží."]
},
{
  id: 1125,
  name: "Kuřecí maso s brokolicí a kuskusem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "brokolice", amount: 80, unit: "g" },
    { name: "kuskus", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 30, unit: "ml" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Brokolici uvař doměkka.", "Kuřecí maso opeč.", "Přidej smetanu a brokolici a podávej s kuskusem."]
},
{
  id: 1126,
  name: "Těstoviny s čočkovou boloňskou omáčkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "červená čočka", amount: 55, unit: "g" },
    { name: "rajčatová passata", amount: 120, unit: "g" },
    { name: "mrkev", amount: 30, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Čočku uvař doměkka.", "Mrkev nastrouhej a podus s passatou.", "Vmíchej čočku a podávej s těstovinami."]
},
{
  id: 1127,
  name: "Kuřecí karbanátky s rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mleté kuřecí maso", amount: 120, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 15, unit: "g" },
    { name: "rýže", amount: 60, unit: "g" }
  ],
  steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj karbanátky.", "Opeč je na pánvi do úplného propečení.", "Podávej s rýží."]
},
{
  id: 1128,
  name: "Bulgur s kuřetem a hráškem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "bulgur", amount: 70, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "mrkev", amount: 30, unit: "g" }
  ],
  steps: ["Bulgur uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej mrkev a hrášek.", "Promíchej s bulgurem."]
},
{
  id: 1129,
  name: "Bramborové noky s rajčaty a špenátem",
  category: "Oběd",
  time: 18,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "rajčatová passata", amount: 80, unit: "g" },
    { name: "baby špenát", amount: 40, unit: "g" },
    { name: "mozzarella", amount: 40, unit: "g" }
  ],
  steps: ["Noky uvař.", "Passatu prohřej se špenátem.", "Vmíchej noky.", "Přidej mozzarellu a nech rozpustit."]
},
{
  id: 1130,
  name: "Krůtí maso s bramborovou kaší",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 120, unit: "g" },
    { name: "brambory", amount: 200, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "máslo", amount: 8, unit: "g" }
  ],
  steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Krůtí maso opeč na pánvi.", "Podávej společně."]
},
{
  id: 1131,
  name: "Cizrnové kari s kuskusem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "cizrna", amount: 110, unit: "g" },
    { name: "kuskus", amount: 60, unit: "g" },
    { name: "kokosové mléko", amount: 70, unit: "ml" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "kari koření", amount: 2, unit: "g" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Mrkev nakrájej a podus.", "Přidej cizrnu, kokosové mléko a kari.", "Krátce povař a podávej s kuskusem."]
},
{
  id: 1132,
  name: "Kuřecí maso s cuketovou rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "rýže", amount: 70, unit: "g" },
    { name: "cuketa", amount: 70, unit: "g" },
    { name: "eidam", amount: 15, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč.", "Cuketu nastrouhej a krátce podus.", "Promíchej s rýží a posyp sýrem."]
},
{
  id: 1133,
  name: "Zeleninová polévka s drobením",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "brambory", amount: 70, unit: "g" },
    { name: "hrášek", amount: 30, unit: "g" },
    { name: "hladká mouka", amount: 25, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" }
  ],
  steps: ["Zeleninu nakrájej a vař ve vodě doměkka.", "Z mouky a vejce připrav drobení.", "Přidej do polévky a povař."]
},
{
  id: 1134,
  name: "Mleté kuřecí maso s rajčatovým bulgurem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mleté kuřecí maso", amount: 110, unit: "g" },
    { name: "bulgur", amount: 70, unit: "g" },
    { name: "rajčatová passata", amount: 80, unit: "g" },
    { name: "cibule", amount: 25, unit: "g" }
  ],
  steps: ["Bulgur uvař.", "Cibuli orestuj a přidej maso.", "Maso důkladně opeč.", "Přidej passatu a krátce podus.", "Podávej s bulgurem."]
},
{
  id: 1135,
  name: "Zeleninové rizoto s mozzarellou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 75, unit: "g" },
    { name: "cuketa", amount: 50, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "mozzarella", amount: 50, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Zeleninu nakrájej a podus.", "Promíchej s rýží.", "Přidej mozzarellu a nech rozpustit."]
},
{
  id: 1136,
  name: "Kuřecí nudličky s rajčatovým kuskusem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "kuskus", amount: 70, unit: "g" },
    { name: "rajče", amount: 70, unit: "g" },
    { name: "kukuřice", amount: 30, unit: "g" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Kuřecí maso opeč.", "Přidej nakrájené rajče a kukuřici.", "Podávej s kuskusem."]
},
{
  id: 1137,
  name: "Čočkové karbanátky s jogurtovým dipem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "červená čočka", amount: 70, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "strouhanka", amount: 20, unit: "g" },
    { name: "bílý jogurt", amount: 50, unit: "g" }
  ],
  steps: ["Čočku uvař a nech trochu vychladnout.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč.", "Podávej s jogurtem."]
},
{
  id: 1138,
  name: "Krůtí pánev s bramborem a paprikou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "brambory", amount: 170, unit: "g" },
    { name: "červená paprika", amount: 50, unit: "g" },
    { name: "cibule", amount: 20, unit: "g" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Krůtí maso opeč s cibulí.", "Přidej papriku a brambory.", "Společně prohřej."]
},
{
  id: 1139,
  name: "Těstoviny s mrkvovou omáčkou a sýrem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "mrkev", amount: 100, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Mrkev uvař doměkka a rozmixuj.", "Přidej smetanu a sýr.", "Omáčku prohřej a promíchej s těstovinami."]
},
{
  id: 1140,
  name: "Kuřecí maso s fazolovým pyré",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "bílé fazole", amount: 100, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" }
  ],
  steps: ["Fazole slij a rozmixuj s máslem.", "Mrkev uvař doměkka.", "Kuřecí maso důkladně opeč.", "Podávej s fazolovým pyré a mrkví."]
},
{
  id: 1141,
  name: "Tvarohová pomazánka s kukuřicí",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "kukuřice", amount: 30, unit: "g" },
    { name: "pažitka", amount: 4, unit: "g" },
    { name: "chléb", amount: 80, unit: "g" }
  ],
  steps: ["Tvaroh rozmíchej.", "Vmíchej kukuřici a pažitku.", "Namaž na chléb."]
},
{
  id: 1142,
  name: "Šunkovo-sýrové tortillové rolky",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "šunka", amount: 40, unit: "g" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "lučina", amount: 20, unit: "g" }
  ],
  steps: ["Tortillu potřete lučinou.", "Přidej šunku a sýr.", "Zaroluj a nakrájej."]
},
{
  id: 1143,
  name: "Rajčatový salát s cottage",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "rajče", amount: 120, unit: "g" },
    { name: "cottage", amount: 100, unit: "g" },
    { name: "chléb", amount: 60, unit: "g" }
  ],
  steps: ["Rajče nakrájej.", "Smíchej s cottage.", "Podávej s chlebem."]
},
{
  id: 1144,
  name: "Vajíčková pomazánka s cottage",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cottage", amount: 50, unit: "g" },
    { name: "hořčice", amount: 5, unit: "g" },
    { name: "chléb", amount: 80, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a rozmačkej.", "Smíchej s cottage a hořčicí.", "Namaž na chléb."]
},
{
  id: 1145,
  name: "Balkánský sýr s okurkou a pečivem",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "balkánský sýr", amount: 60, unit: "g" },
    { name: "okurka", amount: 100, unit: "g" },
    { name: "bageta", amount: 60, unit: "g" }
  ],
  steps: ["Sýr rozdrob na talíř.", "Okurku nakrájej.", "Podávej s bagetou."]
},
{
  id: 1146,
  name: "Cizrnový salát s jogurtem",
  category: "Studená večeře",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "cizrna", amount: 100, unit: "g" },
    { name: "bílý jogurt", amount: 30, unit: "g" },
    { name: "rajče", amount: 50, unit: "g" },
    { name: "okurka", amount: 50, unit: "g" }
  ],
  steps: ["Cizrnu slij a propláchni.", "Rajče a okurku nakrájej.", "Promíchej s jogurtem."]
},
{
  id: 1147,
  name: "Chléb s avokádovou pomazánkou a sýrem",
  category: "Studená večeře",
  time: 7,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 80, unit: "g" },
    { name: "avokádo", amount: 60, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Avokádo rozmačkej.", "Namaž na chléb.", "Přidej plátky sýra."]
},
{
  id: 1148,
  name: "Těstovinový salát s mozzarellou",
  category: "Studená večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 70, unit: "g" },
    { name: "mozzarella", amount: 50, unit: "g" },
    { name: "rajče", amount: 60, unit: "g" },
    { name: "okurka", amount: 40, unit: "g" }
  ],
  steps: ["Těstoviny uvař a nech vychladnout.", "Zeleninu a mozzarellu nakrájej.", "Vše promíchej."]
},
{
  id: 1149,
  name: "Mrkvová pomazánka s vejcem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "pomazánkové máslo", amount: 35, unit: "g" },
    { name: "chléb", amount: 80, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo.", "Mrkev nastrouhej.", "Smíchej s vejcem a pomazánkovým máslem.", "Namaž na chléb."]
},
{
  id: 1150,
  name: "Tvarohová pomazánka s pažitkou a ředkvičkami",
  category: "Studená večeře",
  time: 7,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 90, unit: "g" },
    { name: "ředkvičky", amount: 40, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "rohlík", amount: 1, unit: "ks" }
  ],
  steps: ["Ředkvičky nakrájej nadrobno.", "Smíchej s tvarohem a pažitkou.", "Podávej s rohlíkem."]
},
{
  id: 1151,
  name: "Zeleninová omeleta s cottage",
  category: "Teplá večeře",
  time: 12,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cuketa", amount: 50, unit: "g" },
    { name: "cottage", amount: 40, unit: "g" },
    { name: "chléb", amount: 50, unit: "g" }
  ],
  steps: ["Cuketu nakrájej a krátce opeč.", "Vejce rozšlehej a nalij na pánev.", "Přidej cottage a nech omeletu ztuhnout.", "Podávej s chlebem."]
},
{
  id: 1152,
  name: "Brambory s brokolicí a vejcem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 160, unit: "g" },
    { name: "brokolice", amount: 100, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory uvař.", "Brokolici uvař doměkka.", "Vejce uvař natvrdo.", "Podávej s máslem."]
},
{
  id: 1153,
  name: "Sýrové těstoviny s hráškem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Hrášek krátce povař.", "Mléko zahřej a rozpusť v něm sýr.", "Promíchej s těstovinami a hráškem."]
},
{
  id: 1154,
  name: "Cuketová polévka s bramborem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "cuketa", amount: 120, unit: "g" },
    { name: "brambory", amount: 100, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory a cuketu nakrájej.", "Uvař doměkka v malém množství vody.", "Rozmixuj s mlékem a máslem.", "Krátce prohřej."]
},
{
  id: 1155,
  name: "Kuskus s vejcem a zeleninou",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 70, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Mrkev a hrášek podus.", "Přidej vejce a míchej do ztuhnutí.", "Promíchej s kuskusem."]
},
{
  id: 1156,
  name: "Zeleninové placičky z květáku",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "květák", amount: 150, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 20, unit: "g" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Květák uvař a nasekej.", "Smíchej s vejcem, moukou a sýrem.", "Vytvaruj placičky.", "Opeč na pánvi z obou stran."]
},
{
  id: 1157,
  name: "Rýže s brokolicí a sýrovou omáčkou",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 70, unit: "g" },
    { name: "brokolice", amount: 100, unit: "g" },
    { name: "mléko", amount: 60, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Brokolici uvař doměkka.", "Mléko zahřej a rozpusť v něm sýr.", "Podávej s rýží a brokolicí."]
},
{
  id: 1158,
  name: "Bramborové noky se špenátem a ricottou",
  category: "Teplá večeře",
  time: 18,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "baby špenát", amount: 40, unit: "g" },
    { name: "ricotta", amount: 50, unit: "g" },
    { name: "mléko", amount: 20, unit: "ml" }
  ],
  steps: ["Noky uvař.", "Špenát krátce podus.", "Vmíchej ricottu a mléko.", "Přidej noky a prohřej."]
},
{
  id: 1159,
  name: "Zeleninová pánev s cizrnou",
  category: "Teplá večeře",
  time: 18,
  servings: 1,
  ingredients: [
    { name: "cizrna", amount: 100, unit: "g" },
    { name: "cuketa", amount: 60, unit: "g" },
    { name: "červená paprika", amount: 50, unit: "g" },
    { name: "rajčatová passata", amount: 60, unit: "g" }
  ],
  steps: ["Zeleninu nakrájej a opeč.", "Přidej scezenou cizrnu.", "Vmíchej passatu a krátce podus."]
},
{
  id: 1160,
  name: "Sýrová omeleta s bramborem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "brambory", amount: 130, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Vejce rozšlehej se sýrem.", "Na pánvi připrav omeletu.", "Podávej s bramborami."]
},
{
  id: 1161,
  name: "Jablečné tvarohové kuličky",
  category: "Odpolední svačina",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "jablko", amount: 50, unit: "g" },
    { name: "dětská krupička", amount: 25, unit: "g" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s tvarohem a krupičkou.", "Vytvaruj kuličky a krátce povař ve vodě.", "Podávej se skořicí."]
},
{
  id: 1162,
  name: "Banánové placičky s kokosem",
  category: "Odpolední svačina",
  time: 12,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 90, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "strouhaný kokos", amount: 15, unit: "g" },
    { name: "hladká mouka", amount: 20, unit: "g" }
  ],
  steps: ["Banán rozmačkej.", "Přidej vejce, kokos a mouku.", "Na pánvi opeč malé placičky."]
},
{
  id: 1163,
  name: "Jahodový tvarohový nápoj",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jahody", amount: 80, unit: "g" },
    { name: "měkký tvaroh", amount: 60, unit: "g" },
    { name: "mléko", amount: 120, unit: "ml" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Jahody očisti.", "Všechny suroviny rozmixuj.", "Podávej vychlazené."]
},
{
  id: 1164,
  name: "Domácí jablečné chipsy",
  category: "Odpolední svačina",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 150, unit: "g" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Jablko nakrájej na velmi tenké plátky.", "Rozlož do koše horkovzdušné fritézy.", "Suš při nízké teplotě do křupava.", "Posyp skořicí."]
},
{
  id: 1165,
  name: "Kakaový jogurt s banánem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 120, unit: "g" },
    { name: "banán", amount: 70, unit: "g" },
    { name: "kakao", amount: 4, unit: "g" }
  ],
  steps: ["Banán rozmačkej.", "Smíchej s jogurtem a kakaem."]
},
{
  id: 1166,
  name: "Sýrové toustové trojúhelníčky",
  category: "Odpolední svačina",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "šunka", amount: 25, unit: "g" }
  ],
  steps: ["Chléb naplň šunkou a sýrem.", "Opeč v toastovači.", "Rozkroj na trojúhelníčky."]
},
{
  id: 1167,
  name: "Hruškový tvaroh s kakaem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "hruška", amount: 80, unit: "g" },
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "kakao", amount: 3, unit: "g" }
  ],
  steps: ["Hrušku nakrájej na malé kousky.", "Tvaroh promíchej s kakaem.", "Přidej hrušku."]
},
{
  id: 1168,
  name: "Křupavé sýrové tortillové chipsy",
  category: "Odpolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "eidam", amount: 20, unit: "g" },
    { name: "sladká paprika", amount: 1, unit: "g" }
  ],
  steps: ["Tortillu nakrájej na trojúhelníčky.", "Posyp sýrem a paprikou.", "Opeč v horkovzdušné fritéze dokřupava."]
},
{
  id: 1169,
  name: "Mrkvový jogurtový dip s pečivem",
  category: "Odpolední svačina",
  time: 8,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "bílý jogurt", amount: 80, unit: "g" },
    { name: "rohlík", amount: 1, unit: "ks" }
  ],
  steps: ["Mrkev najemno nastrouhej.", "Smíchej s jogurtem.", "Podávej s rohlíkem."]
},
{
  id: 1170,
  name: "Tvarohový dezert s meruňkou",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "meruňka", amount: 70, unit: "g" },
    { name: "piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Meruňku nakrájej.", "Tvaroh dej do misky.", "Přidej meruňku a rozdrcené piškoty."]
},
{
  id: 1171,
  name: "Kuřecí rizoto s cuketou a sýrem",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 75, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "cuketa", amount: 60, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej cuketu a podus.", "Promíchej s rýží a posyp sýrem."]
},
{
  id: 1172,
  name: "Těstoviny s krůtím masem a hráškem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "krůtí prsa", amount: 100, unit: "g" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Krůtí maso opeč.", "Přidej hrášek a smetanu.", "Krátce povař a promíchej s těstovinami."]
},
{
  id: 1173,
  name: "Bramborové placky se šunkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "šunka", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 20, unit: "g" }
  ],
  steps: ["Brambory nastrouhej a vymačkej.", "Přidej vejce, mouku a nakrájenou šunku.", "Tvoř placičky a opeč na pánvi."]
},
{
  id: 1174,
  name: "Čočkové rizoto s mrkví",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 60, unit: "g" },
    { name: "červená čočka", amount: 50, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "rajčatová passata", amount: 50, unit: "g" }
  ],
  steps: ["Rýži a čočku uvař doměkka.", "Mrkev nastrouhej a podus.", "Přidej passatu.", "Promíchej s rýží a čočkou."]
},
{
  id: 1175,
  name: "Kuřecí maso s hráškovým kuskusem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "kuskus", amount: 70, unit: "g" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Hrášek krátce povař a vmíchej s máslem do kuskusu.", "Kuřecí maso opeč a podávej s kuskusem."]
},
{
  id: 1176,
  name: "Rajčatové těstoviny s cizrnou",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "cizrna", amount: 80, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Passatu zahřej a přidej cizrnu.", "Krátce povař.", "Promíchej s těstovinami a posyp sýrem."]
},
{
  id: 1177,
  name: "Krůtí karbanátky s kuskusem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mleté krůtí maso", amount: 120, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 15, unit: "g" },
    { name: "kuskus", amount: 60, unit: "g" }
  ],
  steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj malé karbanátky.", "Opeč do úplného propečení.", "Podávej s kuskusem."]
},
{
  id: 1178,
  name: "Brokolicové těstoviny s kuřetem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "brokolice", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 90, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Brokolici uvař doměkka.", "Kuřecí maso opeč.", "Přidej smetanu a brokolici a promíchej s těstovinami."]
},
{
  id: 1179,
  name: "Zeleninový bulgur s vejcem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bulgur", amount: 70, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Bulgur uvař.", "Zeleninu podus na pánvi.", "Přidej vejce a míchej do ztuhnutí.", "Promíchej s bulgurem."]
},
{
  id: 1180,
  name: "Kuřecí maso s rajčatovou čočkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "červená čočka", amount: 60, unit: "g" },
    { name: "rajčatová passata", amount: 80, unit: "g" },
    { name: "mrkev", amount: 30, unit: "g" }
  ],
  steps: ["Čočku uvař doměkka.", "Kuřecí maso opeč.", "Přidej mrkev a passatu.", "Podus a podávej s čočkou."]
},
{
  id: 1181,
  name: "Těstoviny s kuřecím masem a ricottou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 90, unit: "g" },
    { name: "ricotta", amount: 50, unit: "g" },
    { name: "baby špenát", amount: 30, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso opeč.", "Přidej špenát a ricottu.", "Promíchej s těstovinami."]
},
{
  id: 1182,
  name: "Zeleninová rýže s fazolemi",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 70, unit: "g" },
    { name: "červené fazole", amount: 80, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" },
    { name: "rajče", amount: 50, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Rajče nakrájej a krátce podus.", "Přidej fazole a kukuřici.", "Promíchej s rýží a prohřej."]
},
{
  id: 1183,
  name: "Kuřecí nudličky s mrkvovým pyré",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "mrkev", amount: 130, unit: "g" },
    { name: "brambory", amount: 80, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mrkev a brambory uvař doměkka.", "Rozmixuj s máslem.", "Kuřecí maso nakrájej a důkladně opeč.", "Podávej s pyré."]
},
{
  id: 1184,
  name: "Těstoviny s rajčaty a krůtím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "krůtí prsa", amount: 100, unit: "g" },
    { name: "rajče", amount: 80, unit: "g" },
    { name: "mozzarella", amount: 30, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Krůtí maso opeč.", "Přidej nakrájená rajčata a krátce podus.", "Promíchej s těstovinami a mozzarellou."]
},
{
  id: 1185,
  name: "Bramborová pánev s vejcem a špenátem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "baby špenát", amount: 40, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Opeč je na pánvi.", "Přidej špenát a vejce.", "Po ztuhnutí posyp sýrem."]
},
{
  id: 1186,
  name: "Krůtí maso s hráškovým pyré",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "hrášek", amount: 130, unit: "g" },
    { name: "brambory", amount: 80, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Hrášek a brambory uvař.", "Rozmixuj s máslem.", "Krůtí maso opeč na pánvi.", "Podávej s pyré."]
},
{
  id: 1187,
  name: "Kuskus s rajčaty a balkánským sýrem",
  category: "Oběd",
  time: 12,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 70, unit: "g" },
    { name: "rajče", amount: 80, unit: "g" },
    { name: "balkánský sýr", amount: 40, unit: "g" },
    { name: "okurka", amount: 40, unit: "g" }
  ],
  steps: ["Kuskus zalij horkou vodou.", "Rajče a okurku nakrájej.", "Promíchej s kuskusem a rozdrobeným sýrem."]
},
{
  id: 1188,
  name: "Kuřecí pánev s bramborami a brokolicí",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "brambory", amount: 150, unit: "g" },
    { name: "brokolice", amount: 70, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Kuřecí maso opeč.", "Přidej brokolici a brambory.", "Prohřej a posyp sýrem."]
},
{
  id: 1189,
  name: "Čočková polévka s mrkví a bramborem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "červená čočka", amount: 60, unit: "g" },
    { name: "brambory", amount: 80, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "cibule", amount: 20, unit: "g" }
  ],
  steps: ["Cibuli krátce orestuj.", "Přidej nakrájenou mrkev, brambory a čočku.", "Zalij vodou a vař doměkka.", "Podle chuti část polévky rozmixuj."]
},
{
  id: 1190,
  name: "Těstoviny s hráškem a ricottou",
  category: "Oběd",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "hrášek", amount: 60, unit: "g" },
    { name: "ricotta", amount: 50, unit: "g" },
    { name: "eidam", amount: 15, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Hrášek krátce povař.", "Vmíchej ricottu a sýr.", "Promíchej s těstovinami."]
},
{
  id: 1191,
  name: "Kuřecí maso s cuketovými nudlemi a rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "cuketa", amount: 80, unit: "g" },
    { name: "rýže", amount: 60, unit: "g" },
    { name: "eidam", amount: 15, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč.", "Cuketu nakrájej na tenké nudličky a krátce podus.", "Podávej s rýží a sýrem."]
},
{
  id: 1192,
  name: "Zeleninové placičky s červenou čočkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "červená čočka", amount: 60, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "strouhanka", amount: 20, unit: "g" }
  ],
  steps: ["Čočku uvař a nech vychladnout.", "Mrkev nastrouhej.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč."]
},
{
  id: 1193,
  name: "Krůtí maso s rajčatovou rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "rýže", amount: 70, unit: "g" },
    { name: "rajčatová passata", amount: 60, unit: "g" },
    { name: "kukuřice", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Krůtí maso opeč.", "Přidej passatu a kukuřici.", "Krátce podus a promíchej s rýží."]
},
{
  id: 1194,
  name: "Zeleninové noky s cottage",
  category: "Oběd",
  time: 18,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "cuketa", amount: 50, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "cottage", amount: 60, unit: "g" }
  ],
  steps: ["Noky uvař.", "Cuketu a mrkev nakrájej a podus.", "Vmíchej cottage.", "Přidej noky a prohřej."]
},
{
  id: 1195,
  name: "Kuřecí maso s fazolemi a rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 90, unit: "g" },
    { name: "červené fazole", amount: 70, unit: "g" },
    { name: "rýže", amount: 60, unit: "g" },
    { name: "rajčatová passata", amount: 50, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč.", "Přidej fazole a passatu.", "Krátce povař a podávej s rýží."]
},
{
  id: 1196,
  name: "Bulgur s brokolicí a sýrem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bulgur", amount: 70, unit: "g" },
    { name: "brokolice", amount: 100, unit: "g" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Bulgur uvař.", "Brokolici uvař doměkka.", "Promíchej s máslem a bulgurem.", "Přidej nastrouhaný sýr."]
},
{
  id: 1197,
  name: "Kuřecí nudličky s čočkovým pyré",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "červená čočka", amount: 70, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Čočku a mrkev uvař doměkka.", "Rozmixuj s máslem.", "Kuřecí maso nakrájej a důkladně opeč.", "Podávej s pyré."]
},
{
  id: 1198,
  name: "Rajčatová polenta s mozzarellou",
  category: "Oběd",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "kukuřičná polenta", amount: 65, unit: "g" },
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "rajčatová passata", amount: 60, unit: "g" },
    { name: "mozzarella", amount: 40, unit: "g" }
  ],
  steps: ["Polentu uvař v mléce.", "Vmíchej passatu.", "Přidej mozzarellu a nech rozpustit."]
},
{
  id: 1199,
  name: "Krůtí maso s hráškem a bramborami",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "brambory", amount: 160, unit: "g" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory uvař.", "Hrášek krátce povař a promíchej s máslem.", "Krůtí maso opeč.", "Podávej společně."]
},
{
  id: 1200,
  name: "Těstoviny s cuketou a kuřecím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "cuketa", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso nakrájej a důkladně opeč.", "Přidej cuketu a smetanu.", "Krátce povař a promíchej s těstovinami."]
},
,
{
  id: 1201,
  name: "Jogurtové lívance s jahodami",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 100, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 60, unit: "g" },
    { name: "jahody", amount: 60, unit: "g" }
  ],
  steps: ["Jogurt smíchej s vejcem a moukou.", "Na pánvi opeč malé lívance.", "Podávej s nakrájenými jahodami."]
},
{
  id: 1202,
  name: "Chléb s cottage sýrem a rajčetem",
  category: "Snídaně",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "cottage", amount: 100, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" }
  ],
  steps: ["Chléb namaž cottage sýrem.", "Přidej nakrájené rajče a lehce osol."]
},
{
  id: 1203,
  name: "Banánový tvaroh s kakaem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "banán", amount: 1, unit: "ks" },
    { name: "kakao", amount: 5, unit: "g" }
  ],
  steps: ["Banán rozmačkej vidličkou.", "Smíchej s tvarohem a kakaem."]
},
{
  id: 1204,
  name: "Kuřecí rizoto s mrkví",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Rýži uvař doměkka.", "Kuřecí maso nakrájej a opeč na pánvi.", "Přidej mrkev a hrášek, krátce podus.", "Promíchej s rýží a posyp sýrem."]
},
{
  id: 1205,
  name: "Těstoviny s rajčatovou omáčkou a mozzarellou",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 100, unit: "g" },
    { name: "rajčatová passata", amount: 120, unit: "g" },
    { name: "mozzarella", amount: 60, unit: "g" },
    { name: "bazalka", amount: 2, unit: "g" }
  ],
  steps: ["Těstoviny uvař podle návodu.", "Passatu krátce prohřej s bazalkou.", "Vmíchej těstoviny a přidej natrhanou mozzarellu."]
},
{
  id: 1206,
  name: "Jablečný jogurt s piškoty",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "dětské piškoty", amount: 20, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s jogurtem a rozdrcenými piškoty."]
},
{
  id: 1207,
  name: "Šunková pomazánka s pažitkou",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "šunka", amount: 60, unit: "g" },
    { name: "pomazánkové máslo", amount: 50, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Šunku nakrájej nadrobno.", "Smíchej s pomazánkovým máslem a pažitkou.", "Podávej s chlebem."]
},
{
  id: 1208,
  name: "Brambory s tvarohovým dipem",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 250, unit: "g" },
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "bílý jogurt", amount: 30, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" }
  ],
  steps: ["Brambory uvař doměkka.", "Tvaroh promíchej s jogurtem a pažitkou.", "Podávej společně."]
},
{
  id: 1209,
  name: "Vaječná omeleta se sýrem",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Vejce rozšlehej.", "Nalij na pánev s máslem.", "Posyp sýrem a opeč, dokud omeleta neztuhne."]
},
{
  id: 1210,
  name: "Hruškový tvarohový krém",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "hruška", amount: 1, unit: "ks" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Hrušku oloupej a nastrouhej.", "Promíchej s tvarohem a medem."]
},
{
  id: 1211,
  name: "Kuřecí maso na paprice s rýží",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 130, unit: "g" },
    { name: "rýže", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 60, unit: "ml" },
    { name: "sladká paprika", amount: 3, unit: "g" },
    { name: "cibule", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Cibuli opeč, přidej kuřecí maso a papriku.", "Podlij trochou vody a duste doměkka.", "Vmíchej smetanu a krátce provař."]
},
{
  id: 1212,
  name: "Zeleninové placičky se sýrem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "cuketa", amount: 100, unit: "g" },
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 30, unit: "g" }
  ],
  steps: ["Cuketu a mrkev nastrouhej.", "Přidej sýr, vejce a mouku.", "Tvoř placičky a opeč je na pánvi."]
},
{
  id: 1213,
  name: "Jahodový koktejl",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 200, unit: "ml" },
    { name: "jahody", amount: 100, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" }
  ],
  steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj do hladkého koktejlu."]
},
{
  id: 1214,
  name: "Tortilla s cottage a zeleninou",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "cottage", amount: 100, unit: "g" },
    { name: "okurka", amount: 50, unit: "g" },
    { name: "paprika", amount: 40, unit: "g" }
  ],
  steps: ["Cottage rozetři na tortillu.", "Přidej nakrájenou zeleninu.", "Zaviň a podávej."]
},
{
  id: 1215,
  name: "Krémová mrkvová polévka",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 180, unit: "g" },
    { name: "brambory", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 30, unit: "ml" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mrkev a brambory nakrájej a uvař v osolené vodě.", "Rozmixuj dohladka.", "Vmíchej smetanu a máslo a krátce prohřej."]
},
{
  id: 1216,
  name: "Banánové palačinky z tvarohu",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 1, unit: "ks" },
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 30, unit: "g" }
  ],
  steps: ["Banán rozmačkej.", "Smíchej s tvarohem, vejcem a moukou.", "Na pánvi opeč malé palačinky."]
},
{
  id: 1217,
  name: "Sýrová pomazánka s kukuřicí",
  category: "Dopolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "eidam", amount: 40, unit: "g" },
    { name: "pomazánkové máslo", amount: 50, unit: "g" },
    { name: "kukuřice", amount: 30, unit: "g" },
    { name: "chléb", amount: 60, unit: "g" }
  ],
  steps: ["Sýr nastrouhej.", "Smíchej s pomazánkovým máslem a kukuřicí.", "Namaž na chléb."]
},
{
  id: 1218,
  name: "Těstovinový salát se šunkou",
  category: "Studená večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 70, unit: "g" },
    { name: "šunka", amount: 50, unit: "g" },
    { name: "okurka", amount: 50, unit: "g" },
    { name: "bílý jogurt", amount: 40, unit: "g" }
  ],
  steps: ["Těstoviny uvař a nech vychladnout.", "Přidej nakrájenou šunku a okurku.", "Promíchej s jogurtem."]
},
{
  id: 1219,
  name: "Rýžové nudle s kuřecím masem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýžové nudle", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "paprika", amount: 50, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Nudle připrav podle návodu.", "Kuřecí maso nakrájej a opeč.", "Přidej zeleninu a krátce restuj.", "Vmíchej nudle."]
},
{
  id: 1220,
  name: "Zapečený toast se šunkou",
  category: "Teplá večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "šunka", amount: 40, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" }
  ],
  steps: ["Mezi dva plátky chleba vlož šunku a sýr.", "Zapeč v toustovači dozlatova."]
},
{
  id: 1221,
  name: "Jablečný tvaroh s piškoty",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "dětské piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s tvarohem a podávej s piškoty."]
},
{
  id: 1222,
  name: "Bramborové noky se smetanovým sýrem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "tavený sýr", amount: 30, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Noky uvař podle návodu.", "V kastrůlku prohřej smetanu se sýrem.", "Přidej hrášek a promíchej s noky."]
},
{
  id: 1223,
  name: "Vajíčková tortilla",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Vejce připrav jako míchaná.", "Polož je na tortillu a posyp sýrem.", "Tortillu přehni a krátce opeč."]
},
{
  id: 1224,
  name: "Mrkvová pomazánka s tvarohem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 70, unit: "g" },
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "pomazánkové máslo", amount: 30, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Mrkev najemno nastrouhej.", "Promíchej s tvarohem a pomazánkovým máslem.", "Podávej s chlebem."]
},
{
  id: 1225,
  name: "Kuřecí karbanátek s bramborovou kaší",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "mleté kuřecí maso", amount: 130, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 20, unit: "g" },
    { name: "brambory", amount: 200, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj karbanátek a opeč ho na pánvi nebo v horkovzdušné fritéze.", "Brambory uvař a rozmačkej s mlékem a máslem."]
},
{
  id: 1226,
  name: "Jogurt s broskví a sušenkami",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "broskev", amount: 1, unit: "ks" },
    { name: "dětské sušenky", amount: 20, unit: "g" }
  ],
  steps: ["Broskev nakrájej na kousky.", "Smíchej s jogurtem a rozdrcenými sušenkami."]
},
{
  id: 1227,
  name: "Kuskus se zeleninou a sýrem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "cuketa", amount: 60, unit: "g" },
    { name: "paprika", amount: 50, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Zeleninu nakrájej a opeč na pánvi.", "Promíchej s kuskusem a posyp sýrem."]
},
{
  id: 1228,
  name: "Tvarohová pomazánka s pažitkou",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "bílý jogurt", amount: 20, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Tvaroh promíchej s jogurtem.", "Vmíchej pažitku a dochuť solí.", "Namaž na chléb."]
},
{
  id: 1229,
  name: "Špagety s kuřecím masem a špenátem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "špagety", amount: 100, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "špenát", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" }
  ],
  steps: ["Špagety uvař.", "Kuřecí maso opeč na pánvi.", "Přidej špenát a smetanu.", "Krátce provař a promíchej se špagetami."]
},
{
  id: 1230,
  name: "Domácí kakaový pudink",
  category: "Odpolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 200, unit: "ml" },
    { name: "kukuřičný škrob", amount: 15, unit: "g" },
    { name: "kakao", amount: 5, unit: "g" },
    { name: "cukr", amount: 10, unit: "g" }
  ],
  steps: ["V části studeného mléka rozmíchej škrob a kakao.", "Zbytek mléka zahřej s cukrem.", "Přilij směs a míchej do zhoustnutí."]
},
{
  id: 1231,
  name: "Sýrové brambory z horkovzdušné fritézy",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 250, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Brambory nakrájej na měsíčky a promíchej s olejem.", "Peč v horkovzdušné fritéze dozlatova.", "Posyp sýrem a nech krátce rozpustit."]
},
{
  id: 1232,
  name: "Tvarohové knedlíčky s ovocem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "dětská krupička", amount: 50, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "jahody", amount: 80, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Tvaroh smíchej s krupičkou a vejcem.", "Vytvaruj malé knedlíčky a vař je ve vodě, dokud nevyplavou.", "Podávej s jahodami a rozpuštěným máslem."]
},
{
  id: 1233,
  name: "Okurkový salát s cottage",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "okurka", amount: 100, unit: "g" },
    { name: "cottage", amount: 100, unit: "g" },
    { name: "kopr", amount: 2, unit: "g" }
  ],
  steps: ["Okurku nakrájej na malé kousky.", "Promíchej s cottage a koprem."]
},
{
  id: 1234,
  name: "Toust s mozzarellou a bazalkou",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "mozzarella", amount: 50, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "bazalka", amount: 2, unit: "g" }
  ],
  steps: ["Na chléb polož mozzarellu a rajče.", "Přidej bazalku a podávej, případně krátce zapeč."]
},
{
  id: 1235,
  name: "Kuřecí nudličky s bramborovou kaší",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 130, unit: "g" },
    { name: "brambory", amount: 220, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory uvař a připrav kaši s mlékem a máslem.", "Kuřecí maso nakrájej na nudličky.", "Opeč na pánvi a podávej s kaší."]
},
{
  id: 1236,
  name: "Banánový koktejl s tvarohem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 1, unit: "ks" },
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "měkký tvaroh", amount: 60, unit: "g" }
  ],
  steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj do hladkého nápoje."]
},
{
  id: 1237,
  name: "Rýže s brokolicí a sýrovou omáčkou",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "brokolice", amount: 100, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Brokolici uvař doměkka.", "Smetanu zahřej se sýrem a podávej s rýží a brokolicí."]
},
{
  id: 1238,
  name: "Šunkové rolky se sýrem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "šunka", amount: 80, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "okurka", amount: 50, unit: "g" },
    { name: "chléb", amount: 80, unit: "g" }
  ],
  steps: ["Sýr nakrájej na hranolky.", "Zabal je do plátků šunky.", "Podávej s okurkou a chlebem."]
},
{
  id: 1239,
  name: "Jemná čočka s vejcem",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "červená čočka", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "cibule", amount: 20, unit: "g" }
  ],
  steps: ["Čočku propláchni a uvař doměkka.", "Přidej nastrouhanou mrkev a krátce podus.", "Podávej s vejcem uvařeným natvrdo."]
},
{
  id: 1240,
  name: "Jahodové mléko s piškoty",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 180, unit: "ml" },
    { name: "jahody", amount: 70, unit: "g" },
    { name: "dětské piškoty", amount: 20, unit: "g" }
  ],
  steps: ["Jahody rozmixuj s mlékem.", "Podávej s piškoty."]
},
{
  id: 1241,
  name: "Smetanové těstoviny s kuřecím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 100, unit: "g" },
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "smetana na vaření", amount: 60, unit: "ml" },
    { name: "parmazán", amount: 15, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso opeč na pánvi.", "Přidej smetanu a parmazán.", "Promíchej s těstovinami."]
},
{
  id: 1242,
  name: "Vaječná pomazánka s cottage",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cottage", amount: 70, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nasekej.", "Promíchej s cottage a pažitkou.", "Podávej s chlebem."]
},
{
  id: 1243,
  name: "Brokolicové placičky",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brokolice", amount: 120, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "strouhanka", amount: 30, unit: "g" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Brokolici uvař a nasekej.", "Smíchej s vejcem, strouhankou a sýrem.", "Vytvaruj placičky a opeč na pánvi."]
},
{
  id: 1244,
  name: "Tvaroh s meruňkami",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "meruňky", amount: 80, unit: "g" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Meruňky nakrájej na kousky.", "Promíchej s tvarohem a medem."]
},
{
  id: 1245,
  name: "Domácí kuřecí burger",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mleté kuřecí maso", amount: 130, unit: "g" },
    { name: "burgerová bulka", amount: 1, unit: "ks" },
    { name: "eidam", amount: 20, unit: "g" },
    { name: "rajče", amount: 30, unit: "g" },
    { name: "salát", amount: 15, unit: "g" }
  ],
  steps: ["Maso vytvaruj do placičky a důkladně opeč.", "Do bulky vlož maso, sýr, rajče a salát.", "Podávej ihned."]
},
{
  id: 1246,
  name: "Kukuřičná kaše se sýrem",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "polenta", amount: 60, unit: "g" },
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Polentu uvař v mléce podle návodu.", "Vmíchej máslo a nastrouhaný sýr."]
},
{
  id: 1247,
  name: "Těstovinový salát s mozzarellou",
  category: "Studená večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 70, unit: "g" },
    { name: "mozzarella", amount: 60, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "okurka", amount: 40, unit: "g" }
  ],
  steps: ["Těstoviny uvař a nech vychladnout.", "Přidej nakrájenou mozzarellu a zeleninu.", "Promíchej a dochuť."]
},
{
  id: 1248,
  name: "Bramborová omeleta se šunkou",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 150, unit: "g" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "šunka", amount: 40, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Brambory uvař a nakrájej na plátky.", "Na pánvi je prohřej se šunkou.", "Zalij rozšlehanými vejci a nech ztuhnout."]
},
{
  id: 1249,
  name: "Tvarohový dezert s kakaovými piškoty",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "kakao", amount: 4, unit: "g" },
    { name: "dětské piškoty", amount: 20, unit: "g" },
    { name: "mléko", amount: 20, unit: "ml" }
  ],
  steps: ["Tvaroh rozmíchej s kakaem a mlékem.", "Navrstvi do misky s piškoty."]
},
{
  id: 1250,
  name: "Rýžové karbanátky se sýrem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 70, unit: "g" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "strouhanka", amount: 25, unit: "g" }
  ],
  steps: ["Rýži uvař a nech vychladnout.", "Smíchej se sýrem a vejcem.", "Přidej strouhanku, vytvaruj karbanátky a opeč na pánvi."]
},
{
  id: 1251,
  name: "Jemná krupicová kaše s banánem",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 250, unit: "ml" },
    { name: "dětská krupička", amount: 35, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mléko zahřej a za stálého míchání přisyp krupičku.", "Vař do zhoustnutí.", "Přidej máslo a nakrájený banán."]
},
{
  id: 1252,
  name: "Jablečné jednohubky se sýrem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "krekry", amount: 20, unit: "g" }
  ],
  steps: ["Jablko a sýr nakrájej na malé kousky.", "Podávej s krekry."]
},
{
  id: 1253,
  name: "Kuřecí maso s hráškovou rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "rýže", amount: 80, unit: "g" },
    { name: "hrášek", amount: 60, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Hrášek krátce povař a vmíchej do rýže s máslem.", "Kuřecí maso opeč na pánvi a podávej s rýží."]
},
{
  id: 1254,
  name: "Pomazánka z pečené papriky a tvarohu",
  category: "Studená večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "červená paprika", amount: 80, unit: "g" },
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "pomazánkové máslo", amount: 20, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Papriku opeč v horkovzdušné fritéze a nech vychladnout.", "Oloupej ji a rozmixuj s tvarohem a pomazánkovým máslem.", "Podávej s chlebem."]
},
{
  id: 1255,
  name: "Zeleninové kuskusové placičky",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 60, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Vmíchej nastrouhanou mrkev, vejce a sýr.", "Vytvaruj placičky a opeč na pánvi."]
},
{
  id: 1256,
  name: "Jogurtový pohár s malinami",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "maliny", amount: 60, unit: "g" },
    { name: "dětské piškoty", amount: 20, unit: "g" }
  ],
  steps: ["Maliny rozmačkej.", "Vrstvi je s jogurtem a piškoty do skleničky."]
},
{
  id: 1257,
  name: "Těstoviny s brokolicí a kuřecím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "brokolice", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Brokolici krátce povař.", "Kuřecí maso opeč na pánvi.", "Přidej smetanu, brokolici a promíchej s těstovinami."]
},
{
  id: 1258,
  name: "Chléb s avokádovou pomazánkou",
  category: "Snídaně",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "avokádo", amount: 0.5, unit: "ks" },
    { name: "bílý jogurt", amount: 20, unit: "g" }
  ],
  steps: ["Avokádo rozmačkej vidličkou.", "Promíchej s jogurtem a namaž na chléb."]
},
{
  id: 1259,
  name: "Mrkvový salát s jablkem a jogurtem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 70, unit: "g" },
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "bílý jogurt", amount: 50, unit: "g" }
  ],
  steps: ["Mrkev a jablko nastrouhej.", "Promíchej s jogurtem."]
},
{
  id: 1260,
  name: "Bramborové šišky s mákem",
  category: "Oběd",
  time: 35,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "hrubá mouka", amount: 60, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "mák", amount: 15, unit: "g" },
    { name: "cukr", amount: 10, unit: "g" },
    { name: "máslo", amount: 10, unit: "g" }
  ],
  steps: ["Brambory uvař, nastrouhej a smíchej s moukou a vejcem.", "Vytvaruj šišky a uvař je ve vodě.", "Podávej s mákem, cukrem a máslem."]
},
{
  id: 1261,
  name: "Sýrová tortilla s kukuřicí",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" },
    { name: "salát", amount: 20, unit: "g" }
  ],
  steps: ["Na tortillu dej sýr, kukuřici a salát.", "Zaviň a podávej."]
},
{
  id: 1262,
  name: "Krémová polévka z červené čočky",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "červená čočka", amount: 70, unit: "g" },
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "brambory", amount: 60, unit: "g" },
    { name: "smetana na vaření", amount: 30, unit: "ml" }
  ],
  steps: ["Čočku propláchni.", "Přidej nakrájenou mrkev a brambory a uvař doměkka.", "Rozmixuj a vmíchej smetanu."]
},
{
  id: 1263,
  name: "Tvarohové muffiny na pánvi",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 40, unit: "g" },
    { name: "cukr", amount: 10, unit: "g" }
  ],
  steps: ["Všechny suroviny promíchej.", "Těsto rozděl do silikonových formiček.", "Přikryté pomalu připrav v hlubší pánvi s trochou vody."]
},
{
  id: 1264,
  name: "Cottage s rajčetem a křehkým chlebem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "knäckebrot", amount: 30, unit: "g" }
  ],
  steps: ["Rajče nakrájej.", "Podávej s cottage a knäckebrotem."]
},
{
  id: 1265,
  name: "Kuřecí maso s mrkvovou omáčkou",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "mrkev", amount: 100, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "rýže", amount: 70, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč a dej stranou.", "Mrkev podus doměkka a rozmixuj se smetanou.", "Podávej s masem a rýží."]
},
{
  id: 1266,
  name: "Tousty s vajíčkem a sýrem",
  category: "Teplá večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Vejce připrav jako míchaná.", "Rozděl je na chléb a posyp sýrem.", "Zapeč v toustovači."]
},
{
  id: 1267,
  name: "Tvaroh s borůvkami",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "borůvky", amount: 60, unit: "g" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Borůvky omyj.", "Vmíchej je do tvarohu a případně lehce oslaď."]
},
{
  id: 1268,
  name: "Zeleninové rizoto s mozzarellou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "cuketa", amount: 50, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "mozzarella", amount: 50, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Zeleninu nakrájej a podus na pánvi.", "Promíchej s rýží a přidej mozzarellu."]
},
{
  id: 1269,
  name: "Šunková pomazánka s cottage",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "šunka", amount: 50, unit: "g" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Šunku nakrájej nadrobno.", "Promíchej s cottage a pažitkou.", "Podávej s chlebem."]
},
{
  id: 1270,
  name: "Domácí kuřecí stripsy",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 140, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 30, unit: "g" },
    { name: "brambory", amount: 180, unit: "g" }
  ],
  steps: ["Kuřecí maso nakrájej na proužky.", "Obal ve vejci a strouhance.", "Připrav v horkovzdušné fritéze nebo na pánvi.", "Podávej s vařenými bramborami."]
},
{
  id: 1271,
  name: "Kakaová krupicová kaše",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 250, unit: "ml" },
    { name: "dětská krupička", amount: 35, unit: "g" },
    { name: "kakao", amount: 5, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mléko zahřej.", "Za stálého míchání přisyp krupičku a vař do zhoustnutí.", "Přidej kakao a máslo."]
},
{
  id: 1272,
  name: "Okurkové jednohubky s pomazánkovým sýrem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "okurka", amount: 100, unit: "g" },
    { name: "pomazánkové máslo", amount: 40, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Okurku nakrájej na silnější kolečka.", "Každé potřete pomazánkovým máslem a ozdob kouskem sýra."]
},
{
  id: 1273,
  name: "Těstoviny s cuketovou omáčkou",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 100, unit: "g" },
    { name: "cuketa", amount: 120, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Cuketu nastrouhej a podus na pánvi.", "Přidej smetanu a sýr.", "Promíchej s těstovinami."]
},
{
  id: 1274,
  name: "Tortilla s vajíčkovou náplní",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 30, unit: "g" },
    { name: "salát", amount: 20, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nasekej.", "Smíchej s jogurtem.", "Naplň tortillu a přidej salát."]
},
{
  id: 1275,
  name: "Zeleninová omeleta s cottage",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cottage", amount: 50, unit: "g" },
    { name: "paprika", amount: 40, unit: "g" },
    { name: "rajče", amount: 40, unit: "g" }
  ],
  steps: ["Vejce rozšlehej a nalij na pánev.", "Přidej nakrájenou zeleninu a cottage.", "Pod pokličkou nech omeletu ztuhnout."]
},
{
  id: 1276,
  name: "Banán s jogurtem a skořicí",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 120, unit: "g" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Banán nakrájej na kolečka.", "Přidej jogurt a posyp skořicí."]
},
{
  id: 1277,
  name: "Kuřecí maso s kuskusem a cuketou",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "cuketa", amount: 70, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso a cuketu nakrájej.", "Opeč na pánvi a podávej s kuskusem."]
},
{
  id: 1278,
  name: "Bramborový salát s vejcem",
  category: "Studená večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 40, unit: "g" },
    { name: "okurka", amount: 40, unit: "g" }
  ],
  steps: ["Brambory uvař a nech vychladnout.", "Vejce uvař natvrdo.", "Vše nakrájej a promíchej s jogurtem a okurkou."]
},
{
  id: 1279,
  name: "Rychlá zeleninová polévka s těstovinami",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 60, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" },
    { name: "brambory", amount: 60, unit: "g" },
    { name: "těstoviny", amount: 30, unit: "g" }
  ],
  steps: ["Zeleninu a brambory nakrájej.", "Uvař ve vodě doměkka.", "Přidej těstoviny a vař podle návodu."]
},
{
  id: 1280,
  name: "Tvarohové řezy bez trouby",
  category: "Odpolední svačina",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "dětské piškoty", amount: 30, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "bílý jogurt", amount: 20, unit: "g" }
  ],
  steps: ["Piškoty vyskládej do misky.", "Tvaroh promíchej s jogurtem.", "Navrstvi tvaroh a banán a nech vychladit."]
},
{
  id: 1281,
  name: "Sýrová polenta s rajčaty",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "polenta", amount: 60, unit: "g" },
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" }
  ],
  steps: ["Polentu uvař v mléce.", "Vmíchej nastrouhaný sýr.", "Podávej s nakrájeným rajčetem."]
},
{
  id: 1282,
  name: "Jahodová ovesná kaše bez vaření",
  category: "Snídaně",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jemné ovesné vločky", amount: 40, unit: "g" },
    { name: "mléko", amount: 100, unit: "ml" },
    { name: "bílý jogurt", amount: 50, unit: "g" },
    { name: "jahody", amount: 60, unit: "g" }
  ],
  steps: ["Vločky zalij mlékem a nech změknout.", "Vmíchej jogurt a nakrájené jahody."]
},
{
  id: 1283,
  name: "Cottage s banánem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" }
  ],
  steps: ["Banán nakrájej na kolečka.", "Promíchej s cottage."]
},
{
  id: 1284,
  name: "Kuřecí maso s rajčatovou rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "rýže", amount: 80, unit: "g" },
    { name: "rajčatová passata", amount: 60, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč na pánvi.", "Přidej mrkev a passatu a krátce podus.", "Podávej s rýží."]
},
{
  id: 1285,
  name: "Chléb s tuňákovou pomazánkou",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "tuňák ve vlastní šťávě", amount: 60, unit: "g" },
    { name: "pomazánkové máslo", amount: 30, unit: "g" },
    { name: "kukuřice", amount: 20, unit: "g" }
  ],
  steps: ["Tuňáka slij a rozmělní vidličkou.", "Smíchej s pomazánkovým máslem a kukuřicí.", "Namaž na chléb."]
},
{
  id: 1286,
  name: "Těstoviny s hráškovým pestem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 100, unit: "g" },
    { name: "hrášek", amount: 70, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" },
    { name: "olivový olej", amount: 5, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Hrášek uvař a rozmixuj s olejem a sýrem.", "Promíchej s těstovinami."]
},
{
  id: 1287,
  name: "Jablečné tvarohové lívance",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 40, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s tvarohem, vejcem a moukou.", "Opeč malé lívance na pánvi."]
},
{
  id: 1288,
  name: "Rajčatový salát s mozzarellou",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "mozzarella", amount: 60, unit: "g" },
    { name: "bazalka", amount: 2, unit: "g" }
  ],
  steps: ["Rajče a mozzarellu nakrájej.", "Přidej bazalku a lehce osol."]
},
{
  id: 1289,
  name: "Bramborové noky se špenátem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "špenát", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "česnek", amount: 1, unit: "stroužek" }
  ],
  steps: ["Noky uvař podle návodu.", "Špenát prohřej s česnekem.", "Přidej smetanu a promíchej s noky."]
},
{
  id: 1290,
  name: "Jogurtová miska s hruškou",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "hruška", amount: 1, unit: "ks" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Hrušku nakrájej na malé kousky.", "Vmíchej do jogurtu a podle chuti oslaď."]
},
{
  id: 1291,
  name: "Kuřecí rizoto s brokolicí",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "kuřecí prsa", amount: 100, unit: "g" },
    { name: "brokolice", amount: 80, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč a brokolici uvař doměkka.", "Promíchej s rýží a posyp sýrem."]
},
{
  id: 1292,
  name: "Zeleninová pomazánka s cottage",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "okurka", amount: 30, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Mrkev nastrouhej a okurku nakrájej najemno.", "Smíchej s cottage.", "Podávej s chlebem."]
},
{
  id: 1293,
  name: "Smažená rýže se šunkou a vejcem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "šunka", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Rýži uvař a nech chvíli vychladnout.", "Na pánvi opeč šunku a hrášek.", "Přidej vejce, míchej do ztuhnutí a vmíchej rýži."]
},
{
  id: 1294,
  name: "Banánový pudink s tvarohem",
  category: "Odpolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "vanilkový pudinkový prášek", amount: 15, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "měkký tvaroh", amount: 50, unit: "g" }
  ],
  steps: ["Z mléka a pudinkového prášku uvař pudink.", "Nech trochu vychladnout.", "Vmíchej tvaroh a přidej nakrájený banán."]
},
{
  id: 1295,
  name: "Tortilla s kuřecím masem a sýrem",
  category: "Studená večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "kuřecí prsa", amount: 80, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "rajče", amount: 30, unit: "g" }
  ],
  steps: ["Kuřecí maso opeč a nech vychladnout.", "Tortillu naplň masem, sýrem a rajčetem.", "Zaviň a podávej."]
},
{
  id: 1296,
  name: "Cuketová polévka se sýrem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "cuketa", amount: 150, unit: "g" },
    { name: "brambory", amount: 60, unit: "g" },
    { name: "tavený sýr", amount: 30, unit: "g" },
    { name: "mléko", amount: 30, unit: "ml" }
  ],
  steps: ["Cuketu a brambory nakrájej a uvař doměkka.", "Rozmixuj.", "Přidej tavený sýr a mléko a krátce prohřej."]
},
{
  id: 1297,
  name: "Palačinky s tvarohovou náplní",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "hladká mouka", amount: 60, unit: "g" },
    { name: "mléko", amount: 100, unit: "ml" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "měkký tvaroh", amount: 80, unit: "g" }
  ],
  steps: ["Z mouky, mléka a vejce připrav těsto.", "Na pánvi usmaž palačinky.", "Naplň je tvarohem a zaroluj."]
},
{
  id: 1298,
  name: "Křupavý toast s cottage a šunkou",
  category: "Dopolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "cottage", amount: 50, unit: "g" },
    { name: "šunka", amount: 40, unit: "g" }
  ],
  steps: ["Chléb potřete cottage.", "Přidej šunku a přiklop druhým plátkem.", "Zapeč v toustovači."]
},
{
  id: 1299,
  name: "Zeleninové těstoviny s tvarohem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "měkký tvaroh", amount: 60, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Mrkev a hrášek uvař doměkka.", "Vmíchej tvaroh a promíchej s těstovinami."]
},
{
  id: 1300,
  name: "Bramborové placky s cottage dipem",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 220, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 30, unit: "g" },
    { name: "cottage", amount: 70, unit: "g" },
    { name: "bílý jogurt", amount: 20, unit: "g" }
  ],
  steps: ["Brambory nastrouhej a smíchej s vejcem a moukou.", "Na pánvi opeč malé placky.", "Cottage promíchej s jogurtem a podávej jako dip."]
}
,
{
  id: 1301,
  name: "Jablečné lívance se skořicí",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 60, unit: "g" },
    { name: "mléko", amount: 50, unit: "ml" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s vejcem, moukou, mlékem a skořicí.", "Na pánvi opeč malé lívance."]
},
{
  id: 1302,
  name: "Toast s míchanými vejci",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Vejce rozšlehej.", "Na másle je připrav jako míchaná.", "Podávej s opečeným toastem."]
},
{
  id: 1303,
  name: "Tvarohový krém s borůvkami",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "borůvky", amount: 60, unit: "g" },
    { name: "bílý jogurt", amount: 30, unit: "g" }
  ],
  steps: ["Tvaroh promíchej s jogurtem.", "Přidej omyté borůvky."]
},
{
  id: 1304,
  name: "Kuřecí maso s rajčatovou omáčkou a těstovinami",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej passatu a krátce provař.", "Podávej s těstovinami a sýrem."]
},
{
  id: 1305,
  name: "Rýžový nákyp s jablkem na pánvi",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 70, unit: "g" },
    { name: "mléko", amount: 150, unit: "ml" },
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Rýži uvař v mléce doměkka.", "Vmíchej vejce a nastrouhané jablko.", "Směs prohřej na pánvi pod pokličkou, až vejce ztuhne."]
},
{
  id: 1306,
  name: "Banánový jogurt s kakaem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "banán", amount: 1, unit: "ks" },
    { name: "kakao", amount: 4, unit: "g" }
  ],
  steps: ["Banán nakrájej nebo rozmačkej.", "Smíchej s jogurtem a kakaem."]
},
{
  id: 1307,
  name: "Chléb s vajíčkovou pomazánkou",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "pomazánkové máslo", amount: 30, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nasekej.", "Promíchej s pomazánkovým máslem a pažitkou.", "Namaž na chléb."]
},
{
  id: 1308,
  name: "Brokolice s bramborami a sýrem",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "brokolice", amount: 120, unit: "g" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory a brokolici uvař doměkka.", "Dej na talíř a přidej máslo.", "Posyp nastrouhaným sýrem."]
},
{
  id: 1309,
  name: "Kakaové palačinky s tvarohem",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "hladká mouka", amount: 55, unit: "g" },
    { name: "mléko", amount: 100, unit: "ml" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "kakao", amount: 5, unit: "g" },
    { name: "měkký tvaroh", amount: 60, unit: "g" }
  ],
  steps: ["Mouku, mléko, vejce a kakao rozmíchej.", "Usmaž tenké palačinky.", "Naplň tvarohem."]
},
{
  id: 1310,
  name: "Hruška s cottage sýrem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "hruška", amount: 1, unit: "ks" },
    { name: "cottage", amount: 100, unit: "g" }
  ],
  steps: ["Hrušku omyj a nakrájej.", "Podávej s cottage sýrem."]
},
{
  id: 1311,
  name: "Krůtí nudličky s kuskusem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 120, unit: "g" },
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "cuketa", amount: 60, unit: "g" },
    { name: "olej", amount: 5, unit: "ml" }
  ],
  steps: ["Kuskus zalij vroucí vodou.", "Krůtí maso a cuketu nakrájej.", "Opeč na pánvi a podávej s kuskusem."]
},
{
  id: 1312,
  name: "Zeleninové bramboráčky",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 180, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 25, unit: "g" }
  ],
  steps: ["Brambory a mrkev nastrouhej.", "Přidej vejce a mouku.", "Tvoř malé placičky a opeč na pánvi."]
},
{
  id: 1313,
  name: "Jahodový tvarohový pohár",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "jahody", amount: 80, unit: "g" },
    { name: "dětské piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Jahody nakrájej.", "Vrstvi s tvarohem a rozdrcenými piškoty."]
},
{
  id: 1314,
  name: "Tortilla s vajíčkem a sýrem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "salát", amount: 20, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nakrájej.", "Polož na tortillu, přidej sýr a salát.", "Zaviň a podávej."]
},
{
  id: 1315,
  name: "Rýže s cuketou a sýrem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "cuketa", amount: 100, unit: "g" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Cuketu nakrájej a podus na másle.", "Promíchej s rýží a sýrem."]
},
{
  id: 1316,
  name: "Jogurt s meruňkami a piškoty",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "meruňky", amount: 70, unit: "g" },
    { name: "dětské piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Meruňky nakrájej.", "Promíchej s jogurtem a rozdrcenými piškoty."]
},
{
  id: 1317,
  name: "Špagety s mletým kuřecím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "špagety", amount: 90, unit: "g" },
    { name: "mleté kuřecí maso", amount: 120, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "cibule", amount: 25, unit: "g" }
  ],
  steps: ["Špagety uvař.", "Cibuli opeč, přidej maso a důkladně propeč.", "Přilij passatu a krátce povař.", "Podávej se špagetami."]
},
{
  id: 1318,
  name: "Sýrová pomazánka s mrkví",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "eidam", amount: 40, unit: "g" },
    { name: "pomazánkové máslo", amount: 40, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Sýr a mrkev nastrouhej.", "Promíchej s pomazánkovým máslem.", "Namaž na chléb."]
},
{
  id: 1319,
  name: "Kuřecí maso s bramborovými noky",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Noky uvař.", "Kuřecí maso opeč na pánvi.", "Přidej smetanu a sýr.", "Promíchej s noky."]
},
{
  id: 1320,
  name: "Banánový koktejl s jahodami",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "jahody", amount: 70, unit: "g" },
    { name: "mléko", amount: 180, unit: "ml" }
  ],
  steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj dohladka."]
},
{
  id: 1321,
  name: "Tvarohové knedlíčky s borůvkami",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "dětská krupička", amount: 45, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "borůvky", amount: 70, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Tvaroh smíchej s krupičkou a vejcem.", "Vytvaruj knedlíčky a uvař je, dokud nevyplavou.", "Podávej s borůvkami a máslem."]
},
{
  id: 1322,
  name: "Zeleninový salát s vejcem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "okurka", amount: 60, unit: "g" },
    { name: "salát", amount: 30, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo.", "Zeleninu nakrájej.", "Vše promíchej a podávej."]
},
{
  id: 1323,
  name: "Krémové těstoviny s hráškem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "hrášek", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Hrášek krátce povař.", "Přidej smetanu a sýr.", "Promíchej s těstovinami."]
},
{
  id: 1324,
  name: "Jablečný tvaroh s medem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Promíchej s tvarohem a medem."]
},
{
  id: 1325,
  name: "Kuřecí placičky se sýrem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "hladká mouka", amount: 20, unit: "g" }
  ],
  steps: ["Maso nakrájej nadrobno.", "Přidej nastrouhaný sýr, vejce a mouku.", "Lžící tvoř placičky a opeč je důkladně na pánvi."]
},
{
  id: 1326,
  name: "Toast s mozzarellou a rajčetem",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "mozzarella", amount: 50, unit: "g" },
    { name: "rajče", amount: 0.5, unit: "ks" }
  ],
  steps: ["Na toast polož mozzarellu a rajče.", "Zapeč v toustovači."]
},
{
  id: 1327,
  name: "Mrkvový salát s pomerančem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 70, unit: "g" },
    { name: "pomeranč", amount: 0.5, unit: "ks" },
    { name: "bílý jogurt", amount: 30, unit: "g" }
  ],
  steps: ["Mrkev nastrouhej.", "Pomeranč oloupej a nakrájej.", "Promíchej s jogurtem."]
},
{
  id: 1328,
  name: "Rýžové nudle se zeleninou a vejcem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "rýžové nudle", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "paprika", amount: 40, unit: "g" }
  ],
  steps: ["Nudle připrav podle návodu.", "Zeleninu nakrájej a opeč.", "Přidej vejce a míchej do ztuhnutí.", "Vmíchej nudle."]
},
{
  id: 1329,
  name: "Chléb s tuňákem a cottage",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "tuňák ve vlastní šťávě", amount: 60, unit: "g" },
    { name: "cottage", amount: 50, unit: "g" },
    { name: "okurka", amount: 30, unit: "g" }
  ],
  steps: ["Tuňáka slij.", "Promíchej s cottage.", "Podávej na chlebu s okurkou."]
},
{
  id: 1330,
  name: "Bramborové noky s rajčaty a sýrem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "mozzarella", amount: 50, unit: "g" }
  ],
  steps: ["Noky uvař.", "Passatu prohřej v kastrůlku.", "Přidej noky a mozzarellu."]
},
{
  id: 1331,
  name: "Krupicová kaše s jablkem",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 250, unit: "ml" },
    { name: "dětská krupička", amount: 35, unit: "g" },
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mléko zahřej a vmíchej krupičku.", "Vař do zhoustnutí.", "Přidej nastrouhané jablko a máslo."]
},
{
  id: 1332,
  name: "Cottage s paprikou a krekry",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "paprika", amount: 60, unit: "g" },
    { name: "krekry", amount: 20, unit: "g" }
  ],
  steps: ["Papriku nakrájej na proužky.", "Podávej s cottage a krekry."]
},
{
  id: 1333,
  name: "Kuřecí maso s hráškovou omáčkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "hrášek", amount: 100, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" },
    { name: "rýže", amount: 70, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč.", "Hrášek uvař a rozmixuj se smetanou.", "Podávej s masem a rýží."]
},
{
  id: 1334,
  name: "Tvarohová pomazánka s vejcem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 70, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "pažitka", amount: 5, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nasekej.", "Smíchej s tvarohem a pažitkou.", "Namaž na chléb."]
},
{
  id: 1335,
  name: "Zeleninová pánev s kuskusem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "cuketa", amount: 60, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" }
  ],
  steps: ["Kuskus zalij vroucí vodou.", "Zeleninu nakrájej a opeč na pánvi.", "Promíchej s kuskusem."]
},
{
  id: 1336,
  name: "Banánové tvarohové kuličky",
  category: "Odpolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "dětské piškoty", amount: 30, unit: "g" }
  ],
  steps: ["Banán rozmačkej a smíchej s tvarohem.", "Přidej rozdrcené piškoty.", "Vytvaruj malé kuličky a nech vychladit."]
},
{
  id: 1337,
  name: "Těstoviny s kuřecím masem a kukuřicí",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "kukuřice", amount: 50, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso opeč.", "Přidej kukuřici a smetanu.", "Promíchej s těstovinami."]
},
{
  id: 1338,
  name: "Zeleninový chléb s cottage",
  category: "Snídaně",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "rajče", amount: 0.5, unit: "ks" },
    { name: "okurka", amount: 30, unit: "g" }
  ],
  steps: ["Cottage rozetři na chléb.", "Přidej nakrájené rajče a okurku."]
},
{
  id: 1339,
  name: "Jahodový jogurtový koktejl",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jahody", amount: 100, unit: "g" },
    { name: "bílý jogurt", amount: 100, unit: "g" },
    { name: "mléko", amount: 80, unit: "ml" }
  ],
  steps: ["Všechny suroviny vlož do mixéru.", "Rozmixuj dohladka."]
},
{
  id: 1340,
  name: "Zapečené brambory se šunkou na pánvi",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 200, unit: "g" },
    { name: "šunka", amount: 50, unit: "g" },
    { name: "eidam", amount: 35, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Na pánvi je prohřej se šunkou.", "Posyp sýrem a přikryj, aby se rozpustil."]
},
{
  id: 1341,
  name: "Tvarohové palačinky s meruňkami",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "hladká mouka", amount: 50, unit: "g" },
    { name: "mléko", amount: 100, unit: "ml" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "měkký tvaroh", amount: 60, unit: "g" },
    { name: "meruňky", amount: 50, unit: "g" }
  ],
  steps: ["Z mouky, mléka a vejce připrav těsto.", "Usmaž palačinky.", "Naplň tvarohem a přidej meruňky."]
},
{
  id: 1342,
  name: "Okurka s jogurtovým dipem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "okurka", amount: 120, unit: "g" },
    { name: "bílý jogurt", amount: 60, unit: "g" },
    { name: "kopr", amount: 2, unit: "g" }
  ],
  steps: ["Okurku nakrájej na hranolky.", "Jogurt promíchej s koprem.", "Podávej jako dip."]
},
{
  id: 1343,
  name: "Kuřecí maso s jemnou sýrovou omáčkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 130, unit: "g" },
    { name: "rýže", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "eidam", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso opeč na pánvi.", "Smetanu zahřej se sýrem.", "Podávej s rýží a omáčkou."]
},
{
  id: 1344,
  name: "Tortilla s cottage a kukuřicí",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" },
    { name: "salát", amount: 20, unit: "g" }
  ],
  steps: ["Tortillu potřete cottage.", "Přidej kukuřici a salát.", "Zaviň."]
},
{
  id: 1345,
  name: "Mrkvová polévka s rýží",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mrkev", amount: 120, unit: "g" },
    { name: "rýže", amount: 35, unit: "g" },
    { name: "brambory", amount: 50, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Mrkev a brambory nakrájej a uvař.", "Přidej rýži a vař doměkka.", "Vmíchej máslo."]
},
{
  id: 1346,
  name: "Jogurt s banánem a piškoty",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "dětské piškoty", amount: 20, unit: "g" }
  ],
  steps: ["Banán nakrájej.", "Smíchej s jogurtem a rozdrcenými piškoty."]
},
{
  id: 1347,
  name: "Těstoviny s rajčaty a cottage",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "bazalka", amount: 2, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Rajče nakrájej a krátce prohřej.", "Vmíchej cottage a bazalku.", "Promíchej s těstovinami."]
},
{
  id: 1348,
  name: "Vaječné tousty s rajčetem",
  category: "Teplá večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "rajče", amount: 0.5, unit: "ks" }
  ],
  steps: ["Vejce připrav jako míchaná.", "Podávej na opečeném toastu s rajčetem."]
},
{
  id: 1349,
  name: "Tvaroh s broskví a skořicí",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "broskev", amount: 1, unit: "ks" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Broskev nakrájej.", "Promíchej s tvarohem a skořicí."]
},
{
  id: 1350,
  name: "Kuřecí karbanátky s kuskusem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "mleté kuřecí maso", amount: 130, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 20, unit: "g" },
    { name: "kuskus", amount: 70, unit: "g" }
  ],
  steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj malé karbanátky a důkladně opeč.", "Kuskus zalij vroucí vodou a podávej."]
},
{
  id: 1351,
  name: "Sýrová míchaná vejce",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "eidam", amount: 25, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" },
    { name: "chléb", amount: 60, unit: "g" }
  ],
  steps: ["Vejce rozšlehej.", "Připrav na másle a vmíchej sýr.", "Podávej s chlebem."]
},
{
  id: 1352,
  name: "Jahody s tvarohem a jogurtem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jahody", amount: 80, unit: "g" },
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "bílý jogurt", amount: 40, unit: "g" }
  ],
  steps: ["Jahody nakrájej.", "Tvaroh rozmíchej s jogurtem.", "Přidej jahody."]
},
{
  id: 1353,
  name: "Rýžové rizoto s krůtím masem",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "krůtí prsa", amount: 120, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Krůtí maso nakrájej a opeč.", "Přidej mrkev a hrášek a krátce podus.", "Promíchej s rýží."]
},
{
  id: 1354,
  name: "Chléb s cottage a pažitkou",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "cottage", amount: 100, unit: "g" },
    { name: "pažitka", amount: 5, unit: "g" }
  ],
  steps: ["Cottage promíchej s pažitkou.", "Namaž na chléb."]
},
{
  id: 1355,
  name: "Brokolicová omeleta",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "brokolice", amount: 70, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Brokolici krátce uvař a nasekej.", "Vejce rozšlehej a nalij na pánev.", "Přidej brokolici a sýr a nech ztuhnout."]
},
{
  id: 1356,
  name: "Domácí pudink s jahodami",
  category: "Odpolední svačina",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "mléko", amount: 200, unit: "ml" },
    { name: "vanilkový pudinkový prášek", amount: 15, unit: "g" },
    { name: "jahody", amount: 60, unit: "g" }
  ],
  steps: ["Z mléka a pudinkového prášku uvař pudink.", "Nech mírně vychladnout a přidej jahody."]
},
{
  id: 1357,
  name: "Těstoviny s krůtím masem a špenátem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "špenát", amount: 60, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Krůtí maso opeč.", "Přidej špenát a smetanu.", "Krátce provař a promíchej s těstovinami."]
},
{
  id: 1358,
  name: "Tortilla se sýrem a rajčetem",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "rajče", amount: 0.5, unit: "ks" },
    { name: "salát", amount: 15, unit: "g" }
  ],
  steps: ["Tortillu naplň sýrem, rajčetem a salátem.", "Zaviň a podávej."]
},
{
  id: 1359,
  name: "Bramborová kaše s hráškem a sýrem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 200, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "hrášek", amount: 50, unit: "g" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Brambory uvař a rozmačkej s mlékem.", "Hrášek uvař doměkka.", "Vmíchej hrášek a posyp sýrem."]
},
{
  id: 1360,
  name: "Hruškový jogurtový koktejl",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "hruška", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 100, unit: "g" },
    { name: "mléko", amount: 80, unit: "ml" }
  ],
  steps: ["Hrušku oloupej a nakrájej.", "Rozmixuj s jogurtem a mlékem."]
},
{
  id: 1361,
  name: "Kuřecí nudličky s rajčaty a rýží",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "rýže", amount: 80, unit: "g" },
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "cibule", amount: 20, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč s cibulí.", "Přidej rajče a krátce podus.", "Podávej s rýží."]
},
{
  id: 1362,
  name: "Tvarohová pomazánka s kukuřicí",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 80, unit: "g" },
    { name: "kukuřice", amount: 40, unit: "g" },
    { name: "pomazánkové máslo", amount: 20, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Tvaroh promíchej s pomazánkovým máslem.", "Přidej kukuřici.", "Namaž na chléb."]
},
{
  id: 1363,
  name: "Zeleninové nudle s vejcem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "nudle", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "cuketa", amount: 40, unit: "g" }
  ],
  steps: ["Nudle uvař.", "Zeleninu nakrájej a opeč na pánvi.", "Přidej vejce a míchej do ztuhnutí.", "Vmíchej nudle."]
},
{
  id: 1364,
  name: "Tvarohový krém s kakaem a banánem",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "kakao", amount: 5, unit: "g" }
  ],
  steps: ["Banán rozmačkej.", "Smíchej s tvarohem a kakaem."]
},
{
  id: 1365,
  name: "Krůtí karbanátky s bramborami",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "mleté krůtí maso", amount: 130, unit: "g" },
    { name: "vejce", amount: 0.5, unit: "ks" },
    { name: "strouhanka", amount: 20, unit: "g" },
    { name: "brambory", amount: 180, unit: "g" }
  ],
  steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj karbanátky a důkladně opeč.", "Brambory uvař a podávej jako přílohu."]
},
{
  id: 1366,
  name: "Zapečený toast s cottage",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "cottage", amount: 60, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Na toast rozetři cottage.", "Posyp sýrem a přiklop druhým plátkem.", "Zapeč v toustovači."]
},
{
  id: 1367,
  name: "Ovocný salát s jogurtem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "hruška", amount: 0.5, unit: "ks" },
    { name: "bílý jogurt", amount: 80, unit: "g" }
  ],
  steps: ["Ovoce nakrájej na malé kousky.", "Promíchej s jogurtem."]
},
{
  id: 1368,
  name: "Těstoviny s rajčaty a kuřecím masem",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "rajčata", amount: 100, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso opeč na pánvi.", "Přidej rajčata a krátce podus.", "Promíchej s těstovinami a posyp sýrem."]
},
{
  id: 1369,
  name: "Chléb s šunkovou pěnou",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "šunka", amount: 60, unit: "g" },
    { name: "pomazánkové máslo", amount: 40, unit: "g" },
    { name: "bílý jogurt", amount: 15, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Šunku rozmixuj s pomazánkovým máslem a jogurtem.", "Namaž na chléb."]
},
{
  id: 1370,
  name: "Bramborové noky s brokolicí",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bramborové noky", amount: 180, unit: "g" },
    { name: "brokolice", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Noky uvař.", "Brokolici krátce povař.", "Přidej smetanu a sýr.", "Promíchej s noky."]
},
{
  id: 1371,
  name: "Banánové lívance s jogurtem",
  category: "Snídaně",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 1, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 40, unit: "g" },
    { name: "bílý jogurt", amount: 40, unit: "g" }
  ],
  steps: ["Banán rozmačkej a smíchej s vejcem a moukou.", "Opeč malé lívance na pánvi.", "Podávej s jogurtem."]
},
{
  id: 1372,
  name: "Cottage s jablkem a skořicí",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "skořice", amount: 1, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Promíchej s cottage a skořicí."]
},
{
  id: 1373,
  name: "Kuřecí maso se zeleninovým kuskusem",
  category: "Oběd",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "mrkev", amount: 40, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" }
  ],
  steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso opeč.", "Zeleninu krátce podus.", "Podávej společně."]
},
{
  id: 1374,
  name: "Rajčatová pomazánka s cottage",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "cottage", amount: 100, unit: "g" },
    { name: "rajče", amount: 0.5, unit: "ks" },
    { name: "bazalka", amount: 2, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Rajče nakrájej najemno.", "Promíchej s cottage a bazalkou.", "Podávej s chlebem."]
},
{
  id: 1375,
  name: "Bramborová polévka s hráškem",
  category: "Teplá večeře",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 120, unit: "g" },
    { name: "hrášek", amount: 60, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "mléko", amount: 30, unit: "ml" }
  ],
  steps: ["Brambory a mrkev nakrájej a uvař.", "Přidej hrášek a dovař.", "Část zeleniny rozmačkej a vmíchej mléko."]
},
{
  id: 1376,
  name: "Jogurt s broskví a kokosem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "broskev", amount: 1, unit: "ks" },
    { name: "strouhaný kokos", amount: 5, unit: "g" }
  ],
  steps: ["Broskev nakrájej.", "Přidej jogurt a posyp kokosem."]
},
{
  id: 1377,
  name: "Krůtí maso na smetaně s rýží",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "krůtí prsa", amount: 120, unit: "g" },
    { name: "rýže", amount: 80, unit: "g" },
    { name: "smetana na vaření", amount: 50, unit: "ml" },
    { name: "cibule", amount: 20, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Cibuli opeč a přidej nakrájené krůtí maso.", "Podlij vodou a duste doměkka.", "Přidej smetanu a podávej s rýží."]
},
{
  id: 1378,
  name: "Vajíčkový salát s cottage",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cottage", amount: 60, unit: "g" },
    { name: "okurka", amount: 40, unit: "g" },
    { name: "chléb", amount: 80, unit: "g" }
  ],
  steps: ["Vejce uvař natvrdo a nakrájej.", "Promíchej s cottage a okurkou.", "Podávej s chlebem."]
},
{
  id: 1379,
  name: "Zeleninová omeleta se sýrem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "paprika", amount: 40, unit: "g" },
    { name: "cuketa", amount: 40, unit: "g" },
    { name: "eidam", amount: 25, unit: "g" }
  ],
  steps: ["Zeleninu nakrájej a krátce opeč.", "Vejce rozšlehej a nalij na pánev.", "Přidej sýr a nech omeletu ztuhnout."]
},
{
  id: 1380,
  name: "Tvarohový dezert s malinami",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 120, unit: "g" },
    { name: "maliny", amount: 60, unit: "g" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Maliny rozmačkej.", "Promíchej s tvarohem a medem."]
},
{
  id: 1381,
  name: "Těstoviny s krůtím masem a rajčaty",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "krůtí prsa", amount: 110, unit: "g" },
    { name: "rajčatová passata", amount: 100, unit: "g" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Krůtí maso opeč na pánvi.", "Přidej passatu a krátce povař.", "Podávej s těstovinami a sýrem."]
},
{
  id: 1382,
  name: "Chléb s avokádem a vejcem",
  category: "Snídaně",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "chléb", amount: 100, unit: "g" },
    { name: "avokádo", amount: 0.5, unit: "ks" },
    { name: "vejce", amount: 1, unit: "ks" }
  ],
  steps: ["Vejce uvař nebo připrav na pánvi.", "Avokádo rozmačkej a namaž na chléb.", "Přidej vejce."]
},
{
  id: 1383,
  name: "Jablko s jogurtovým dipem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "jablko", amount: 1, unit: "ks" },
    { name: "bílý jogurt", amount: 80, unit: "g" },
    { name: "med", amount: 5, unit: "g" }
  ],
  steps: ["Jablko nakrájej na měsíčky.", "Jogurt promíchej s medem a použij jako dip."]
},
{
  id: 1384,
  name: "Kuřecí maso s bramborami a mrkví",
  category: "Oběd",
  time: 30,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 120, unit: "g" },
    { name: "brambory", amount: 180, unit: "g" },
    { name: "mrkev", amount: 70, unit: "g" },
    { name: "máslo", amount: 5, unit: "g" }
  ],
  steps: ["Brambory a mrkev uvař doměkka.", "Kuřecí maso opeč na pánvi.", "Zeleninu podávej s máslem jako přílohu."]
},
{
  id: 1385,
  name: "Sýrový kuskus se špenátem",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "kuskus", amount: 80, unit: "g" },
    { name: "špenát", amount: 60, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "smetana na vaření", amount: 30, unit: "ml" }
  ],
  steps: ["Kuskus zalij vroucí vodou.", "Špenát prohřej se smetanou.", "Vmíchej sýr a kuskus."]
},
{
  id: 1386,
  name: "Banán s tvarohem a piškoty",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "dětské piškoty", amount: 15, unit: "g" }
  ],
  steps: ["Banán nakrájej.", "Podávej s tvarohem a piškoty."]
},
{
  id: 1387,
  name: "Těstovinový salát s kuřecím masem",
  category: "Studená večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 70, unit: "g" },
    { name: "kuřecí prsa", amount: 80, unit: "g" },
    { name: "okurka", amount: 40, unit: "g" },
    { name: "bílý jogurt", amount: 40, unit: "g" }
  ],
  steps: ["Těstoviny uvař a nech vychladnout.", "Kuřecí maso opeč a nakrájej.", "Přidej okurku a jogurt a promíchej."]
},
{
  id: 1388,
  name: "Rýže s vejcem a kukuřicí",
  category: "Teplá večeře",
  time: 15,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "kukuřice", amount: 50, unit: "g" },
    { name: "hrášek", amount: 30, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Na pánvi prohřej kukuřici a hrášek.", "Přidej vejce a míchej do ztuhnutí.", "Vmíchej rýži."]
},
{
  id: 1389,
  name: "Rajčatová pomazánka se sýrem",
  category: "Studená večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "rajče", amount: 1, unit: "ks" },
    { name: "eidam", amount: 40, unit: "g" },
    { name: "pomazánkové máslo", amount: 30, unit: "g" },
    { name: "chléb", amount: 100, unit: "g" }
  ],
  steps: ["Rajče nakrájej najemno a sýr nastrouhej.", "Promíchej s pomazánkovým máslem.", "Namaž na chléb."]
},
{
  id: 1390,
  name: "Jemná zeleninová rýže s mozzarellou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "rýže", amount: 80, unit: "g" },
    { name: "mrkev", amount: 50, unit: "g" },
    { name: "hrášek", amount: 40, unit: "g" },
    { name: "mozzarella", amount: 50, unit: "g" }
  ],
  steps: ["Rýži uvař.", "Mrkev a hrášek podus doměkka.", "Promíchej s rýží a přidej mozzarellu."]
},
{
  id: 1391,
  name: "Jogurtové lívance s borůvkami",
  category: "Snídaně",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 80, unit: "g" },
    { name: "vejce", amount: 1, unit: "ks" },
    { name: "hladká mouka", amount: 50, unit: "g" },
    { name: "borůvky", amount: 50, unit: "g" }
  ],
  steps: ["Jogurt smíchej s vejcem a moukou.", "Na pánvi opeč malé lívance.", "Podávej s borůvkami."]
},
{
  id: 1392,
  name: "Okurkový salát s cottage a koprem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "okurka", amount: 100, unit: "g" },
    { name: "cottage", amount: 80, unit: "g" },
    { name: "kopr", amount: 2, unit: "g" }
  ],
  steps: ["Okurku nakrájej.", "Promíchej s cottage a koprem."]
},
{
  id: 1393,
  name: "Kuřecí maso s těstovinami a brokolicí",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "kuřecí prsa", amount: 110, unit: "g" },
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "brokolice", amount: 70, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" }
  ],
  steps: ["Těstoviny uvař.", "Kuřecí maso opeč.", "Brokolici krátce povař.", "Přidej smetanu a vše promíchej."]
},
{
  id: 1394,
  name: "Bramborová omeleta s cottage",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 150, unit: "g" },
    { name: "vejce", amount: 2, unit: "ks" },
    { name: "cottage", amount: 40, unit: "g" }
  ],
  steps: ["Brambory uvař a nakrájej.", "Na pánvi je zalij rozšlehanými vejci.", "Přidej cottage a nech omeletu ztuhnout."]
},
{
  id: 1395,
  name: "Tvaroh s jablkem a piškoty",
  category: "Odpolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "měkký tvaroh", amount: 100, unit: "g" },
    { name: "jablko", amount: 0.5, unit: "ks" },
    { name: "dětské piškoty", amount: 20, unit: "g" }
  ],
  steps: ["Jablko nastrouhej.", "Smíchej s tvarohem a podávej s piškoty."]
},
{
  id: 1396,
  name: "Tortilla s krůtí šunkou a sýrem",
  category: "Studená večeře",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "tortilla", amount: 1, unit: "ks" },
    { name: "krůtí šunka", amount: 50, unit: "g" },
    { name: "eidam", amount: 30, unit: "g" },
    { name: "salát", amount: 20, unit: "g" }
  ],
  steps: ["Tortillu naplň šunkou, sýrem a salátem.", "Zaviň a podávej."]
},
{
  id: 1397,
  name: "Mrkvovo-bramborová kaše s vejcem",
  category: "Teplá večeře",
  time: 20,
  servings: 1,
  ingredients: [
    { name: "brambory", amount: 160, unit: "g" },
    { name: "mrkev", amount: 80, unit: "g" },
    { name: "mléko", amount: 40, unit: "ml" },
    { name: "vejce", amount: 1, unit: "ks" }
  ],
  steps: ["Brambory a mrkev uvař doměkka.", "Rozmačkej s mlékem.", "Podávej s vejcem uvařeným natvrdo."]
},
{
  id: 1398,
  name: "Kakaový jogurt s banánem",
  category: "Dopolední svačina",
  time: 5,
  servings: 1,
  ingredients: [
    { name: "bílý jogurt", amount: 150, unit: "g" },
    { name: "banán", amount: 0.5, unit: "ks" },
    { name: "kakao", amount: 4, unit: "g" }
  ],
  steps: ["Banán rozmačkej.", "Promíchej s jogurtem a kakaem."]
},
{
  id: 1399,
  name: "Těstoviny s jemnou mrkvovou omáčkou",
  category: "Oběd",
  time: 25,
  servings: 1,
  ingredients: [
    { name: "těstoviny", amount: 90, unit: "g" },
    { name: "mrkev", amount: 120, unit: "g" },
    { name: "smetana na vaření", amount: 40, unit: "ml" },
    { name: "eidam", amount: 20, unit: "g" }
  ],
  steps: ["Těstoviny uvař.", "Mrkev uvař doměkka a rozmixuj se smetanou.", "Vmíchej sýr a promíchej s těstovinami."]
},
{
  id: 1400,
  name: "Toust s kuřecí šunkou a mozzarellou",
  category: "Teplá večeře",
  time: 10,
  servings: 1,
  ingredients: [
    { name: "toastový chléb", amount: 2, unit: "plátky" },
    { name: "kuřecí šunka", amount: 40, unit: "g" },
    { name: "mozzarella", amount: 40, unit: "g" }
  ],
  steps: ["Mezi plátky chleba vlož šunku a mozzarellu.", "Zapeč v toustovači dozlatova."]
}  
,
  { id: 1301, name: "Jogurtová miska s banánem a kokosem", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 150, unit: "g" }, { name: "banán", amount: 1, unit: "ks" }, { name: "kokos", amount: 10, unit: "g" }], steps: ["Banán nakrájej na kolečka.", "Smíchej s jogurtem a posyp kokosem."] },
  { id: 1302, name: "Vaječná tortilla se sýrem", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Vejce rozmíchej a usmaž na pánvi.", "Přidej sýr, vlož do tortilly a zabal."] },
  { id: 1303, name: "Tvaroh s jablkem a skořicí", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 150, unit: "g" }, { name: "jablko", amount: 1, unit: "ks" }, { name: "skořice", amount: 1, unit: "g" }], steps: ["Jablko nastrouhej.", "Promíchej s tvarohem a skořicí."] },
  { id: 1304, name: "Slané tousty se šunkou", category: "Snídaně", time: 8, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "šunka", amount: 40, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Mezi chleby vlož šunku a sýr.", "Opeč v toastovači dozlatova."] },
  { id: 1305, name: "Banánové lívance bez cukru", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 50, unit: "g" }, { name: "mléko", amount: 30, unit: "ml" }], steps: ["Banán rozmačkej a smíchej s vejcem, moukou a mlékem.", "Na pánvi tvoř malé lívance a opeč z obou stran."] },
  { id: 1306, name: "Chléb s lučinou a rajčetem", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "chléb", amount: 100, unit: "g" }, { name: "lučina", amount: 40, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }], steps: ["Chléb namaž lučinou.", "Přidej nakrájené rajče."] },
  { id: 1307, name: "Jablečné palačinky", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "hladká mouka", amount: 60, unit: "g" }, { name: "mléko", amount: 100, unit: "ml" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "jablko", amount: 1, unit: "ks" }], steps: ["Z mouky, mléka a vejce připrav těsto.", "Vmíchej nastrouhané jablko a opeč palačinky."] },
  { id: 1308, name: "Cottage s pečivem a paprikou", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "cottage", amount: 150, unit: "g" }, { name: "rohlík", amount: 1, unit: "ks" }, { name: "paprika", amount: 0.5, unit: "ks" }], steps: ["Cottage dej do misky.", "Podávej s pečivem a nakrájenou paprikou."] },
  { id: 1309, name: "Teplý toast s mozzarellou", category: "Snídaně", time: 8, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "mozzarella", amount: 60, unit: "g" }, { name: "rajče", amount: 0.5, unit: "ks" }], steps: ["Na chléb polož mozzarellu a rajče.", "Opeč v toastovači, dokud se sýr nerozpustí."] },
  { id: 1310, name: "Tvarohová pomazánka s pažitkou", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "bílý jogurt", amount: 20, unit: "g" }, { name: "pažitka", amount: 5, unit: "g" }, { name: "chléb", amount: 80, unit: "g" }], steps: ["Tvaroh promíchej s jogurtem a pažitkou.", "Namaž na chléb."] },
  { id: 1311, name: "Rohlík s máslem a eidamem", category: "Snídaně", time: 3, servings: 1, ingredients: [{ name: "rohlík", amount: 2, unit: "ks" }, { name: "máslo", amount: 15, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }], steps: ["Rohlíky rozkroj.", "Namaž máslem a přidej plátky sýra."] },
  { id: 1312, name: "Krupicová kaše s kakaem", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "mléko", amount: 250, unit: "ml" }, { name: "dětská krupička", amount: 35, unit: "g" }, { name: "kakao", amount: 5, unit: "g" }, { name: "máslo", amount: 5, unit: "g" }], steps: ["Mléko zahřej a za stálého míchání přisyp krupičku.", "Vař do zhoustnutí a podávej s kakaem a máslem."] },
  { id: 1313, name: "Vajíčková pomazánka s jogurtem", category: "Snídaně", time: 12, servings: 1, ingredients: [{ name: "vejce", amount: 2, unit: "ks" }, { name: "bílý jogurt", amount: 30, unit: "g" }, { name: "hořčice", amount: 5, unit: "g" }, { name: "chléb", amount: 80, unit: "g" }], steps: ["Vejce uvař natvrdo a nasekej.", "Smíchej s jogurtem a hořčicí a namaž na chléb."] },
  { id: 1314, name: "Jogurt s piškoty a ovocem", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 150, unit: "g" }, { name: "dětské piškoty", amount: 30, unit: "g" }, { name: "jahody", amount: 50, unit: "g" }], steps: ["Jahody nakrájej.", "Do jogurtu vmíchej piškoty a přidej ovoce."] },
  { id: 1315, name: "Bramborová omeleta", category: "Snídaně", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 150, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "olej", amount: 5, unit: "ml" }], steps: ["Brambory uvař nebo použij zbylé vařené a nakrájej.", "Na pánvi je prohřej, zalij vejci a opeč omeletu."] },
  { id: 1316, name: "Tortilla s cottage a šunkou", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "cottage", amount: 80, unit: "g" }, { name: "šunka", amount: 40, unit: "g" }, { name: "salát", amount: 20, unit: "g" }], steps: ["Tortillu potřete cottage.", "Přidej šunku a salát, zabal a podávej."] },
  { id: 1317, name: "Pudink s banánem", category: "Snídaně", time: 12, servings: 1, ingredients: [{ name: "mléko", amount: 250, unit: "ml" }, { name: "vanilkový pudinkový prášek", amount: 20, unit: "g" }, { name: "banán", amount: 1, unit: "ks" }], steps: ["Pudink uvař podle návodu z mléka.", "Rozděl do misky a přidej nakrájený banán."] },
  { id: 1318, name: "Zapečený chléb s vejcem na pánvi", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "chléb", amount: 2, unit: "plátky" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Chléb namoč z jedné strany do rozšlehaného vejce.", "Opeč na pánvi, otoč, přidej sýr a nech rozpustit."] },
  { id: 1319, name: "Tvaroh s marmeládou a rohlíkem", category: "Snídaně", time: 3, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 150, unit: "g" }, { name: "marmeláda", amount: 20, unit: "g" }, { name: "rohlík", amount: 1, unit: "ks" }], steps: ["Tvaroh dej do misky a přidej marmeládu.", "Podávej s rohlíkem."] },
  { id: 1320, name: "Sýrová quesadilla", category: "Snídaně", time: 8, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "eidam", amount: 50, unit: "g" }, { name: "kukuřice", amount: 30, unit: "g" }], steps: ["Na polovinu tortilly dej sýr a kukuřici.", "Přehni a opeč nasucho z obou stran."] },

  { id: 1321, name: "Jablko s arašídovým máslem", category: "Dopolední svačina", time: 3, servings: 1, ingredients: [{ name: "jablko", amount: 1, unit: "ks" }, { name: "arašídové máslo", amount: 15, unit: "g" }], steps: ["Jablko nakrájej na měsíčky.", "Podávej s arašídovým máslem."] },
  { id: 1322, name: "Banánový tvarohový krém", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "banán", amount: 0.5, unit: "ks" }, { name: "med", amount: 5, unit: "g" }], steps: ["Banán rozmačkej.", "Smíchej s tvarohem a medem."] },
  { id: 1323, name: "Sýrové kostičky se zeleninou", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "eidam", amount: 40, unit: "g" }, { name: "okurka", amount: 80, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }], steps: ["Sýr nakrájej na kostičky.", "Zeleninu omyj, nakrájej a podávej společně."] },
  { id: 1324, name: "Jogurt s meruňkami", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 150, unit: "g" }, { name: "meruňky", amount: 80, unit: "g" }], steps: ["Meruňky vypeckuj a nakrájej.", "Vmíchej je do jogurtu."] },
  { id: 1325, name: "Šunkové jednohubky", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "rohlík", amount: 1, unit: "ks" }, { name: "šunka", amount: 40, unit: "g" }, { name: "lučina", amount: 25, unit: "g" }], steps: ["Rohlík nakrájej na kolečka.", "Namaž lučinou a ozdob šunkou."] },
  { id: 1326, name: "Domácí ovocný tvaroh", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 120, unit: "g" }, { name: "maliny", amount: 50, unit: "g" }, { name: "cukr", amount: 5, unit: "g" }], steps: ["Maliny rozmačkej vidličkou.", "Promíchej s tvarohem a případně trochou cukru."] },
  { id: 1327, name: "Okurkové chlebíčky s cottage", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "chléb", amount: 60, unit: "g" }, { name: "cottage", amount: 60, unit: "g" }, { name: "okurka", amount: 50, unit: "g" }], steps: ["Chléb potřete cottage.", "Přidej tenké plátky okurky."] },
  { id: 1328, name: "Kefírový banánový nápoj", category: "Dopolední svačina", time: 3, servings: 1, ingredients: [{ name: "kefír", amount: 200, unit: "ml" }, { name: "banán", amount: 1, unit: "ks" }], steps: ["Banán nakrájej.", "Rozmixuj ho s kefírem dohladka."] },
  { id: 1329, name: "Vejce s cherry rajčaty", category: "Dopolední svačina", time: 10, servings: 1, ingredients: [{ name: "vejce", amount: 1, unit: "ks" }, { name: "cherry rajčata", amount: 80, unit: "g" }, { name: "rohlík", amount: 1, unit: "ks" }], steps: ["Vejce uvař natvrdo.", "Podávej s rajčaty a rohlíkem."] },
  { id: 1330, name: "Piškotová miska s tvarohem", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "dětské piškoty", amount: 25, unit: "g" }, { name: "jahody", amount: 40, unit: "g" }], steps: ["Do misky dej tvaroh.", "Přidej piškoty a nakrájené jahody."] },

  { id: 1331, name: "Kuřecí nudličky s kuskusem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 130, unit: "g" }, { name: "kuskus", amount: 70, unit: "g" }, { name: "paprika", amount: 0.5, unit: "ks" }, { name: "olej", amount: 5, unit: "ml" }], steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Kuřecí maso nakrájej, opeč s paprikou a podávej s kuskusem."] },
  { id: 1332, name: "Těstoviny s rajčatovou omáčkou a mozzarellou", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "krájená rajčata", amount: 150, unit: "g" }, { name: "mozzarella", amount: 50, unit: "g" }], steps: ["Těstoviny uvař podle návodu.", "Rajčata krátce povař a promíchej s těstovinami.", "Přidej mozzarellu."] },
  { id: 1333, name: "Rýže s mletým masem a hráškem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 120, unit: "g" }, { name: "rýže", amount: 70, unit: "g" }, { name: "hrášek", amount: 50, unit: "g" }, { name: "cibule", amount: 30, unit: "g" }], steps: ["Rýži uvař.", "Cibuli osmahni, přidej maso a opeč.", "Vmíchej hrášek a podávej s rýží."] },
  { id: 1334, name: "Bramborové placičky se sýrem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 200, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 20, unit: "g" }], steps: ["Brambory uvař a nastrouhej.", "Přidej vejce, sýr a mouku.", "Vytvaruj placičky a opeč na pánvi."] },
  { id: 1335, name: "Kuřecí rizoto s mrkví", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "rýže", amount: 70, unit: "g" }, { name: "mrkev", amount: 60, unit: "g" }, { name: "hrášek", amount: 40, unit: "g" }], steps: ["Rýži uvař.", "Kuřecí maso opeč na kostičky.", "Přidej nastrouhanou mrkev a hrášek a promíchej s rýží."] },
  { id: 1336, name: "Zeleninové těstoviny se sýrem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "cuketa", amount: 80, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Těstoviny uvař.", "Cuketu a mrkev nakrájej a krátce opeč.", "Promíchej s těstovinami a posyp sýrem."] },
  { id: 1337, name: "Čočka na kyselo s vejcem", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "čočka", amount: 80, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "cibule", amount: 30, unit: "g" }, { name: "olej", amount: 5, unit: "ml" }], steps: ["Čočku uvař doměkka.", "Cibuli osmahni a vmíchej do čočky.", "Podávej s vejcem uvařeným natvrdo."] },
  { id: 1338, name: "Tortilla s kuřecím masem a kukuřicí", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "kukuřice", amount: 40, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Kuřecí maso nakrájej a opeč.", "Tortillu naplň masem, kukuřicí a jogurtem.", "Zabal a krátce opeč."] },
  { id: 1339, name: "Zapečené brambory se šunkou na pánvi", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 200, unit: "g" }, { name: "šunka", amount: 50, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }], steps: ["Brambory uvař a nakrájej.", "Na pánvi prohřej brambory se šunkou.", "Zalij vejcem, posyp sýrem a nech zatuhnout."] },
  { id: 1340, name: "Rajčatová polévka s rýží", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "krájená rajčata", amount: 200, unit: "g" }, { name: "rýže", amount: 35, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }, { name: "voda", amount: 250, unit: "ml" }], steps: ["Cibuli krátce osmahni.", "Přidej rajčata, vodu a rýži.", "Vař, dokud rýže nezměkne."] },
  { id: 1341, name: "Mleté kuřecí karbanátky s bramborem", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 130, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "strouhanka", amount: 20, unit: "g" }, { name: "brambory", amount: 180, unit: "g" }], steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj malé karbanátky a opeč na pánvi.", "Podávej s vařenými bramborami."] },
  { id: 1342, name: "Kuskus se zeleninou a fetou", category: "Oběd", time: 15, servings: 1, ingredients: [{ name: "kuskus", amount: 70, unit: "g" }, { name: "cuketa", amount: 60, unit: "g" }, { name: "paprika", amount: 0.5, unit: "ks" }, { name: "feta", amount: 40, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Zeleninu nakrájej a opeč.", "Promíchej s kuskusem a rozdrob fetu."] },
  { id: 1343, name: "Špagety s kuřecím masem a smetanou", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "špagety", amount: 80, unit: "g" }, { name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "smetana na vaření", amount: 60, unit: "ml" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Špagety uvař.", "Kuřecí maso opeč a zalij smetanou.", "Krátce provař a podávej se špagetami a sýrem."] },
  { id: 1344, name: "Fazolová pánev s rajčaty", category: "Oběd", time: 15, servings: 1, ingredients: [{ name: "červené fazole", amount: 120, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "kukuřice", amount: 40, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }], steps: ["Cibuli osmahni.", "Přidej rajčata, fazole a kukuřici.", "Prohřej a dochuť podle chuti."] },
  { id: 1345, name: "Domácí noky se sýrovou omáčkou", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "hladká mouka", amount: 60, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "eidam", amount: 40, unit: "g" }, { name: "mléko", amount: 50, unit: "ml" }], steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Vytvaruj noky a uvař je ve vroucí vodě.", "Sýr rozpusť v mléce a noky omáčkou přelij."] },
  { id: 1346, name: "Kuřecí maso s hráškovou rýží", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 120, unit: "g" }, { name: "rýže", amount: 65, unit: "g" }, { name: "hrášek", amount: 60, unit: "g" }], steps: ["Rýži uvař společně s hráškem.", "Kuřecí maso nakrájej a opeč.", "Podávej dohromady."] },
  { id: 1347, name: "Bramborový guláš s párkem", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "brambory", amount: 220, unit: "g" }, { name: "párek", amount: 70, unit: "g" }, { name: "cibule", amount: 40, unit: "g" }, { name: "sladká paprika", amount: 3, unit: "g" }], steps: ["Cibuli osmahni a přidej papriku.", "Přidej brambory, vodu a vař doměkka.", "Nakonec přidej nakrájený párek a prohřej."] },
  { id: 1348, name: "Těstovinový salát s kuřecím masem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "těstoviny", amount: 70, unit: "g" }, { name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "okurka", amount: 50, unit: "g" }, { name: "bílý jogurt", amount: 40, unit: "g" }], steps: ["Těstoviny uvař a nech vychladnout.", "Kuřecí maso opeč a nakrájej.", "Smíchej s okurkou a jogurtem."] },
  { id: 1349, name: "Pohankové rizoto se zeleninou", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "pohanka", amount: 70, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }, { name: "hrášek", amount: 50, unit: "g" }, { name: "eidam", amount: 25, unit: "g" }], steps: ["Pohanku uvař podle návodu.", "Mrkev a hrášek podus doměkka.", "Promíchej s pohankou a posyp sýrem."] },
  { id: 1350, name: "Rýžové nudle s kuřecím masem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "rýžové nudle", amount: 70, unit: "g" }, { name: "kuřecí prsa", amount: 110, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }, { name: "sójová omáčka", amount: 10, unit: "ml" }], steps: ["Nudle připrav podle návodu.", "Kuřecí maso a mrkev nakrájej na nudličky a opeč.", "Přidej nudle a sójovou omáčku a promíchej."] },
  { id: 1351, name: "Zeleninové lečo s vejcem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "paprika", amount: 1, unit: "ks" }, { name: "rajče", amount: 2, unit: "ks" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "cibule", amount: 30, unit: "g" }], steps: ["Cibuli a papriku opeč na pánvi.", "Přidej rajčata a krátce podus.", "Vmíchej vejce a nech zatuhnout."] },
  { id: 1352, name: "Zapečená tortilla s fazolemi", category: "Oběd", time: 15, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "červené fazole", amount: 80, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "kukuřice", amount: 30, unit: "g" }], steps: ["Fazole smíchej s kukuřicí.", "Naplň tortillu směsí a sýrem.", "Přehni a opeč na pánvi z obou stran."] },
  { id: 1353, name: "Kuřecí nudličky s bramborovou kaší", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 120, unit: "g" }, { name: "brambory", amount: 200, unit: "g" }, { name: "mléko", amount: 40, unit: "ml" }, { name: "máslo", amount: 10, unit: "g" }], steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Kuřecí maso nakrájej a opeč.", "Podávej s kaší."] },
  { id: 1354, name: "Rajčatové fazole s chlebem", category: "Oběd", time: 15, servings: 1, ingredients: [{ name: "bílé fazole", amount: 150, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "chléb", amount: 70, unit: "g" }], steps: ["Rajčata zahřej na pánvi.", "Přidej scezené fazole a krátce povař.", "Podávej s chlebem."] },
  { id: 1355, name: "Sýrové těstoviny s brokolicí", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "brokolice", amount: 100, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "mléko", amount: 40, unit: "ml" }], steps: ["Těstoviny a brokolici uvař doměkka.", "Sýr rozpusť v teplém mléce.", "Smíchej s těstovinami a brokolicí."] },
  { id: 1356, name: "Mleté maso s rajčatovou rýží", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 120, unit: "g" }, { name: "rýže", amount: 65, unit: "g" }, { name: "rajčatový protlak", amount: 20, unit: "g" }, { name: "cibule", amount: 25, unit: "g" }], steps: ["Rýži uvař.", "Cibuli osmahni s masem.", "Přidej protlak, trochu vody a podávej s rýží."] },
  { id: 1357, name: "Bramborové šišky s mákem", category: "Oběd", time: 35, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "hrubá mouka", amount: 60, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "mák", amount: 15, unit: "g" }, { name: "cukr", amount: 10, unit: "g" }, { name: "máslo", amount: 10, unit: "g" }], steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Vytvaruj šišky a uvař je ve vodě.", "Podávej s mákem, cukrem a máslem."] },
  { id: 1358, name: "Kuřecí pánev s cuketou a rýží", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 120, unit: "g" }, { name: "cuketa", amount: 100, unit: "g" }, { name: "rýže", amount: 65, unit: "g" }], steps: ["Rýži uvař.", "Kuřecí maso a cuketu nakrájej a opeč.", "Podávej společně."] },
  { id: 1359, name: "Květákové placičky s bramborem", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "květák", amount: 150, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "strouhanka", amount: 25, unit: "g" }, { name: "brambory", amount: 150, unit: "g" }], steps: ["Květák uvař a rozmačkej.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky, opeč na pánvi a podávej s bramborem."] },
  { id: 1360, name: "Smetanové těstoviny se šunkou", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "šunka", amount: 60, unit: "g" }, { name: "smetana na vaření", amount: 60, unit: "ml" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Těstoviny uvař.", "Šunku krátce opeč a přidej smetanu.", "Promíchej s těstovinami a posyp sýrem."] },
  { id: 1361, name: "Hrášková polévka s krutony", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "hrášek", amount: 150, unit: "g" }, { name: "brambory", amount: 80, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }, { name: "chléb", amount: 30, unit: "g" }], steps: ["Cibuli a brambory dej vařit do vody.", "Přidej hrášek a uvař doměkka.", "Rozmixuj a podávej s opečenými kostičkami chleba."] },
  { id: 1362, name: "Domácí kuřecí burger", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "burgerová houska", amount: 1, unit: "ks" }, { name: "kuřecí prsa", amount: 120, unit: "g" }, { name: "eidam", amount: 20, unit: "g" }, { name: "salát", amount: 20, unit: "g" }, { name: "rajče", amount: 0.5, unit: "ks" }], steps: ["Kuřecí prso opeč na pánvi.", "Housku rozkroj a krátce opeč.", "Naplň masem, sýrem, salátem a rajčetem."] },
  { id: 1363, name: "Těstoviny s tuňákem a rajčaty", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "tuňák v konzervě", amount: 80, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "olivový olej", amount: 5, unit: "ml" }], steps: ["Těstoviny uvař.", "Rajče nakrájej a krátce prohřej na oleji.", "Přidej scezeného tuňáka a promíchej s těstovinami."] },
  { id: 1364, name: "Květáková polévka s bramborem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "květák", amount: 120, unit: "g" }, { name: "brambory", amount: 100, unit: "g" }, { name: "mrkev", amount: 40, unit: "g" }, { name: "mléko", amount: 30, unit: "ml" }], steps: ["Zeleninu nakrájej a uvař ve vodě doměkka.", "Část zeleniny rozmixuj.", "Přidej mléko a krátce prohřej."] },
  { id: 1365, name: "Kuřecí maso s bulgurem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 120, unit: "g" }, { name: "bulgur", amount: 70, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }], steps: ["Bulgur uvař podle návodu.", "Kuřecí maso nakrájej a opeč.", "Přidej nastrouhanou mrkev a podávej s bulgurem."] },
  { id: 1366, name: "Bramborové noky s rajčaty", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "bramborové noky", amount: 180, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "mozzarella", amount: 40, unit: "g" }], steps: ["Noky uvař podle návodu.", "Rajčata zahřej na pánvi.", "Vmíchej noky a přidej mozzarellu."] },
  { id: 1367, name: "Rýžový nákyp s jablkem na pánvi", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "rýže", amount: 70, unit: "g" }, { name: "mléko", amount: 150, unit: "ml" }, { name: "jablko", amount: 1, unit: "ks" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "cukr", amount: 5, unit: "g" }], steps: ["Rýži uvař v mléce doměkka a nech zchladnout.", "Vmíchej vejce, nastrouhané jablko a cukr.", "Směs prohřej na mírném ohni pod pokličkou, až vejce ztuhne."] },
  { id: 1368, name: "Zeleninová pánev s vejcem a bramborem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "paprika", amount: 0.5, unit: "ks" }, { name: "cuketa", amount: 60, unit: "g" }], steps: ["Brambory uvař a nakrájej.", "Zeleninu opeč na pánvi.", "Přidej brambory a vejce a promíchej, dokud vejce neztuhne."] },
  { id: 1369, name: "Kuřecí masové kuličky s rajčatovou omáčkou", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 130, unit: "g" }, { name: "strouhanka", amount: 15, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "krájená rajčata", amount: 150, unit: "g" }, { name: "těstoviny", amount: 60, unit: "g" }], steps: ["Maso smíchej s vejcem a strouhankou a vytvaruj kuličky.", "Kuličky opeč a přidej rajčata.", "Pod pokličkou dovař a podávej s těstovinami."] },
  { id: 1370, name: "Sýrové rizoto s kukuřicí", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "rýže", amount: 70, unit: "g" }, { name: "kukuřice", amount: 60, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "máslo", amount: 5, unit: "g" }], steps: ["Rýži uvař.", "Vmíchej kukuřici a máslo.", "Přidej nastrouhaný sýr a nech rozpustit."] },

  { id: 1371, name: "Mrkvové muffiny z pánve", category: "Odpolední svačina", time: 15, servings: 1, ingredients: [{ name: "mrkev", amount: 60, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 50, unit: "g" }, { name: "mléko", amount: 30, unit: "ml" }], steps: ["Mrkev nastrouhej a smíchej s vejcem, moukou a mlékem.", "Malé placičky opékej na mírné teplotě z obou stran."] },
  { id: 1372, name: "Jahodový jogurtový pohár", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 150, unit: "g" }, { name: "jahody", amount: 80, unit: "g" }, { name: "dětské piškoty", amount: 20, unit: "g" }], steps: ["Jahody nakrájej.", "Do skleničky vrstvi jogurt, piškoty a jahody."] },
  { id: 1373, name: "Tvarohová pomazánka s medem", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 120, unit: "g" }, { name: "med", amount: 10, unit: "g" }, { name: "rohlík", amount: 1, unit: "ks" }], steps: ["Tvaroh promíchej s medem.", "Podávej s rohlíkem."] },
  { id: 1374, name: "Domácí banánová zmrzlina", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 50, unit: "g" }], steps: ["Zmražený banán nakrájej na kousky.", "Rozmixuj s jogurtem do krémové konzistence."] },
  { id: 1375, name: "Kakaový tvarohový krém", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 150, unit: "g" }, { name: "kakao", amount: 5, unit: "g" }, { name: "cukr", amount: 10, unit: "g" }], steps: ["Tvaroh dej do misky.", "Vmíchej kakao a cukr a vyšlehej dohladka."] },
  { id: 1376, name: "Hruška s jogurtem a sušenkami", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "hruška", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 100, unit: "g" }, { name: "sušenky", amount: 20, unit: "g" }], steps: ["Hrušku oloupej a nakrájej.", "Podávej s jogurtem a rozdrcenými sušenkami."] },
  { id: 1377, name: "Jablečné placičky", category: "Odpolední svačina", time: 15, servings: 1, ingredients: [{ name: "jablko", amount: 1, unit: "ks" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 40, unit: "g" }, { name: "mléko", amount: 30, unit: "ml" }], steps: ["Jablko nastrouhej a smíchej s vejcem, moukou a mlékem.", "Na pánvi tvoř malé placičky a opeč."] },
  { id: 1378, name: "Toust s banánem a tvarohem", category: "Odpolední svačina", time: 8, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "měkký tvaroh", amount: 50, unit: "g" }, { name: "banán", amount: 0.5, unit: "ks" }], steps: ["Chléb opeč v toastovači.", "Namaž tvarohem a přidej kolečka banánu."] },
  { id: 1379, name: "Ovocný salát s cottage", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "cottage", amount: 100, unit: "g" }, { name: "jablko", amount: 0.5, unit: "ks" }, { name: "hroznové víno", amount: 50, unit: "g" }], steps: ["Ovoce omyj a nakrájej na malé kousky.", "Promíchej s cottage."] },
  { id: 1380, name: "Rýžový pudink s kakaem", category: "Odpolední svačina", time: 20, servings: 1, ingredients: [{ name: "rýže", amount: 35, unit: "g" }, { name: "mléko", amount: 180, unit: "ml" }, { name: "kakao", amount: 5, unit: "g" }, { name: "cukr", amount: 5, unit: "g" }], steps: ["Rýži vař v mléce doměkka za občasného míchání.", "Vmíchej kakao a cukr a nech lehce vychladnout."] },

  { id: 1381, name: "Chléb s vajíčkovou pomazánkou", category: "Studená večeře", time: 15, servings: 1, ingredients: [{ name: "chléb", amount: 100, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "bílý jogurt", amount: 25, unit: "g" }, { name: "pažitka", amount: 5, unit: "g" }], steps: ["Vejce uvař natvrdo a nasekej.", "Smíchej s jogurtem a pažitkou.", "Namaž na chléb."] },
  { id: 1382, name: "Tortilla se šunkou a zeleninou", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "šunka", amount: 50, unit: "g" }, { name: "okurka", amount: 40, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Tortillu naplň šunkou, sýrem a okurkou.", "Zabal a rozkroj napůl."] },
  { id: 1383, name: "Bramborový salát s vejcem", category: "Studená večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "okurka", amount: 50, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Brambory a vejce uvař a nech vychladnout.", "Nakrájej je společně s okurkou.", "Promíchej s jogurtem."] },
  { id: 1384, name: "Cottage salát s rajčaty", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "cottage", amount: 150, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "okurka", amount: 50, unit: "g" }, { name: "chléb", amount: 60, unit: "g" }], steps: ["Zeleninu nakrájej.", "Promíchej s cottage a podávej s chlebem."] },
  { id: 1385, name: "Šunková pomazánka se sýrem", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "šunka", amount: 50, unit: "g" }, { name: "tavený sýr", amount: 30, unit: "g" }, { name: "bílý jogurt", amount: 20, unit: "g" }, { name: "chléb", amount: 100, unit: "g" }], steps: ["Šunku nasekej najemno.", "Smíchej s taveným sýrem a jogurtem.", "Namaž na chléb."] },
  { id: 1386, name: "Těstovinový salát s kukuřicí", category: "Studená večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 70, unit: "g" }, { name: "kukuřice", amount: 50, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Těstoviny uvař a nech vychladnout.", "Přidej kukuřici, nakrájený sýr a jogurt.", "Promíchej."] },
  { id: 1387, name: "Chléb s tuňákovou pomazánkou", category: "Studená večeře", time: 8, servings: 1, ingredients: [{ name: "tuňák v konzervě", amount: 80, unit: "g" }, { name: "lučina", amount: 40, unit: "g" }, { name: "chléb", amount: 100, unit: "g" }], steps: ["Tuňáka slij a promíchej s lučinou.", "Namaž na chléb."] },
  { id: 1388, name: "Zeleninový salát s mozzarellou", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "mozzarella", amount: 80, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "okurka", amount: 60, unit: "g" }, { name: "chléb", amount: 60, unit: "g" }], steps: ["Zeleninu a mozzarellu nakrájej.", "Promíchej a podávej s chlebem."] },
  { id: 1389, name: "Vajíčkový salát s bramborem", category: "Studená večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 150, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "bílý jogurt", amount: 30, unit: "g" }, { name: "hořčice", amount: 5, unit: "g" }], steps: ["Brambory a vejce uvař a nakrájej.", "Promíchej s jogurtem a hořčicí.", "Nech krátce vychladit."] },
  { id: 1390, name: "Rohlíky s domácí sýrovou pomazánkou", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "rohlík", amount: 2, unit: "ks" }, { name: "eidam", amount: 50, unit: "g" }, { name: "lučina", amount: 40, unit: "g" }, { name: "pažitka", amount: 5, unit: "g" }], steps: ["Sýr nastrouhej.", "Promíchej s lučinou a pažitkou.", "Namaž na rohlíky."] },
  { id: 1391, name: "Studená tortilla s kuřecím masem", category: "Studená večeře", time: 10, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "kuřecí prsa", amount: 90, unit: "g" }, { name: "salát", amount: 20, unit: "g" }, { name: "bílý jogurt", amount: 25, unit: "g" }], steps: ["Kuřecí maso předem opeč a nech vychladnout.", "Tortillu naplň masem, salátem a jogurtem.", "Zabal a podávej."] },
  { id: 1392, name: "Fazolový salát se sýrem", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "bílé fazole", amount: 120, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "chléb", amount: 60, unit: "g" }], steps: ["Fazole slij a propláchni.", "Přidej nakrájený sýr a rajče.", "Podávej s chlebem."] },
  { id: 1393, name: "Pomazánka z pečené papriky", category: "Studená večeře", time: 10, servings: 1, ingredients: [{ name: "červená paprika", amount: 1, unit: "ks" }, { name: "lučina", amount: 50, unit: "g" }, { name: "chléb", amount: 100, unit: "g" }], steps: ["Papriku opeč na pánvi do změknutí a nech vychladnout.", "Nakrájej ji najemno a promíchej s lučinou.", "Namaž na chléb."] },
  { id: 1394, name: "Salát s vejcem a kukuřicí", category: "Studená večeře", time: 12, servings: 1, ingredients: [{ name: "vejce", amount: 2, unit: "ks" }, { name: "kukuřice", amount: 50, unit: "g" }, { name: "salát", amount: 40, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Vejce uvař natvrdo a nakrájej.", "Promíchej se salátem a kukuřicí.", "Přidej jogurtový dresink."] },
  { id: 1395, name: "Chléb s cottage a ředkvičkami", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "chléb", amount: 100, unit: "g" }, { name: "cottage", amount: 100, unit: "g" }, { name: "ředkvičky", amount: 50, unit: "g" }], steps: ["Chléb potřete cottage.", "Přidej nakrájené ředkvičky."] },

  { id: 1396, name: "Bramborová pánev se šunkou", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 200, unit: "g" }, { name: "šunka", amount: 50, unit: "g" }, { name: "cibule", amount: 25, unit: "g" }, { name: "olej", amount: 5, unit: "ml" }], steps: ["Brambory uvař a nakrájej.", "Cibuli osmahni, přidej šunku a brambory.", "Společně opeč dozlatova."] },
  { id: 1397, name: "Těstoviny s česnekovým sýrem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "tavený sýr", amount: 40, unit: "g" }, { name: "mléko", amount: 50, unit: "ml" }, { name: "česnek", amount: 1, unit: "stroužek" }], steps: ["Těstoviny uvař.", "Sýr rozpusť v mléce a přidej prolisovaný česnek.", "Promíchej s těstovinami."] },
  { id: 1398, name: "Zeleninová omeleta se sýrem", category: "Teplá večeře", time: 12, servings: 1, ingredients: [{ name: "vejce", amount: 2, unit: "ks" }, { name: "paprika", amount: 0.5, unit: "ks" }, { name: "eidam", amount: 30, unit: "g" }, { name: "olej", amount: 5, unit: "ml" }], steps: ["Papriku nakrájej a krátce opeč.", "Zalij rozšlehanými vejci.", "Přidej sýr a nech omeletu zatuhnout."] },
  { id: 1399, name: "Tortilla s párkem a sýrem", category: "Teplá večeře", time: 10, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "párek", amount: 1, unit: "ks" }, { name: "eidam", amount: 40, unit: "g" }], steps: ["Párek nakrájej na kolečka.", "Rozlož ho na tortillu, přidej sýr a přehni.", "Opeč na pánvi z obou stran."] },
  { id: 1400, name: "Krémová mrkvová polévka se sýrem", category: "Teplá večeře", time: 25, servings: 1, ingredients: [{ name: "mrkev", amount: 180, unit: "g" }, { name: "brambory", amount: 70, unit: "g" }, { name: "tavený sýr", amount: 30, unit: "g" }, { name: "voda", amount: 300, unit: "ml" }], steps: ["Mrkev a brambory nakrájej a uvař doměkka.", "Rozmixuj dohladka.", "Vmíchej tavený sýr a krátce prohřej."]
  }
  ,
  { id: 1501, name: "Jablečné lívanečky s tvarohem", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "jablko", amount: 1, unit: "ks" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 50, unit: "g" }, { name: "mléko", amount: 50, unit: "ml" }, { name: "měkký tvaroh", amount: 50, unit: "g" }], steps: ["Jablko nastrouhej a smíchej s vejcem, moukou a mlékem.", "Na pánvi opeč malé lívanečky.", "Podávej s tvarohem."] },
  { id: 1502, name: "Sýrový toast s vejcem", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Mezi plátky chleba vlož sýr.", "Toast opeč dozlatova.", "Podávej s vejcem připraveným na pánvi."] },
  { id: 1503, name: "Banánové tvarohové placičky", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "měkký tvaroh", amount: 80, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 40, unit: "g" }], steps: ["Banán rozmačkej a smíchej s tvarohem a vejcem.", "Přidej mouku a promíchej.", "Na pánvi opeč malé placičky."] },
  { id: 1504, name: "Rohlík s míchanými vejci a sýrem", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "rohlík", amount: 2, unit: "ks" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Vejce rozšlehej a připrav míchaná vejce.", "Vmíchej nastrouhaný sýr.", "Podávej s rohlíky."] },
  { id: 1505, name: "Jogurtová miska s hruškou", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 150, unit: "g" }, { name: "hruška", amount: 1, unit: "ks" }, { name: "kukuřičné lupínky", amount: 25, unit: "g" }], steps: ["Hrušku omyj a nakrájej.", "Jogurt dej do misky.", "Přidej hrušku a lupínky."] },
  { id: 1506, name: "Bramborová omeleta s paprikou", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "brambory", amount: 120, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "paprika", amount: 0.5, unit: "ks" }], steps: ["Brambory uvař a nakrájej na kostičky.", "Papriku krátce opeč na pánvi.", "Přidej brambory a zalij vejci."] },
  { id: 1507, name: "Tvarohová pomazánka s medem a ovocem", category: "Snídaně", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 120, unit: "g" }, { name: "med", amount: 5, unit: "g" }, { name: "banán", amount: 0.5, unit: "ks" }, { name: "chléb", amount: 60, unit: "g" }], steps: ["Tvaroh promíchej s medem.", "Namaž na chléb.", "Přidej nakrájený banán."] },
  { id: 1508, name: "Domácí sýrové muffiny z pánve", category: "Snídaně", time: 15, servings: 1, ingredients: [{ name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 45, unit: "g" }, { name: "mléko", amount: 40, unit: "ml" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Vejce smíchej s moukou a mlékem.", "Vmíchej nastrouhaný sýr.", "Malé porce těsta opékej na pánvi pod pokličkou."] },
  { id: 1509, name: "Jablečný toast s tvarohem", category: "Snídaně", time: 8, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "měkký tvaroh", amount: 60, unit: "g" }, { name: "jablko", amount: 0.5, unit: "ks" }, { name: "skořice", amount: 1, unit: "g" }], steps: ["Chléb opeč.", "Namaž tvarohem.", "Přidej nastrouhané jablko a skořici."] },
  { id: 1510, name: "Kuskusová snídaňová miska s ovocem", category: "Snídaně", time: 10, servings: 1, ingredients: [{ name: "kuskus", amount: 50, unit: "g" }, { name: "mléko", amount: 100, unit: "ml" }, { name: "jahody", amount: 60, unit: "g" }, { name: "bílý jogurt", amount: 50, unit: "g" }], steps: ["Kuskus zalij horkým mlékem a nech změknout.", "Jahody nakrájej.", "Přidej jogurt a ovoce."] },

  { id: 1511, name: "Banán s tvarohovým krémem", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "měkký tvaroh", amount: 80, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Tvaroh rozmíchej s jogurtem.", "Banán nakrájej a podávej s krémem."] },
  { id: 1512, name: "Sýrové kostičky s jablkem", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "eidam", amount: 40, unit: "g" }, { name: "jablko", amount: 1, unit: "ks" }], steps: ["Sýr nakrájej na malé kostičky.", "Jablko omyj a nakrájej na měsíčky.", "Podávej společně."] },
  { id: 1513, name: "Domácí banánový pudink", category: "Dopolední svačina", time: 10, servings: 1, ingredients: [{ name: "mléko", amount: 200, unit: "ml" }, { name: "banán", amount: 0.5, unit: "ks" }, { name: "vanilkový pudinkový prášek", amount: 20, unit: "g" }], steps: ["Pudinkový prášek rozmíchej v troše mléka.", "Zbytek mléka zahřej a uvař pudink.", "Vmíchej rozmačkaný banán."] },
  { id: 1514, name: "Okurka s vajíčkovým dipem", category: "Dopolední svačina", time: 12, servings: 1, ingredients: [{ name: "okurka", amount: 120, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Vejce uvař natvrdo a nasekej.", "Promíchej s jogurtem.", "Okurku nakrájej na tyčinky a podávej s dipem."] },
  { id: 1515, name: "Jahodový tvaroh s piškoty", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "jahody", amount: 60, unit: "g" }, { name: "dětské piškoty", amount: 20, unit: "g" }], steps: ["Jahody nakrájej.", "Smíchej s tvarohem a přidej piškoty."] },
  { id: 1516, name: "Rýžové chlebíčky s lučinou", category: "Dopolední svačina", time: 3, servings: 1, ingredients: [{ name: "rýžové chlebíčky", amount: 3, unit: "ks" }, { name: "lučina", amount: 40, unit: "g" }, { name: "rajče", amount: 0.5, unit: "ks" }], steps: ["Chlebíčky potřete lučinou.", "Přidej plátky rajčete."] },
  { id: 1517, name: "Hruškové smoothie s jogurtem", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "hruška", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 100, unit: "g" }, { name: "mléko", amount: 50, unit: "ml" }], steps: ["Hrušku omyj a nakrájej.", "Rozmixuj s jogurtem a mlékem."] },
  { id: 1518, name: "Mini palačinky s marmeládou", category: "Dopolední svačina", time: 15, servings: 1, ingredients: [{ name: "hladká mouka", amount: 40, unit: "g" }, { name: "mléko", amount: 70, unit: "ml" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "marmeláda", amount: 15, unit: "g" }], steps: ["Z mouky, mléka a vejce připrav těsto.", "Usmaž malé palačinky.", "Potři marmeládou."] },
  { id: 1519, name: "Mrkvovo-jablečný salát", category: "Dopolední svačina", time: 5, servings: 1, ingredients: [{ name: "mrkev", amount: 70, unit: "g" }, { name: "jablko", amount: 1, unit: "ks" }, { name: "citronová šťáva", amount: 5, unit: "ml" }], steps: ["Mrkev a jablko nastrouhej.", "Zakápni citronovou šťávou a promíchej."] },
  { id: 1520, name: "Toastové rolky se šunkou", category: "Dopolední svačina", time: 8, servings: 1, ingredients: [{ name: "toastový chléb", amount: 2, unit: "plátky" }, { name: "šunka", amount: 40, unit: "g" }, { name: "lučina", amount: 20, unit: "g" }], steps: ["Plátky chleba zplošti válečkem.", "Namaž lučinou a polož šunku.", "Zaroluj a opeč na pánvi."] },

  { id: 1521, name: "Jablečný jogurtový pohár s piškoty", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 120, unit: "g" }, { name: "jablko", amount: 0.5, unit: "ks" }, { name: "dětské piškoty", amount: 25, unit: "g" }], steps: ["Jablko nastrouhej.", "Do skleničky vrstvi jogurt, piškoty a jablko."] },
  { id: 1522, name: "Kakaový banánový koktejl", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "mléko", amount: 200, unit: "ml" }, { name: "kakao", amount: 5, unit: "g" }], steps: ["Banán nakrájej.", "Rozmixuj s mlékem a kakaem."] },
  { id: 1523, name: "Tvarohový dezert s meruňkami", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 120, unit: "g" }, { name: "meruňky", amount: 80, unit: "g" }, { name: "med", amount: 5, unit: "g" }], steps: ["Meruňky omyj a nakrájej.", "Tvaroh oslaď medem a přidej ovoce."] },
  { id: 1524, name: "Domácí skořicové jablko", category: "Odpolední svačina", time: 10, servings: 1, ingredients: [{ name: "jablko", amount: 1, unit: "ks" }, { name: "máslo", amount: 5, unit: "g" }, { name: "skořice", amount: 1, unit: "g" }], steps: ["Jablko nakrájej na měsíčky.", "Na pánvi rozehřej máslo a jablko krátce opeč.", "Posyp skořicí."] },
  { id: 1525, name: "Jogurt s domácími krutony", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "bílý jogurt", amount: 120, unit: "g" }, { name: "toastový chléb", amount: 1, unit: "plátek" }, { name: "med", amount: 5, unit: "g" }], steps: ["Chléb nakrájej na malé kostičky a opeč.", "Jogurt lehce oslaď medem.", "Přidej vychladlé kostičky chleba."] },
  { id: 1526, name: "Tvarohová pěna s kakaem", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "smetana ke šlehání", amount: 30, unit: "ml" }, { name: "kakao", amount: 5, unit: "g" }], steps: ["Tvaroh promíchej se smetanou.", "Vmíchej kakao a vyšlehej do krému."] },
  { id: 1527, name: "Ovocný salát s cottage", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "jablko", amount: 0.5, unit: "ks" }, { name: "banán", amount: 0.5, unit: "ks" }, { name: "cottage", amount: 80, unit: "g" }], steps: ["Ovoce nakrájej na malé kousky.", "Podávej s cottage."] },
  { id: 1528, name: "Sýrové tyčinky z listového těsta", category: "Odpolední svačina", time: 15, servings: 1, ingredients: [{ name: "listové těsto", amount: 70, unit: "g" }, { name: "eidam", amount: 25, unit: "g" }, { name: "vejce", amount: 0.25, unit: "ks" }], steps: ["Těsto nakrájej na proužky.", "Potři rozšlehaným vejcem a posyp sýrem.", "Upeč v horkovzdušné fritéze dozlatova."] },
  { id: 1529, name: "Banánové jednohubky s arašídovým máslem", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "banán", amount: 1, unit: "ks" }, { name: "arašídové máslo", amount: 15, unit: "g" }, { name: "dětské piškoty", amount: 20, unit: "g" }], steps: ["Banán nakrájej na kolečka.", "Každé kolečko lehce potřete arašídovým máslem.", "Podávej s piškoty."] },
  { id: 1530, name: "Vanilkový tvaroh s jahodami", category: "Odpolední svačina", time: 5, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 120, unit: "g" }, { name: "jahody", amount: 70, unit: "g" }, { name: "vanilkový cukr", amount: 5, unit: "g" }], steps: ["Tvaroh promíchej s vanilkovým cukrem.", "Přidej nakrájené jahody."] },

  { id: 1531, name: "Chléb s kuřecí šunkou a sýrem", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "chléb", amount: 100, unit: "g" }, { name: "kuřecí šunka", amount: 60, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }, { name: "okurka", amount: 50, unit: "g" }], steps: ["Chléb oblož šunkou a sýrem.", "Přidej nakrájenou okurku."] },
  { id: 1532, name: "Těstovinový salát s mozzarellou", category: "Studená večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 65, unit: "g" }, { name: "mozzarella", amount: 60, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "okurka", amount: 50, unit: "g" }], steps: ["Těstoviny uvař a nech vychladnout.", "Zeleninu a mozzarellu nakrájej.", "Vše promíchej."] },
  { id: 1533, name: "Pomazánka z cottage a pažitky", category: "Studená večeře", time: 5, servings: 1, ingredients: [{ name: "cottage", amount: 120, unit: "g" }, { name: "pažitka", amount: 5, unit: "g" }, { name: "chléb", amount: 100, unit: "g" }], steps: ["Cottage promíchej s nasekanou pažitkou.", "Namaž na chléb."] },
  { id: 1534, name: "Šunkové chlebíčky s vejcem", category: "Studená večeře", time: 12, servings: 1, ingredients: [{ name: "veka", amount: 100, unit: "g" }, { name: "šunka", amount: 50, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "máslo", amount: 10, unit: "g" }], steps: ["Vejce uvař natvrdo a nakrájej.", "Veku potřete máslem a oblož šunkou.", "Přidej plátky vejce."] },
  { id: 1535, name: "Salát z červených fazolí a kukuřice", category: "Studená večeře", time: 8, servings: 1, ingredients: [{ name: "červené fazole", amount: 100, unit: "g" }, { name: "kukuřice", amount: 50, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 25, unit: "g" }], steps: ["Fazole slij a propláchni.", "Rajče nakrájej.", "Smíchej s kukuřicí a jogurtem."] },
  { id: 1536, name: "Tvarohová pomazánka s pažitkou a ředkvičkami", category: "Studená večeře", time: 8, servings: 1, ingredients: [{ name: "měkký tvaroh", amount: 100, unit: "g" }, { name: "ředkvičky", amount: 50, unit: "g" }, { name: "pažitka", amount: 5, unit: "g" }, { name: "rohlík", amount: 1, unit: "ks" }], steps: ["Ředkvičky nastrouhej nebo nasekej.", "Smíchej s tvarohem a pažitkou.", "Podávej s rohlíkem."] },
  { id: 1537, name: "Salát s kuřecí šunkou a těstovinami", category: "Studená večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 60, unit: "g" }, { name: "kuřecí šunka", amount: 50, unit: "g" }, { name: "kukuřice", amount: 40, unit: "g" }, { name: "bílý jogurt", amount: 30, unit: "g" }], steps: ["Těstoviny uvař a nech vychladnout.", "Šunku nakrájej.", "Smíchej s kukuřicí a jogurtem."] },
  { id: 1538, name: "Vaječné chlebíčky s rajčetem", category: "Studená večeře", time: 12, servings: 1, ingredients: [{ name: "chléb", amount: 100, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "rajče", amount: 1, unit: "ks" }], steps: ["Vejce uvař natvrdo.", "Chléb oblož plátky vejce a rajčete."] },
  { id: 1539, name: "Tortilla s fazolovou pomazánkou", category: "Studená večeře", time: 8, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "červené fazole", amount: 80, unit: "g" }, { name: "bílý jogurt", amount: 20, unit: "g" }, { name: "salát", amount: 20, unit: "g" }], steps: ["Fazole rozmačkej s jogurtem.", "Namaž na tortillu.", "Přidej salát a zabal."] },
  { id: 1540, name: "Cizrnový salát s okurkou", category: "Studená večeře", time: 8, servings: 1, ingredients: [{ name: "cizrna", amount: 120, unit: "g" }, { name: "okurka", amount: 80, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "feta", amount: 30, unit: "g" }], steps: ["Cizrnu slij a propláchni.", "Zeleninu nakrájej.", "Smíchej a rozdrob navrch fetu."] },

  { id: 1541, name: "Kuřecí nudličky s kuskusem a cuketou", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "kuskus", amount: 65, unit: "g" }, { name: "cuketa", amount: 70, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso a cuketu nakrájej a opeč.", "Podávej společně."] },
  { id: 1542, name: "Sýrové noky se špenátem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "bramborové noky", amount: 180, unit: "g" }, { name: "listový špenát", amount: 80, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }, { name: "eidam", amount: 25, unit: "g" }], steps: ["Noky uvař podle návodu.", "Špenát prohřej se smetanou.", "Vmíchej sýr a noky."] },
  { id: 1543, name: "Brambory s kuřecí šunkou a vejcem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "kuřecí šunka", amount: 50, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "cibule", amount: 20, unit: "g" }], steps: ["Brambory uvař a nakrájej.", "Cibuli a šunku krátce opeč.", "Přidej brambory a vejce a promíchej."] },
  { id: 1544, name: "Rajčatové těstoviny s mozzarellou", category: "Teplá večeře", time: 18, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "mozzarella", amount: 50, unit: "g" }, { name: "česnek", amount: 1, unit: "stroužek" }], steps: ["Těstoviny uvař.", "Rajčata prohřej s česnekem.", "Vmíchej těstoviny a přidej mozzarellu."] },
  { id: 1545, name: "Cuketová pánev s vejcem a sýrem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "cuketa", amount: 150, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "eidam", amount: 30, unit: "g" }, { name: "chléb", amount: 50, unit: "g" }], steps: ["Cuketu nakrájej a opeč.", "Přidej rozšlehaná vejce.", "Posyp sýrem a podávej s chlebem."] },
  { id: 1546, name: "Kuřecí rýže s hráškem", category: "Teplá večeře", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 90, unit: "g" }, { name: "rýže", amount: 65, unit: "g" }, { name: "hrášek", amount: 60, unit: "g" }, { name: "mrkev", amount: 40, unit: "g" }], steps: ["Rýži uvař.", "Kuřecí maso opeč.", "Přidej mrkev a hrášek, krátce podus a promíchej s rýží."] },
  { id: 1547, name: "Květákové placičky s bramborami", category: "Teplá večeře", time: 25, servings: 1, ingredients: [{ name: "květák", amount: 150, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "strouhanka", amount: 25, unit: "g" }, { name: "brambory", amount: 120, unit: "g" }], steps: ["Květák uvař a rozmačkej.", "Smíchej s vejcem a strouhankou.", "Vytvaruj placičky, opeč a podávej s vařenými bramborami."] },
  { id: 1548, name: "Kuskus s rajčaty a cizrnou", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "kuskus", amount: 65, unit: "g" }, { name: "cizrna", amount: 100, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Cizrnu prohřej s nakrájeným rajčetem.", "Smíchej s kuskusem a posyp sýrem."] },
  { id: 1549, name: "Těstoviny s mrkvovou omáčkou", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "mrkev", amount: 120, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Mrkev uvař doměkka.", "Rozmixuj ji se smetanou.", "Omáčku prohřej, přidej sýr a promíchej s těstovinami."] },
  { id: 1550, name: "Rýžové placičky se sýrem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "uvařená rýže", amount: 150, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "eidam", amount: 35, unit: "g" }, { name: "strouhanka", amount: 20, unit: "g" }], steps: ["Rýži smíchej s vejcem a sýrem.", "Přidej strouhanku a vytvaruj placičky.", "Opeč na pánvi dozlatova."] },

  { id: 1551, name: "Krémová polévka z červené čočky", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "červená čočka", amount: 70, unit: "g" }, { name: "mrkev", amount: 60, unit: "g" }, { name: "brambory", amount: 80, unit: "g" }, { name: "voda", amount: 350, unit: "ml" }], steps: ["Čočku propláchni.", "Přidej nakrájenou mrkev a brambory a uvař doměkka.", "Rozmixuj do krémové konzistence."] },
  { id: 1552, name: "Kuřecí nudličky s mrkvovým kuskusem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 110, unit: "g" }, { name: "kuskus", amount: 70, unit: "g" }, { name: "mrkev", amount: 60, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Mrkev nastrouhej a krátce podus.", "Kuřecí maso opeč a podávej s kuskusem a mrkví."] },
  { id: 1553, name: "Zeleninové těstoviny s cottage", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "cottage", amount: 100, unit: "g" }, { name: "cuketa", amount: 60, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }], steps: ["Těstoviny uvař.", "Cuketu a rajče nakrájej a krátce opeč.", "Promíchej s cottage a těstovinami."] },
  { id: 1554, name: "Bramborové šišky se strouhankou", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "hrubá mouka", amount: 60, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "strouhanka", amount: 20, unit: "g" }, { name: "máslo", amount: 10, unit: "g" }], steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Vytvaruj šišky a uvař ve vodě.", "Na másle opeč strouhanku a šišky v ní obal."] },
  { id: 1555, name: "Kuřecí pánev s rajčatovou rýží", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 110, unit: "g" }, { name: "rýže", amount: 70, unit: "g" }, { name: "krájená rajčata", amount: 80, unit: "g" }], steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej rajčata a krátce podus, podávej s rýží."] },
  { id: 1556, name: "Zeleninové karbanátky z cukety", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "cuketa", amount: 150, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 30, unit: "g" }, { name: "eidam", amount: 25, unit: "g" }], steps: ["Cuketu nastrouhej a vymačkej.", "Přidej vejce, mouku a sýr.", "Tvoř placičky a opeč na pánvi."] },
  { id: 1557, name: "Těstoviny s kuřecím masem a špenátem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "listový špenát", amount: 60, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }], steps: ["Těstoviny uvař.", "Kuřecí maso opeč a přidej špenát.", "Přilij smetanu a promíchej s těstovinami."] },
  { id: 1558, name: "Fazolová směs s bramborami", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "bílé fazole", amount: 130, unit: "g" }, { name: "brambory", amount: 150, unit: "g" }, { name: "krájená rajčata", amount: 100, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }], steps: ["Brambory uvař a nakrájej.", "Cibuli opeč, přidej rajčata a fazole.", "Vmíchej brambory a prohřej."] },
  { id: 1559, name: "Rýže s brokolicí a sýrovou omáčkou", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "rýže", amount: 70, unit: "g" }, { name: "brokolice", amount: 100, unit: "g" }, { name: "mléko", amount: 70, unit: "ml" }, { name: "eidam", amount: 35, unit: "g" }], steps: ["Rýži uvař.", "Brokolici uvař doměkka.", "Mléko zahřej, vmíchej sýr a podávej s rýží a brokolicí."] },
  { id: 1560, name: "Kuřecí tortillová miska", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "tortilla", amount: 1, unit: "ks" }, { name: "kukuřice", amount: 50, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }], steps: ["Kuřecí maso opeč a nakrájej.", "Tortillu nakrájej na proužky a opeč.", "Podávej s kukuřicí a rajčetem."] },

  { id: 1561, name: "Zeleninová polévka s drobením", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "mrkev", amount: 50, unit: "g" }, { name: "brambory", amount: 80, unit: "g" }, { name: "hladká mouka", amount: 30, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "voda", amount: 350, unit: "ml" }], steps: ["Mrkev a brambory nakrájej a uvař ve vodě.", "Z mouky a vejce připrav drobení.", "Nasyp do polévky a povař, dokud není hotové."] },
  { id: 1562, name: "Rajčatová omáčka s masovými kuličkami z kuřete", category: "Oběd", time: 30, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 120, unit: "g" }, { name: "těstoviny", amount: 70, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "strouhanka", amount: 15, unit: "g" }], steps: ["Maso smíchej se strouhankou a vytvaruj kuličky.", "Kuličky opeč na pánvi.", "Přidej rajčata a podus, podávej s uvařenými těstovinami."] },
  { id: 1563, name: "Květákové kari s rýží bez vývaru", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "květák", amount: 150, unit: "g" }, { name: "rýže", amount: 65, unit: "g" }, { name: "kokosové mléko", amount: 80, unit: "ml" }, { name: "mrkev", amount: 40, unit: "g" }], steps: ["Rýži uvař.", "Květák a mrkev nakrájej a podus v troše vody.", "Přidej kokosové mléko a jemné kari koření a podávej s rýží."] },
  { id: 1564, name: "Bramborové noky s rajčatovou omáčkou a šunkou", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "bramborové noky", amount: 180, unit: "g" }, { name: "šunka", amount: 50, unit: "g" }, { name: "krájená rajčata", amount: 100, unit: "g" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Noky uvař podle návodu.", "Šunku nakrájej a prohřej s rajčaty.", "Promíchej s noky a posyp sýrem."] },
  { id: 1565, name: "Zapečená cuketa s kuskusem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "cuketa", amount: 150, unit: "g" }, { name: "kuskus", amount: 60, unit: "g" }, { name: "eidam", amount: 35, unit: "g" }, { name: "rajče", amount: 0.5, unit: "ks" }], steps: ["Kuskus zalij vroucí vodou.", "Cuketu a rajče nakrájej a dej do zapékací misky vhodné do fritézy.", "Přidej kuskus, posyp sýrem a upeč dozlatova."] },
  { id: 1566, name: "Čočkové placičky s bramborami", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "červená čočka", amount: 65, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "strouhanka", amount: 25, unit: "g" }, { name: "brambory", amount: 150, unit: "g" }], steps: ["Čočku uvař doměkka a nech trochu vychladnout.", "Smíchej s vejcem a strouhankou a vytvaruj placičky.", "Opeč na pánvi a podávej s vařenými bramborami."] },
  { id: 1567, name: "Kuřecí směs s hráškem a těstovinami", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "těstoviny", amount: 75, unit: "g" }, { name: "hrášek", amount: 60, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }], steps: ["Těstoviny uvař.", "Maso opeč a přidej hrášek.", "Přilij smetanu a promíchej s těstovinami."] },
  { id: 1568, name: "Mrkvové rizoto s cottage", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "rýže", amount: 70, unit: "g" }, { name: "mrkev", amount: 100, unit: "g" }, { name: "cottage", amount: 70, unit: "g" }], steps: ["Rýži uvař.", "Mrkev nastrouhej a podus doměkka.", "Promíchej s rýží a navrch dej cottage."] },
  { id: 1569, name: "Těstoviny s brokolicí a kuřecím masem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "těstoviny", amount: 75, unit: "g" }, { name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "brokolice", amount: 80, unit: "g" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Těstoviny uvař.", "Brokolici uvař a kuřecí maso opeč.", "Promíchej a posyp sýrem."] },
  { id: 1570, name: "Bramborové placky s tvarohovým dipem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 200, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 30, unit: "g" }, { name: "měkký tvaroh", amount: 70, unit: "g" }], steps: ["Brambory nastrouhej a smíchej s vejcem a moukou.", "Opeč placky na pánvi.", "Tvaroh promíchej s trochou vody a podávej jako dip."] },

  { id: 1571, name: "Rychlá zeleninová pánev s vejcem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "mrkev", amount: 50, unit: "g" }, { name: "cuketa", amount: 70, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "chléb", amount: 50, unit: "g" }], steps: ["Zeleninu nakrájej a opeč na pánvi.", "Přidej vejce a promíchej.", "Podávej s chlebem."] },
  { id: 1572, name: "Tortilla s kuřecí šunkou a kukuřicí", category: "Teplá večeře", time: 10, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "kuřecí šunka", amount: 50, unit: "g" }, { name: "kukuřice", amount: 40, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Tortillu naplň šunkou, kukuřicí a sýrem.", "Přehni a opeč na pánvi z obou stran."] },
  { id: 1573, name: "Smetanové brambory se špenátem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "listový špenát", amount: 80, unit: "g" }, { name: "smetana na vaření", amount: 50, unit: "ml" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Brambory uvař a nakrájej.", "Špenát prohřej se smetanou.", "Vmíchej brambory a posyp sýrem."] },
  { id: 1574, name: "Kuřecí quesadilla s kukuřicí", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "kuřecí prsa", amount: 80, unit: "g" }, { name: "kukuřice", amount: 40, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Kuřecí maso opeč a nakrájej.", "Naplň tortillu masem, kukuřicí a sýrem.", "Přehni a opeč dozlatova."] },
  { id: 1575, name: "Rýže s míchanými vejci a špenátem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "rýže", amount: 60, unit: "g" }, { name: "vejce", amount: 2, unit: "ks" }, { name: "listový špenát", amount: 50, unit: "g" }], steps: ["Rýži uvař.", "Špenát krátce podus.", "Přidej vejce, připrav míchaná vejce a promíchej s rýží."] },
  { id: 1576, name: "Sýrové těstoviny s rajčaty", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "eidam", amount: 40, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "mléko", amount: 30, unit: "ml" }], steps: ["Těstoviny uvař.", "Mléko zahřej a vmíchej sýr.", "Omáčku promíchej s těstovinami a přidej rajče."] },
  { id: 1577, name: "Bramborové noky s hráškovým krémem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "bramborové noky", amount: 180, unit: "g" }, { name: "hrášek", amount: 100, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }], steps: ["Noky uvař podle návodu.", "Hrášek uvař a rozmixuj se smetanou.", "Krém prohřej a podávej s noky."] },
  { id: 1578, name: "Zeleninové placičky s mozzarellou", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "mrkev", amount: 60, unit: "g" }, { name: "cuketa", amount: 80, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "mozzarella", amount: 40, unit: "g" }, { name: "strouhanka", amount: 20, unit: "g" }], steps: ["Mrkev a cuketu nastrouhej a vymačkej.", "Přidej vejce, strouhanku a nakrájenou mozzarellu.", "Vytvaruj placičky a opeč na pánvi."] },
  { id: 1579, name: "Kuskus s kuřecí šunkou a zeleninou", category: "Teplá večeře", time: 12, servings: 1, ingredients: [{ name: "kuskus", amount: 65, unit: "g" }, { name: "kuřecí šunka", amount: 50, unit: "g" }, { name: "hrášek", amount: 40, unit: "g" }, { name: "mrkev", amount: 40, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Šunku a zeleninu nakrájej a krátce opeč.", "Promíchej s kuskusem."] },
  { id: 1580, name: "Rajčatová polévka s rýží", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "krájená rajčata", amount: 150, unit: "g" }, { name: "rýže", amount: 35, unit: "g" }, { name: "voda", amount: 250, unit: "ml" }, { name: "eidam", amount: 15, unit: "g" }], steps: ["Rýži uvař ve vodě.", "Přidej rajčata a krátce povař.", "Podávej posypané sýrem."] },

  { id: 1581, name: "Kuřecí salát s těstovinami a jogurtem", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "těstoviny", amount: 70, unit: "g" }, { name: "okurka", amount: 50, unit: "g" }, { name: "bílý jogurt", amount: 40, unit: "g" }], steps: ["Těstoviny uvař a nech vychladnout.", "Kuřecí maso opeč a nakrájej.", "Smíchej s okurkou a jogurtem."] },
  { id: 1582, name: "Hráškové rizoto s parmazánem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "rýže", amount: 70, unit: "g" }, { name: "hrášek", amount: 80, unit: "g" }, { name: "parmazán", amount: 20, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }], steps: ["Cibuli krátce osmahni.", "Přidej rýži a postupně podlévej vodou, dokud nezměkne.", "Vmíchej hrášek a parmazán."] },
  { id: 1583, name: "Kuřecí maso s bramborovými noky", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "bramborové noky", amount: 160, unit: "g" }, { name: "smetana na vaření", amount: 50, unit: "ml" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Noky uvař.", "Kuřecí maso opeč a přidej smetanu.", "Vmíchej sýr a podávej s noky."] },
  { id: 1584, name: "Zeleninová pánev s cizrnou a rýží", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "cizrna", amount: 100, unit: "g" }, { name: "rýže", amount: 60, unit: "g" }, { name: "cuketa", amount: 50, unit: "g" }, { name: "paprika", amount: 0.5, unit: "ks" }], steps: ["Rýži uvař.", "Zeleninu nakrájej a opeč.", "Přidej cizrnu, prohřej a podávej s rýží."] },
  { id: 1585, name: "Těstoviny s rajčaty a červenou čočkou", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "těstoviny", amount: 75, unit: "g" }, { name: "červená čočka", amount: 45, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "cibule", amount: 20, unit: "g" }], steps: ["Těstoviny uvař.", "Čočku uvař doměkka.", "Cibuli opeč, přidej rajčata a čočku a podávej s těstovinami."] },
  { id: 1586, name: "Kuřecí placičky s mrkví", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "mleté kuřecí maso", amount: 120, unit: "g" }, { name: "mrkev", amount: 40, unit: "g" }, { name: "vejce", amount: 0.5, unit: "ks" }, { name: "strouhanka", amount: 20, unit: "g" }], steps: ["Mrkev nastrouhej.", "Smíchej s masem, vejcem a strouhankou.", "Vytvaruj placičky a opeč na pánvi nebo ve fritéze."] },
  { id: 1587, name: "Bramborový guláš s párkem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "párek", amount: 60, unit: "g" }, { name: "cibule", amount: 30, unit: "g" }, { name: "sladká paprika", amount: 2, unit: "g" }, { name: "voda", amount: 250, unit: "ml" }], steps: ["Cibuli osmahni a přidej sladkou papriku.", "Přidej brambory, párek a vodu.", "Vař, dokud brambory nezměknou."] },
  { id: 1588, name: "Brokolicové těstoviny s cottage", category: "Oběd", time: 20, servings: 1, ingredients: [{ name: "těstoviny", amount: 75, unit: "g" }, { name: "brokolice", amount: 100, unit: "g" }, { name: "cottage", amount: 80, unit: "g" }], steps: ["Těstoviny uvař.", "Brokolici uvař doměkka.", "Promíchej s cottage a těstovinami."] },
  { id: 1589, name: "Kuřecí směs s bulgurem a hráškem", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "bulgur", amount: 65, unit: "g" }, { name: "hrášek", amount: 50, unit: "g" }, { name: "mrkev", amount: 40, unit: "g" }], steps: ["Bulgur uvař podle návodu.", "Kuřecí maso opeč.", "Přidej mrkev a hrášek, podus a podávej s bulgurem."] },
  { id: 1590, name: "Brambory s vejcem a špenátovou omáčkou", category: "Oběd", time: 25, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "listový špenát", amount: 80, unit: "g" }, { name: "smetana na vaření", amount: 40, unit: "ml" }], steps: ["Brambory uvař.", "Vejce uvař natvrdo.", "Špenát prohřej se smetanou a podávej s bramborami a vejcem."] },

  { id: 1591, name: "Sýrová tortilla s rajčatovou salsou", category: "Teplá večeře", time: 10, servings: 1, ingredients: [{ name: "tortilla", amount: 1, unit: "ks" }, { name: "eidam", amount: 40, unit: "g" }, { name: "rajče", amount: 1, unit: "ks" }, { name: "bílý jogurt", amount: 20, unit: "g" }], steps: ["Tortillu naplň sýrem a opeč na pánvi.", "Rajče nakrájej nadrobno.", "Podávej s jogurtem a rajčatovou salsou."] },
  { id: 1592, name: "Špenátová omeleta s bramborem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "vejce", amount: 2, unit: "ks" }, { name: "listový špenát", amount: 60, unit: "g" }, { name: "brambory", amount: 120, unit: "g" }, { name: "eidam", amount: 20, unit: "g" }], steps: ["Brambory uvař a nakrájej.", "Špenát krátce podus.", "Přidej vejce a sýr a opeč omeletu, podávej s bramborami."] },
  { id: 1593, name: "Těstoviny s hráškovým pestem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "hrášek", amount: 80, unit: "g" }, { name: "eidam", amount: 20, unit: "g" }, { name: "olivový olej", amount: 5, unit: "ml" }], steps: ["Těstoviny uvař.", "Hrášek uvař a rozmixuj s olejem a sýrem.", "Vmíchej do těstovin."] },
  { id: 1594, name: "Kuřecí pánev s paprikou a kuskusem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "kuřecí prsa", amount: 100, unit: "g" }, { name: "paprika", amount: 0.5, unit: "ks" }, { name: "kuskus", amount: 65, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso a papriku nakrájej a opeč.", "Podávej společně."] },
  { id: 1595, name: "Bramborové placičky s cottage dipem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "brambory", amount: 180, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "hladká mouka", amount: 25, unit: "g" }, { name: "cottage", amount: 60, unit: "g" }], steps: ["Brambory nastrouhej a vymačkej.", "Smíchej s vejcem a moukou a opeč placičky.", "Podávej s cottage."] },
  { id: 1596, name: "Rajčatová pánev s vejci a cizrnou", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "cizrna", amount: 100, unit: "g" }, { name: "krájená rajčata", amount: 120, unit: "g" }, { name: "vejce", amount: 1, unit: "ks" }, { name: "chléb", amount: 50, unit: "g" }], steps: ["Rajčata prohřej na pánvi s cizrnou.", "Udělej důlek a vyklepni vejce.", "Pod pokličkou nech vejce zatuhnout a podávej s chlebem."] },
  { id: 1597, name: "Květákové kari s kuskusem", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "květák", amount: 150, unit: "g" }, { name: "kuskus", amount: 60, unit: "g" }, { name: "kokosové mléko", amount: 60, unit: "ml" }, { name: "mrkev", amount: 40, unit: "g" }], steps: ["Kuskus zalij vroucí vodou.", "Květák a mrkev podus doměkka.", "Přidej kokosové mléko a jemné kari koření a podávej s kuskusem."] },
  { id: 1598, name: "Sýrová polenta s hráškem", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "polenta", amount: 60, unit: "g" }, { name: "voda", amount: 250, unit: "ml" }, { name: "hrášek", amount: 60, unit: "g" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Polentu uvař ve vodě podle návodu.", "Hrášek uvař doměkka.", "Do polenty vmíchej sýr a podávej s hráškem."] },
  { id: 1599, name: "Těstoviny s kuřecí šunkou a sýrovou omáčkou", category: "Teplá večeře", time: 15, servings: 1, ingredients: [{ name: "těstoviny", amount: 80, unit: "g" }, { name: "kuřecí šunka", amount: 50, unit: "g" }, { name: "mléko", amount: 70, unit: "ml" }, { name: "eidam", amount: 30, unit: "g" }], steps: ["Těstoviny uvař.", "Mléko zahřej, přidej nastrouhaný sýr a šunku.", "Omáčku promíchej s těstovinami."] },
  { id: 1600, name: "Zeleninová pánev s bramborovými noky", category: "Teplá večeře", time: 20, servings: 1, ingredients: [{ name: "bramborové noky", amount: 180, unit: "g" }, { name: "cuketa", amount: 60, unit: "g" }, { name: "mrkev", amount: 50, unit: "g" }, { name: "eidam", amount: 25, unit: "g" }], steps: ["Noky uvař podle návodu.", "Cuketu a mrkev nakrájej a opeč.", "Přidej noky a posyp sýrem."] 
  }
  ,
  {
    id: 1601,
    name: "Vaječná omeleta se sýrem a rajčetem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "rajče", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Vejce rozšlehej.", "Na másle opeč vejce, přidej sýr a nakrájené rajče.", "Omeletu přelož a podávej."]
  },
  {
    id: 1602,
    name: "Tvarohový chléb s pažitkou",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "sůl", amount: 1, unit: "g" }
    ],
    steps: ["Tvaroh osol a promíchej s pažitkou.", "Namaž na chléb a podávej."]
  },
  {
    id: 1603,
    name: "Banánové lívance bez vloček",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 50, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" }
    ],
    steps: ["Banán rozmačkej a smíchej s vejcem, moukou a mlékem.", "Na pánvi tvoř malé lívance a opeč je z obou stran."]
  },
  {
    id: 1604,
    name: "Šunkový toast se sýrem",
    category: "Snídaně",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Mezi chleby vlož šunku a sýr.", "Zvenku lehce potřete máslem a opeč v toastovači."]
  },
  {
    id: 1605,
    name: "Jogurt s jablkem a piškoty",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "dětské piškoty", amount: 30, unit: "g" }
    ],
    steps: ["Jablko nastrouhej.", "Smíchej ho s jogurtem a rozdrcenými piškoty."]
  },
  {
    id: 1606,
    name: "Míchaná vejce s paprikou",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "červená paprika", amount: 50, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Papriku nakrájej na malé kousky a krátce opeč na másle.", "Přidej vejce a míchej do ztuhnutí.", "Podávej s chlebem."]
  },
  {
    id: 1607,
    name: "Tvarohové palačinky",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "měkký tvaroh", amount: 80, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto.", "Na pánvi opeč tenké palačinky.", "Naplň je tvarohem a přelož."]
  },
  {
    id: 1608,
    name: "Chléb s lučinou a okurkou",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "lučina", amount: 40, unit: "g" },
      { name: "salátová okurka", amount: 60, unit: "g" }
    ],
    steps: ["Chléb namaž lučinou.", "Přidej plátky okurky."]
  },
  {
    id: 1609,
    name: "Krupicová kaše s kakaem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Mléko zahřej a za stálého míchání přisyp krupičku.", "Vař do zhoustnutí.", "Ozdob kakaem, cukrem a máslem."]
  },
  {
    id: 1610,
    name: "Tortilla s vejcem a sýrem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" }
    ],
    steps: ["Vejce připrav jako míchaná.", "Na tortillu dej vejce, sýr a rajče.", "Zabal a krátce opeč na pánvi."]
  },
  {
    id: 1611,
    name: "Jablečný tvarohový krém",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Jablko nastrouhej najemno.", "Promíchej s tvarohem a medem."]
  },
  {
    id: 1612,
    name: "Banán s bílým jogurtem",
    category: "Dopolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 120, unit: "g" }
    ],
    steps: ["Banán nakrájej na kolečka.", "Podávej s jogurtem."]
  },
  {
    id: 1613,
    name: "Jablečný chlebíček s máslem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 50, unit: "g" },
      { name: "máslo", amount: 8, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" }
    ],
    steps: ["Chléb lehce namaž máslem.", "Podávej s omytým jablkem nakrájeným na kousky."]
  },
  {
    id: 1614,
    name: "Tvaroh s jahodovým džemem",
    category: "Dopolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "jahodový džem", amount: 20, unit: "g" }
    ],
    steps: ["Tvaroh dej do misky.", "Přidej džem a lehce promíchej."]
  },
  {
    id: 1615,
    name: "Sýrové jednohubky s hrozny",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "eidam", amount: 40, unit: "g" },
      { name: "hroznové víno", amount: 80, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr nakrájej na menší kostičky.", "Podávej s pečivem a omytým ovocem."]
  },
  {
    id: 1616,
    name: "Mrkvová pomazánka s tvarohem",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 70, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Mrkev najemno nastrouhej.", "Smíchej ji s tvarohem a jogurtem.", "Podávej s rohlíkem."]
  },
  {
    id: 1617,
    name: "Hruška s piškoty",
    category: "Dopolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "dětské piškoty", amount: 25, unit: "g" }
    ],
    steps: ["Hrušku omyj a nakrájej.", "Podávej s piškoty."]
  },
  {
    id: 1618,
    name: "Domácí sýrová pomazánka",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "tavený sýr", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr rozmíchej s jogurtem.", "Přidej nasekanou pažitku a podávej s rohlíkem."]
  },
  {
    id: 1619,
    name: "Jahodový jogurtový pohár",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "jahody", amount: 80, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Jahody nakrájej.", "Do sklenice vrstvi jogurt, jahody a rozdrcené piškoty."]
  },
  {
    id: 1620,
    name: "Rohlík se šunkou a paprikou",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 1, unit: "ks" },
      { name: "šunka", amount: 35, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" }
    ],
    steps: ["Rohlík rozkroj.", "Vlož šunku a podávej s nakrájenou paprikou."]
  },
  {
    id: 1621,
    name: "Kuřecí rizoto s hráškem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "rýže", amount: 80, unit: "g" },
      { name: "mražený hrášek", amount: 50, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Rýži uvař doměkka.", "Na oleji opeč cibuli a kousky kuřete.", "Přidej hrášek, krátce podus a promíchej s rýží."]
  },
  {
    id: 1622,
    name: "Těstoviny s rajčatovou omáčkou a sýrem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 150, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař podle návodu.", "Na oleji krátce opeč česnek, přidej rajčata a provař.", "Smíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1623,
    name: "Bramborové placičky se sýrem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 250, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Brambory uvař a nastrouhej.", "Přidej vejce, sýr a mouku.", "Vytvaruj placičky a opeč je na pánvi."]
  },
  {
    id: 1624,
    name: "Kuřecí nudličky s kuskusem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kuskus", amount: 80, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Kuřecí maso nakrájej a opeč na oleji.", "Přidej papriku, krátce podus a podávej s kuskusem."]
  },
  {
    id: 1625,
    name: "Zapečené těstoviny na pánvi se šunkou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "šunka", amount: 60, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Přidej nakrájenou šunku a smetanu.", "Promíchej, posyp sýrem a pod pokličkou nech sýr rozpustit."]
  },
  {
    id: 1626,
    name: "Čočkový eintopf s mrkví",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 80, unit: "g" },
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli nakrájej a opeč na oleji.", "Přidej mrkev, brambory, čočku a vodu.", "Vař doměkka a podle potřeby dochuť."]
  },
  {
    id: 1627,
    name: "Rýže s vejcem a zeleninou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mražená zeleninová směs", amount: 100, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Na pánvi opeč zeleninu.", "Přidej vejce, míchej do ztuhnutí a vmíchej rýži."]
  },
  {
    id: 1628,
    name: "Bramborový guláš s párkem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 250, unit: "g" },
      { name: "párek", amount: 80, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "mletá paprika", amount: 3, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Cibuli opeč na oleji.", "Přidej papriku, brambory a vodu.", "Vař doměkka, přidej kolečka párku a krátce prohřej."]
  },
  {
    id: 1629,
    name: "Krémové těstoviny s brokolicí",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "brokolice", amount: 120, unit: "g" },
      { name: "smetana na vaření", amount: 60, unit: "ml" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Brokolici uvař doměkka.", "Promíchej se smetanou a sýrem a krátce prohřej."]
  },
  {
    id: 1630,
    name: "Kuřecí karbanátek s bramborovou kaší",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 130, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" },
      { name: "brambory", amount: 200, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Maso smíchej s vejcem a strouhankou a vytvaruj karbanátek.", "Opeč ho na pánvi nebo připrav v horkovzdušné fritéze.", "Brambory uvař a rozšťouchej s mlékem a máslem."]
  },
  {
    id: 1631,
    name: "Tvarohový dezert s kakaem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "mléko", amount: 20, unit: "ml" }
    ],
    steps: ["Všechny suroviny dej do misky.", "Vymíchej do hladkého krému."]
  },
  {
    id: 1632,
    name: "Banánový mléčný koktejl",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "bílý jogurt", amount: 50, unit: "g" }
    ],
    steps: ["Banán oloupej.", "Rozmixuj ho s mlékem a jogurtem."]
  },
  {
    id: 1633,
    name: "Jablečná přesnídávka s tvarohem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "jablečná přesnídávka", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" }
    ],
    steps: ["Přesnídávku promíchej s tvarohem.", "Podávej vychlazené."]
  },
  {
    id: 1634,
    name: "Pudinkový pohár s banánem",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "vanilkový pudinkový prášek", amount: 20, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "banán", amount: 0.5, unit: "ks" }
    ],
    steps: ["Z mléka, pudinkového prášku a cukru uvař pudink.", "Nech trochu vychladnout a přidej nakrájený banán."]
  },
  {
    id: 1635,
    name: "Jahodové smoothie s mlékem",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "jahody", amount: 100, unit: "g" },
      { name: "mléko", amount: 180, unit: "ml" },
      { name: "bílý jogurt", amount: 50, unit: "g" }
    ],
    steps: ["Jahody omyj a očisti.", "Rozmixuj je s mlékem a jogurtem."]
  },
  {
    id: 1636,
    name: "Domácí tvarohová tyčinka",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "dětské piškoty", amount: 30, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Piškoty rozdrť.", "Smíchej s tvarohem a medem.", "Vytvaruj malou tyčinku a nech vychladit."]
  },
  {
    id: 1637,
    name: "Pečené jablko se skořicí na pánvi",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" },
      { name: "bílý jogurt", amount: 80, unit: "g" }
    ],
    steps: ["Jablko nakrájej na kostičky.", "Na másle ho krátce podus se skořicí.", "Podávej s jogurtem."]
  },
  {
    id: 1638,
    name: "Kakaový banánový krém",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" }
    ],
    steps: ["Banán rozmačkej.", "Smíchej s tvarohem a kakaem."]
  },
  {
    id: 1639,
    name: "Jogurt s meruňkami a piškoty",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "meruňky", amount: 80, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Meruňky omyj, vypeckuj a nakrájej.", "Smíchej s jogurtem a piškoty."]
  },
  {
    id: 1640,
    name: "Tvarohová pomazánka s medem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "med", amount: 10, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Tvaroh rozmíchej s medem.", "Podávej s rohlíkem."]
  },
  {
    id: 1641,
    name: "Chléb s vajíčkovou pomazánkou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "hořčice", amount: 5, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a oloupej.", "Rozmačkej je s jogurtem a hořčicí.", "Namaž na chléb."]
  },
  {
    id: 1642,
    name: "Těstovinový salát se šunkou",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Přidej šunku, kukuřici a jogurt.", "Promíchej a podávej."]
  },
  {
    id: 1643,
    name: "Pomazánka z cottage sýra",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "cottage sýr", amount: 150, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Cottage promíchej s nasekanou pažitkou.", "Podávej namazaný na chlebu."]
  },
  {
    id: 1644,
    name: "Tortilla se šunkou a zeleninou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "salátová okurka", amount: 40, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Tortillu naplň šunkou, sýrem a okurkou.", "Zaroluj a rozkroj."]
  },
  {
    id: 1645,
    name: "Bramborový salát s vejcem",
    category: "Studená večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "kyselá okurka", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Brambory uvař a nech vychladnout.", "Vejce uvař natvrdo.", "Vše nakrájej, přidej okurku a jogurt a promíchej."]
  },
  {
    id: 1646,
    name: "Sýrová pomazánka s česnekem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "eidam", amount: 60, unit: "g" },
      { name: "pomazánkové máslo", amount: 40, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr nastrouhej najemno.", "Promíchej s pomazánkovým máslem a prolisovaným česnekem.", "Podávej s rohlíkem."]
  },
  {
    id: 1647,
    name: "Zeleninový salát s mozzarellou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mozzarella", amount: 100, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "salátová okurka", amount: 80, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Zeleninu omyj a nakrájej.", "Přidej mozzarellu a podávej s chlebem."]
  },
  {
    id: 1648,
    name: "Tuňáková pomazánka bez ryby",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "vařená cizrna", amount: 100, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "hořčice", amount: 5, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Cizrnu rozmačkej vidličkou.", "Smíchej s jogurtem a hořčicí.", "Namaž na chléb."]
  },
  {
    id: 1649,
    name: "Chléb s hermelínovou pomazánkou",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "hermelín", amount: 60, unit: "g" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Hermelín nakrájej nadrobno.", "Smíchej s pomazánkovým máslem.", "Namaž na chléb."]
  },
  {
    id: 1650,
    name: "Šunkové rolky se sýrem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "šunka", amount: 80, unit: "g" },
      { name: "lučina", amount: 40, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Lučinu promíchej s pažitkou.", "Namaž na plátky šunky a zaroluj.", "Podávej s rohlíkem."]
  },
  {
    id: 1651,
    name: "Zapečené brambory se šunkou na pánvi",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 250, unit: "g" },
      { name: "šunka", amount: 60, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Na pánvi je opeč se šunkou.", "Posyp sýrem a pod pokličkou nech rozpustit."]
  },
  {
    id: 1652,
    name: "Rychlá čočka s vejcem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Čočku uvař doměkka.", "Cibuli opeč na oleji.", "Podávej s čočkou a vejcem připraveným natvrdo."]
  },
  {
    id: 1653,
    name: "Kuřecí quesadilla se sýrem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "kuřecí prsa", amount: 80, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "červená paprika", amount: 30, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a opeč.", "Na polovinu tortilly dej maso, papriku a sýr.", "Přelož a opeč z obou stran."]
  },
  {
    id: 1654,
    name: "Zeleninová omeleta s bramborem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Na pánvi opeč papriku a brambory.", "Zalij rozšlehanými vejci a nech ztuhnout."]
  },
  {
    id: 1655,
    name: "Sýrové noky se smetanou",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "smetana na vaření", amount: 60, unit: "ml" },
      { name: "eidam", amount: 40, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Smetanu zahřej a vmíchej nastrouhaný sýr.", "Promíchej s noky."]
  },
  {
    id: 1656,
    name: "Fazolová pánev s rajčaty",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bílé fazole v konzervě", amount: 150, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Cibuli opeč na pánvi.", "Přidej fazole a rajčata.", "Prohřej a podávej s chlebem."]
  },
  {
    id: 1657,
    name: "Kuřecí pánev s kukuřicí",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kukuřice", amount: 60, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč na oleji.", "Přidej kukuřici, prohřej a podávej s rýží."]
  },
  {
    id: 1658,
    name: "Zeleninové rizoto s parmazánem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "mražená zeleninová směs", amount: 120, unit: "g" },
      { name: "parmazán", amount: 20, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař doměkka.", "Zeleninu podus na másle.", "Promíchej s rýží a posyp parmazánem."]
  },
  {
    id: 1659,
    name: "Párek v tortille se sýrem",
    category: "Teplá večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "párek", amount: 70, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "kečup", amount: 10, unit: "g" }
    ],
    steps: ["Párek prohřej na pánvi.", "Polož ho na tortillu, přidej sýr a kečup.", "Zabal a krátce opeč."]
  },
  {
    id: 1660,
    name: "Brokolicové placičky s bramborem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brokolice", amount: 120, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" }
    ],
    steps: ["Brokolici a brambory uvař doměkka.", "Rozmačkej je a smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč na pánvi."]
  },
  {
    id: 1661,
    name: "Těstovinový salát s mozzarellou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "mozzarella", amount: 70, unit: "g" },
      { name: "rajče", amount: 80, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Přidej nakrájenou mozzarellu a rajče.", "Zakápni olejem a promíchej."]
  },
  {
    id: 1662,
    name: "Cizrnová pomazánka s paprikou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vařená cizrna", amount: 120, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "červená paprika", amount: 30, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Cizrnu rozmačkej vidličkou.", "Vmíchej jogurt a nadrobno nakrájenou papriku.", "Namaž na chléb."]
  },
  {
    id: 1663,
    name: "Rohlík s cottage a rajčetem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 2, unit: "ks" },
      { name: "cottage sýr", amount: 100, unit: "g" },
      { name: "rajče", amount: 80, unit: "g" }
    ],
    steps: ["Rohlíky rozkroj.", "Naplň cottage sýrem a přidej plátky rajčete."]
  },
  {
    id: 1664,
    name: "Okurkový salát s vejcem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "salátová okurka", amount: 150, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo.", "Okurku nakrájej a smíchej s jogurtem.", "Přidej nakrájená vejce a podávej s chlebem."]
  },
  {
    id: 1665,
    name: "Pomazánka z pečené papriky",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "červená paprika", amount: 100, unit: "g" },
      { name: "lučina", amount: 60, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Papriku opeč na pánvi do změknutí a nech vychladnout.", "Nakrájej ji a smíchej s lučinou.", "Namaž na chléb."]
  },
  {
    id: 1666,
    name: "Sýrový salát s kukuřicí",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "eidam", amount: 70, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr nakrájej na malé kostičky.", "Přidej kukuřici a jogurt.", "Promíchej a podávej s rohlíkem."]
  },
  {
    id: 1667,
    name: "Chléb s avokádovou pomazánkou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "avokádo", amount: 0.5, unit: "ks" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Avokádo rozmačkej vidličkou.", "Vmíchej jogurt.", "Namaž na chléb."]
  },
  {
    id: 1668,
    name: "Tvarohová pomazánka s ředkvičkami",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "ředkvičky", amount: 50, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Ředkvičky nastrouhej.", "Smíchej s tvarohem a pažitkou.", "Podávej s chlebem."]
  },
  {
    id: 1669,
    name: "Salát z červených fazolí",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "červené fazole v konzervě", amount: 120, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Fazole propláchni a nech okapat.", "Přidej kukuřici a nakrájené rajče.", "Zakápni olejem a promíchej."]
  },
  {
    id: 1670,
    name: "Vaječná tortilla se zeleninou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "salátová okurka", amount: 40, unit: "g" },
      { name: "lučina", amount: 25, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Tortillu namaž lučinou.", "Přidej vejce a okurku, zabal."]
  },
  {
    id: 1671,
    name: "Kuřecí nudličky na paprice s rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "rýže", amount: 75, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Maso nakrájej a opeč na oleji.", "Přidej papriku a smetanu, krátce podus a podávej s rýží."]
  },
  {
    id: 1672,
    name: "Zeleninové těstoviny s kukuřicí",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "kukuřice", amount: 60, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Mrkev nastrouhej a krátce podus s kukuřicí.", "Smíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1673,
    name: "Mleté kuřecí maso s bramborami",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 130, unit: "g" },
      { name: "brambory", amount: 220, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka.", "Cibuli opeč na oleji a přidej mleté maso.", "Maso důkladně propeč a podávej s bramborami."]
  },
  {
    id: 1674,
    name: "Rajčatová polévka s rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "krájená rajčata v plechovce", amount: 180, unit: "g" },
      { name: "rýže", amount: 40, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli krátce opeč na oleji.", "Přidej rajčata a vodu.", "Přisyp rýži a vař, dokud nezměkne."]
  },
  {
    id: 1675,
    name: "Bramborové noky s rajčaty",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 120, unit: "g" },
      { name: "mozzarella", amount: 40, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Rajčata zahřej na pánvi.", "Vmíchej noky a přidej mozzarellu."]
  },
  {
    id: 1676,
    name: "Kuřecí kuskus s mrkví",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kuskus", amount: 80, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Maso nakrájej a opeč na oleji.", "Přidej nastrouhanou mrkev, krátce podus a podávej s kuskusem."]
  },
  {
    id: 1677,
    name: "Zeleninová pánev s vejcem a bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "mražená zeleninová směs", amount: 100, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Na pánvi opeč zeleninu a brambory.", "Přidej vejce a míchej do ztuhnutí."]
  },
  {
    id: 1678,
    name: "Fazolový guláš s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červené fazole v konzervě", amount: 130, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 80, unit: "g" }
    ],
    steps: ["Cibuli opeč na pánvi.", "Přidej brambory, rajčata a trochu vody.", "Po změknutí brambor přidej fazole a prohřej."]
  },
  {
    id: 1679,
    name: "Šunkofleky s vejcem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "fleky", amount: 90, unit: "g" },
      { name: "šunka", amount: 60, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Fleky uvař a slij.", "Na másle opeč šunku.", "Přidej fleky a vejce a míchej, dokud vejce neztuhne."]
  },
  {
    id: 1680,
    name: "Krémové brambory s hráškem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "mražený hrášek", amount: 70, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Hrášek krátce povař.", "Promíchej se smetanou a sýrem a prohřej."]
  },
  {
    id: 1681,
    name: "Tvaroh s borůvkami",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "borůvky", amount: 70, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Borůvky omyj.", "Tvaroh promíchej s medem a přidej borůvky."]
  },
  {
    id: 1682,
    name: "Jahodové mléko",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "jahody", amount: 100, unit: "g" },
      { name: "banán", amount: 0.5, unit: "ks" }
    ],
    steps: ["Jahody omyj a očisti.", "Rozmixuj s mlékem a banánem."]
  },
  {
    id: 1683,
    name: "Jablečné lívanečky",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" }
    ],
    steps: ["Jablko nastrouhej.", "Smíchej s vejcem, moukou a mlékem.", "Na pánvi opeč malé lívanečky."]
  },
  {
    id: 1684,
    name: "Piškotový dezert s tvarohem a kakaem",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "dětské piškoty", amount: 30, unit: "g" },
      { name: "kakao", amount: 4, unit: "g" },
      { name: "mléko", amount: 20, unit: "ml" }
    ],
    steps: ["Piškoty krátce namoč v mléce.", "Do misky vrstvi piškoty a tvaroh.", "Povrch posyp kakaem."]
  },
  {
    id: 1685,
    name: "Hruškový jogurtový krém",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 120, unit: "g" },
      { name: "měkký tvaroh", amount: 40, unit: "g" }
    ],
    steps: ["Hrušku oloupej a nastrouhej.", "Promíchej s jogurtem a tvarohem."]
  },
  {
    id: 1686,
    name: "Domácí sýrové tyčinky z tortilly",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "eidam", amount: 35, unit: "g" }
    ],
    steps: ["Tortillu posyp nastrouhaným sýrem.", "Přelož napůl a opeč na suché pánvi.", "Nakrájej na proužky."]
  },
  {
    id: 1687,
    name: "Banánové tvarohové kuličky",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 0.5, unit: "ks" },
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "dětské piškoty", amount: 35, unit: "g" }
    ],
    steps: ["Banán rozmačkej a smíchej s tvarohem.", "Přidej rozdrcené piškoty.", "Vytvaruj kuličky a nech vychladit."]
  },
  {
    id: 1688,
    name: "Mrkvový salát s jablkem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "citronová šťáva", amount: 5, unit: "ml" }
    ],
    steps: ["Mrkev a jablko nastrouhej.", "Zakápni citronovou šťávou a promíchej."]
  },
  {
    id: 1689,
    name: "Jogurt s banánem a kakaem",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "banán", amount: 0.5, unit: "ks" },
      { name: "kakao", amount: 4, unit: "g" }
    ],
    steps: ["Banán nakrájej.", "Vmíchej do jogurtu a lehce posyp kakaem."]
  },
  {
    id: 1690,
    name: "Tvarohový dezert s broskví",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "broskev", amount: 1, unit: "ks" },
      { name: "cukr", amount: 5, unit: "g" }
    ],
    steps: ["Broskev omyj, vypeckuj a nakrájej.", "Tvaroh oslaď a podávej s broskví."]
  },
  {
    id: 1691,
    name: "Teplý kuskus se zeleninou a sýrem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 80, unit: "g" },
      { name: "mražená zeleninová směs", amount: 100, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Zeleninu podus na másle.", "Promíchej s kuskusem a přidej sýr."]
  },
  {
    id: 1692,
    name: "Vaječná rýže se sýrem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 75, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Na másle připrav míchané vejce.", "Vmíchej rýži a nastrouhaný sýr."]
  },
  {
    id: 1693,
    name: "Bramborová kaše s opečenou zeleninou",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "mrkev", amount: 70, unit: "g" },
      { name: "cuketa", amount: 70, unit: "g" }
    ],
    steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Mrkev a cuketu nakrájej a opeč na pánvi.", "Podávej společně."]
  },
  {
    id: 1694,
    name: "Těstoviny s hráškovou omáčkou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "mražený hrášek", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Hrášek uvař a část rozmixuj se smetanou.", "Omáčku prohřej, promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1695,
    name: "Kuřecí toast s rajčaty",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "kuřecí prsa", amount: 70, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" }
    ],
    steps: ["Kuřecí maso opeč a nakrájej.", "Na toast dej maso, rajče a sýr.", "Opeč v toastovači."]
  },
  {
    id: 1696,
    name: "Zeleninová polévka s těstovinami",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "brambory", amount: 80, unit: "g" },
      { name: "těstoviny", amount: 35, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" }
    ],
    steps: ["Mrkev a brambory nakrájej a dej vařit do vody.", "Přidej hrášek a těstoviny.", "Vař, dokud vše nezměkne."]
  },
  {
    id: 1697,
    name: "Pánev s bramborami a kukuřicí",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "kukuřice", amount: 60, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Opeč je na pánvi s kukuřicí.", "Posyp sýrem a nech rozpustit."]
  },
  {
    id: 1698,
    name: "Rajčatová tortilla s mozzarellou",
    category: "Teplá večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "bazalka", amount: 2, unit: "g" }
    ],
    steps: ["Na tortillu dej nakrájené rajče a mozzarellu.", "Přidej bazalku.", "Opeč na pánvi, dokud se sýr nerozpustí."]
  },
  {
    id: 1699,
    name: "Cuketové placičky se sýrem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 150, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cuketu nastrouhej a vymačkej přebytečnou vodu.", "Přidej vejce, sýr a mouku.", "Tvoř placičky a opeč je na pánvi."]
  },
  {
    id: 1700,
    name: "Krémová polenta se sýrem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "polenta", amount: 70, unit: "g" },
      { name: "mléko", amount: 150, unit: "ml" },
      { name: "voda", amount: 100, unit: "ml" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Mléko s vodou přiveď k varu.", "Za stálého míchání vsyp polentu a uvař do zhoustnutí.", "Vmíchej máslo a sýr."]
  }
  ,
  {
    id: 1701,
    name: "Francouzský toast s banánem",
    category: "Snídaně",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "banán", amount: 0.5, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Vejce rozšlehej s mlékem.", "Chléb namoč z obou stran.", "Opeč na másle a podávej s nakrájeným banánem."]
  },
  {
    id: 1702,
    name: "Sýrová omeleta s kukuřicí",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "kukuřice", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Vejce rozšlehej.", "Nalij na pánev s máslem, přidej kukuřici a sýr.", "Nech omeletu ztuhnout a přelož."]
  },
  {
    id: 1703,
    name: "Tvarohová miska s meruňkami",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "meruňky", amount: 100, unit: "g" },
      { name: "med", amount: 5, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Meruňky omyj, vypeckuj a nakrájej.", "Tvaroh promíchej s medem.", "Přidej ovoce a rozdrcené piškoty."]
  },
  {
    id: 1704,
    name: "Rohlík s míchanými vejci",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 2, unit: "ks" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Na másle připrav míchaná vejce.", "Míchej do úplného ztuhnutí.", "Podávej s rohlíky."]
  },
  {
    id: 1705,
    name: "Jablečné palačinky se skořicí",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto.", "Jablko nastrouhej a vmíchej do těsta se skořicí.", "Na pánvi opeč malé palačinky."]
  },
  {
    id: 1706,
    name: "Chléb s avokádem a vejcem",
    category: "Snídaně",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "avokádo", amount: 0.5, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" }
    ],
    steps: ["Vejce uvař nebo připrav jako volské oko.", "Avokádo rozmačkej vidličkou.", "Namaž na chléb a přidej vejce."]
  },
  {
    id: 1707,
    name: "Kakaová krupicová kaše s banánem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "banán", amount: 0.5, unit: "ks" },
      { name: "kakao", amount: 5, unit: "g" }
    ],
    steps: ["Mléko zahřej a za stálého míchání přisyp krupičku.", "Vař do zhoustnutí.", "Přidej nakrájený banán a posyp kakaem."]
  },
  {
    id: 1708,
    name: "Tortilla s cottage sýrem",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "cottage sýr", amount: 100, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" },
      { name: "salátová okurka", amount: 30, unit: "g" }
    ],
    steps: ["Tortillu potřete cottage sýrem.", "Přidej nakrájené rajče a okurku.", "Zabal a podávej."]
  },
  {
    id: 1709,
    name: "Jogurt s broskví a kukuřičnými lupínky",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "broskev", amount: 1, unit: "ks" },
      { name: "kukuřičné lupínky", amount: 25, unit: "g" }
    ],
    steps: ["Broskev omyj, vypeckuj a nakrájej.", "Smíchej s jogurtem.", "Přidej kukuřičné lupínky."]
  },
  {
    id: 1710,
    name: "Bramborová omeleta se šunkou",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 120, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "šunka", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej na plátky.", "Na pánvi opeč brambory se šunkou.", "Zalij rozšlehanými vejci a nech ztuhnout."]
  },
  {
    id: 1711,
    name: "Rýžový chlebíček s tvarohem a ovocem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "rýžové chlebíčky", amount: 2, unit: "ks" },
      { name: "měkký tvaroh", amount: 60, unit: "g" },
      { name: "jahody", amount: 50, unit: "g" }
    ],
    steps: ["Chlebíčky namaž tvarohem.", "Přidej nakrájené jahody."]
  },
  {
    id: 1712,
    name: "Jablko s plátky eidamu",
    category: "Dopolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "eidam", amount: 40, unit: "g" }
    ],
    steps: ["Jablko omyj a nakrájej.", "Podávej s plátky sýra."]
  },
  {
    id: 1713,
    name: "Banánový tvaroh s piškoty",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 0.5, unit: "ks" },
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Banán rozmačkej.", "Smíchej s tvarohem.", "Podávej s piškoty."]
  },
  {
    id: 1714,
    name: "Okurkové jednohubky s lučinou",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "salátová okurka", amount: 100, unit: "g" },
      { name: "lučina", amount: 50, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Okurku nakrájej na kolečka.", "Každé kolečko potřete lučinou.", "Podávej s rohlíkem."]
  },
  {
    id: 1715,
    name: "Hruškový jogurt s piškoty",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 120, unit: "g" },
      { name: "dětské piškoty", amount: 20, unit: "g" }
    ],
    steps: ["Hrušku oloupej a nastrouhej.", "Promíchej s jogurtem a přidej piškoty."]
  },
  {
    id: 1716,
    name: "Šunkový šneček z tortilly",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "šunka", amount: 35, unit: "g" },
      { name: "lučina", amount: 30, unit: "g" }
    ],
    steps: ["Tortillu namaž lučinou.", "Polož šunku a pevně zaroluj.", "Nakrájej na kolečka."]
  },
  {
    id: 1717,
    name: "Mrkvové hranolky s jogurtovým dipem",
    category: "Dopolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" }
    ],
    steps: ["Mrkev nakrájej na tenké hranolky.", "Podávej s jogurtem promíchaným s pažitkou."]
  },
  {
    id: 1718,
    name: "Jahodový tvarohový krém",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "jahody", amount: 80, unit: "g" },
      { name: "cukr", amount: 5, unit: "g" }
    ],
    steps: ["Jahody omyj a rozmačkej.", "Promíchej s tvarohem a trochou cukru."]
  },
  {
    id: 1719,
    name: "Rohlík s máslem a ředkvičkami",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 1, unit: "ks" },
      { name: "máslo", amount: 8, unit: "g" },
      { name: "ředkvičky", amount: 50, unit: "g" }
    ],
    steps: ["Rohlík rozkroj a namaž máslem.", "Přidej omyté a nakrájené ředkvičky."]
  },
  {
    id: 1720,
    name: "Jogurt s mangem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "mango", amount: 80, unit: "g" }
    ],
    steps: ["Mango oloupej a nakrájej.", "Promíchej s jogurtem."]
  },
  {
    id: 1721,
    name: "Kuřecí maso na smetaně s těstovinami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 70, unit: "ml" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Cibuli a kuřecí maso opeč na oleji.", "Přilij smetanu, krátce provař a podávej s těstovinami."]
  },
  {
    id: 1722,
    name: "Zeleninové lečo s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "paprika", amount: 80, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" }
    ],
    steps: ["Brambory uvař doměkka.", "Cibuli, papriku a rajče podus na pánvi.", "Přidej vejce, nech ztuhnout a podávej s bramborami."]
  },
  {
    id: 1723,
    name: "Rýžové nudle s kuřecím masem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýžové nudle", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "cuketa", amount: 50, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Nudle připrav podle návodu.", "Kuřecí maso nakrájej a opeč na oleji.", "Přidej zeleninu, krátce podus a promíchej s nudlemi."]
  },
  {
    id: 1724,
    name: "Zapečená cuketa se sýrem na pánvi",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 180, unit: "g" },
      { name: "eidam", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 20, unit: "g" }
    ],
    steps: ["Cuketu nastrouhej a vymačkej.", "Smíchej s vejcem, moukou a sýrem.", "Rozprostři na pánev a opeč z obou stran."]
  },
  {
    id: 1725,
    name: "Makarony s kuřecím masem a kukuřicí",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "makarony", amount: 85, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" }
    ],
    steps: ["Makarony uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej kukuřici a smetanu, krátce prohřej a promíchej s makarony."]
  },
  {
    id: 1726,
    name: "Bramborové šišky s mákem",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "hrubá mouka", amount: 60, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "mák", amount: 20, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Vytvaruj šišky a uvař je ve vroucí vodě.", "Posyp mákem a cukrem a přelij máslem."]
  },
  {
    id: 1727,
    name: "Krůtí nudličky s bramborovou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 130, unit: "g" },
      { name: "brambory", amount: 220, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Krůtí maso nakrájej na nudličky.", "Opeč na oleji a podávej s kaší."]
  },
  {
    id: 1728,
    name: "Fazolová polévka s bramborem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "bílé fazole v konzervě", amount: 100, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" }
    ],
    steps: ["Brambory a mrkev nakrájej.", "Dej je vařit s cibulí do vody.", "Po změknutí přidej fazole a ještě několik minut povař."]
  },
  {
    id: 1729,
    name: "Těstoviny s mrkvovou omáčkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Mrkev uvař doměkka a rozmixuj se smetanou.", "Omáčku prohřej, promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1730,
    name: "Kuřecí karí s kokosovým mlékem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "rýže", amount: 75, unit: "g" },
      { name: "kokosové mléko", amount: 80, unit: "ml" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "kari koření", amount: 2, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso opeč na pánvi.", "Přidej mrkev, kari a kokosové mléko a provař, dokud není maso hotové."]
  },
  {
    id: 1731,
    name: "Domácí kakaový pudink",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "kukuřičný škrob", amount: 20, unit: "g" },
      { name: "kakao", amount: 8, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" }
    ],
    steps: ["V části studeného mléka rozmíchej škrob, kakao a cukr.", "Zbytek mléka zahřej.", "Přilij směs a za stálého míchání vař do zhoustnutí."]
  },
  {
    id: 1732,
    name: "Tvaroh s ananasem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "ananas", amount: 80, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Ananas nakrájej na malé kousky.", "Tvaroh promíchej s medem a přidej ananas."]
  },
  {
    id: 1733,
    name: "Jahodové palačinkové rolky",
    category: "Odpolední svačina",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 45, unit: "g" },
      { name: "mléko", amount: 80, unit: "ml" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "jahody", amount: 60, unit: "g" },
      { name: "měkký tvaroh", amount: 40, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto a opeč tenkou palačinku.", "Namaž ji tvarohem a přidej nakrájené jahody.", "Zaroluj a nakrájej na kolečka."]
  },
  {
    id: 1734,
    name: "Banán s arašídovým máslem",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "arašídové máslo", amount: 15, unit: "g" }
    ],
    steps: ["Banán oloupej a nakrájej.", "Podávej s arašídovým máslem jako dipem."]
  },
  {
    id: 1735,
    name: "Jogurtový pohár s jablkem a skořicí",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "skořice", amount: 1, unit: "g" },
      { name: "dětské piškoty", amount: 15, unit: "g" }
    ],
    steps: ["Jablko nastrouhej a promíchej se skořicí.", "Do sklenice dej jogurt, jablko a rozdrcené piškoty."]
  },
  {
    id: 1736,
    name: "Tvarohové kuličky s kokosem",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "strouhaný kokos", amount: 20, unit: "g" },
      { name: "dětské piškoty", amount: 25, unit: "g" }
    ],
    steps: ["Piškoty rozdrť a smíchej s tvarohem.", "Vytvaruj malé kuličky.", "Obal je v kokosu a nech vychladit."]
  },
  {
    id: 1737,
    name: "Hruškové smoothie s jogurtem",
    category: "Odpolední svačina",
    time: 3,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 100, unit: "g" },
      { name: "mléko", amount: 80, unit: "ml" }
    ],
    steps: ["Hrušku omyj, oloupej a nakrájej.", "Rozmixuj ji s jogurtem a mlékem."]
  },
  {
    id: 1738,
    name: "Sýrový toust s jablkem",
    category: "Odpolední svačina",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "plátky" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "jablko", amount: 0.5, unit: "ks" }
    ],
    steps: ["Na toast polož sýr a tenké plátky jablka.", "Přiklop druhým plátkem a opeč v toastovači."]
  },
  {
    id: 1739,
    name: "Mrkvovo-banánové pyré",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "banán", amount: 0.5, unit: "ks" }
    ],
    steps: ["Mrkev oloupej, nakrájej a uvař doměkka.", "Rozmixuj ji s banánem do hladkého pyré."]
  },
  {
    id: 1740,
    name: "Křupavý chléb s ricottou",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "knäckebrot", amount: 3, unit: "ks" },
      { name: "ricotta", amount: 70, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Ricottu promíchej s medem.", "Namaž na knäckebrot a podávej."]
  },
  {
    id: 1741,
    name: "Zeleninový kuskusový salát",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "salátová okurka", amount: 60, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Zeleninu a sýr nakrájej.", "Vše promíchej s olejem."]
  },
  {
    id: 1742,
    name: "Pomazánka z červené čočky",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 70, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Čočku uvař doměkka a nech vychladnout.", "Rozmačkej ji a smíchej s jogurtem a česnekem.", "Namaž na chléb."]
  },
  {
    id: 1743,
    name: "Salát s vejcem a kukuřicí",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "kukuřice", amount: 60, unit: "g" },
      { name: "salátová okurka", amount: 70, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Přidej kukuřici a okurku.", "Promíchej s jogurtem."]
  },
  {
    id: 1744,
    name: "Tortilla s fazolovou pomazánkou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "červené fazole v konzervě", amount: 80, unit: "g" },
      { name: "lučina", amount: 30, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" }
    ],
    steps: ["Fazole rozmačkej a smíchej s lučinou.", "Namaž na tortillu.", "Přidej rajče, zabal a podávej."]
  },
  {
    id: 1745,
    name: "Ředkvičková pomazánka s vejcem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "ředkvičky", amount: 50, unit: "g" },
      { name: "měkký tvaroh", amount: 60, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a rozmačkej.", "Ředkvičky nastrouhej a smíchej s tvarohem a vejcem.", "Namaž na chléb."]
  },
  {
    id: 1746,
    name: "Salát z kuskusu a cizrny",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 50, unit: "g" },
      { name: "vařená cizrna", amount: 80, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Přidej propláchnutou cizrnu a nakrájené rajče.", "Zakápni olejem a promíchej."]
  },
  {
    id: 1747,
    name: "Chléb s tvarohovou pomazánkou a kukuřicí",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "kukuřice", amount: 30, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s kukuřicí.", "Namaž na chléb."]
  },
  {
    id: 1748,
    name: "Salát s mozzarellou a kukuřicí",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mozzarella", amount: 80, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "rajče", amount: 80, unit: "g" },
      { name: "chléb", amount: 50, unit: "g" }
    ],
    steps: ["Mozzarellu a rajče nakrájej.", "Přidej kukuřici a promíchej.", "Podávej s chlebem."]
  },
  {
    id: 1749,
    name: "Vajíčkový salát s hráškem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "mražený hrášek", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 35, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Vejce uvař natvrdo.", "Hrášek krátce povař a nech vychladnout.", "Vejce nakrájej, promíchej s hráškem a jogurtem a podávej s rohlíkem."]
  },
  {
    id: 1750,
    name: "Šunková pomazánka s cottage",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "cottage sýr", amount: 100, unit: "g" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Šunku nakrájej nadrobno.", "Smíchej s cottage a pažitkou.", "Podávej s chlebem."]
  },
  {
    id: 1751,
    name: "Kuřecí tortilla s kukuřicí",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "kuřecí prsa", amount: 90, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a opeč.", "Přidej kukuřici a sýr.", "Naplň tortillu, zabal a opeč na pánvi."]
  },
  {
    id: 1752,
    name: "Brambory s tvarohovým dipem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 250, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "pažitka", amount: 4, unit: "g" }
    ],
    steps: ["Brambory uvař doměkka.", "Tvaroh rozmíchej s jogurtem a pažitkou.", "Podávej teplé brambory s dipem."]
  },
  {
    id: 1753,
    name: "Zeleninové rizoto s cuketou",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "cuketa", amount: 100, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cuketu a mrkev nakrájej a podus na másle.", "Smíchej s rýží a posyp sýrem."]
  },
  {
    id: 1754,
    name: "Špagety s kuřecím masem a česnekem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "špagety", amount: 85, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "olivový olej", amount: 8, unit: "ml" },
      { name: "parmazán", amount: 15, unit: "g" }
    ],
    steps: ["Špagety uvař.", "Kuřecí maso nakrájej a opeč s česnekem na oleji.", "Promíchej se špagetami a posyp parmazánem."]
  },
  {
    id: 1755,
    name: "Zeleninové placičky z mrkve a brambor",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 120, unit: "g" },
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 20, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory a mrkev nastrouhej.", "Smíchej s vejcem a moukou.", "Vytvaruj placičky a opeč na pánvi."]
  },
  {
    id: 1756,
    name: "Těstoviny s kuřecím masem a špenátem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "mražený špenát", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Kuřecí maso opeč a přidej špenát.", "Přilij smetanu, provař a promíchej s těstovinami."]
  },
  {
    id: 1757,
    name: "Hrášková polévka s krutony",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mražený hrášek", amount: 150, unit: "g" },
      { name: "brambory", amount: 80, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "chléb", amount: 40, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Brambory a hrášek uvař doměkka.", "Rozmixuj s mlékem do krémové konzistence.", "Chléb nakrájej a opeč na másle jako krutony."]
  },
  {
    id: 1758,
    name: "Pánev s noky a brokolicí",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Brokolici uvař doměkka.", "Promíchej se smetanou a sýrem a krátce prohřej."]
  },
  {
    id: 1759,
    name: "Vaječné nudle s mrkví",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vaječné nudle", amount: 80, unit: "g" },
      { name: "mrkev", amount: 70, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Nudle uvař a slij.", "Mrkev nastrouhej a opeč na oleji.", "Přidej vejce, míchej do ztuhnutí a vmíchej nudle."]
  },
  {
    id: 1760,
    name: "Zeleninová pánev s cizrnou a rýží",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "vařená cizrna", amount: 100, unit: "g" },
      { name: "rýže", amount: 60, unit: "g" },
      { name: "cuketa", amount: 50, unit: "g" },
      { name: "červená paprika", amount: 50, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Zeleninu nakrájej a opeč na oleji.", "Přidej cizrnu, prohřej a podávej s rýží."]
  },
  {
    id: 1761,
    name: "Chléb s kuřecí pomazánkou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vařené kuřecí prso", amount: 80, unit: "g" },
      { name: "pomazánkové máslo", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 15, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Kuřecí maso najemno nasekej.", "Promíchej s pomazánkovým máslem a jogurtem.", "Namaž na chléb."]
  },
  {
    id: 1762,
    name: "Salát s bramborami a cottage",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "cottage sýr", amount: 100, unit: "g" },
      { name: "salátová okurka", amount: 50, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" }
    ],
    steps: ["Brambory uvař a nech vychladnout.", "Nakrájej je a smíchej s cottage a okurkou.", "Posyp pažitkou."]
  },
  {
    id: 1763,
    name: "Pomazánka z pečené mrkve",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 100, unit: "g" },
      { name: "lučina", amount: 50, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Mrkev uvař nebo opeč na pánvi doměkka.", "Rozmačkej ji a smíchej s lučinou.", "Namaž na chléb."]
  },
  {
    id: 1764,
    name: "Tortilla s vejcem a cottage",
    category: "Studená večeře",
    time: 12,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "cottage sýr", amount: 60, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Tortillu potřete cottage sýrem.", "Přidej vejce a rajče a zabal."]
  },
  {
    id: 1765,
    name: "Salát z těstovin a hrášku",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "mražený hrášek", amount: 60, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Hrášek krátce povař.", "Promíchej s těstovinami, sýrem a jogurtem."]
  },
  {
    id: 1766,
    name: "Chléb s pomazánkou z avokáda a tvarohu",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "avokádo", amount: 0.5, unit: "ks" },
      { name: "měkký tvaroh", amount: 50, unit: "g" },
      { name: "chléb", amount: 100, unit: "g" }
    ],
    steps: ["Avokádo rozmačkej.", "Promíchej s tvarohem.", "Namaž na chléb."]
  },
  {
    id: 1767,
    name: "Sýrový salát s jablkem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "eidam", amount: 60, unit: "g" },
      { name: "jablko", amount: 0.5, unit: "ks" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Sýr a jablko nakrájej na malé kousky.", "Promíchej s jogurtem.", "Podávej s rohlíkem."]
  },
  {
    id: 1768,
    name: "Cizrnový salát s okurkou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vařená cizrna", amount: 120, unit: "g" },
      { name: "salátová okurka", amount: 70, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" }
    ],
    steps: ["Cizrnu propláchni a nech okapat.", "Okurku a rajče nakrájej.", "Smíchej s jogurtem a podávej."]
  },
  {
    id: 1769,
    name: "Šunkové chlebíčky s vajíčkem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Chléb namaž máslem a přidej šunku.", "Ozdob plátky vejce."]
  },
  {
    id: 1770,
    name: "Tvarohová pomazánka s kukuřicí a pažitkou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "pažitka", amount: 4, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s kukuřicí.", "Přidej nasekanou pažitku.", "Namaž na chléb."]
  },
  {
    id: 1771,
    name: "Rychlá pánev s kuřecím masem a noky",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "bramborové noky", amount: 150, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a opeč.", "Přidej uvařené noky a smetanu.", "Posyp sýrem a krátce prohřej."]
  },
  {
    id: 1772,
    name: "Rajčatová rýže s mozzarellou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 100, unit: "g" },
      { name: "mozzarella", amount: 50, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cibuli krátce opeč a přidej rajčata.", "Promíchej s rýží a přidej mozzarellu."]
  },
  {
    id: 1773,
    name: "Bramborové placky se šunkou",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory nastrouhej a vymačkej.", "Přidej vejce, mouku a nakrájenou šunku.", "Opeč malé placky na pánvi."]
  },
  {
    id: 1774,
    name: "Špenátové těstoviny s ricottou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "mražený špenát", amount: 100, unit: "g" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Těstoviny uvař.", "Špenát prohřej s česnekem.", "Vmíchej ricottu a promíchej s těstovinami."]
  },
  {
    id: 1775,
    name: "Květákové placičky se sýrem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 150, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 25, unit: "g" }
    ],
    steps: ["Květák uvař doměkka a nasekej.", "Smíchej s vejcem, sýrem a strouhankou.", "Vytvaruj placičky a opeč na pánvi nebo v horkovzdušné fritéze."]
  },
  {
    id: 1776,
    name: "Kuskus s kuřecím masem a hráškem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 75, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "mražený hrášek", amount: 50, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso opeč na oleji.", "Přidej hrášek, prohřej a promíchej s kuskusem."]
  },
  {
    id: 1777,
    name: "Zeleninová polévka s krupkami",
    category: "Teplá večeře",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "ječmenné kroupy", amount: 40, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "brambory", amount: 70, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" }
    ],
    steps: ["Kroupy propláchni a dej vařit.", "Přidej nakrájenou mrkev a brambory.", "Nakonec přidej hrášek a vař do změknutí."]
  },
  {
    id: 1778,
    name: "Těstoviny s párkem a rajčaty",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "párek", amount: 70, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Párek nakrájej a opeč s rajčetem.", "Promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1779,
    name: "Cizrnové kari s rýží",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "vařená cizrna", amount: 120, unit: "g" },
      { name: "kokosové mléko", amount: 70, unit: "ml" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "kari koření", amount: 2, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cizrnu dej na pánev s kokosovým mlékem a kari.", "Krátce provař a podávej s rýží."]
  },
  {
    id: 1780,
    name: "Omeleta s brokolicí a sýrem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "brokolice", amount: 70, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Brokolici krátce povař.", "Vejce rozšlehej a nalij na pánev s máslem.", "Přidej brokolici a sýr a nech ztuhnout."]
  },
  {
    id: 1781,
    name: "Tvarohová pomazánka s kukuřicí",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "chléb", amount: 90, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s kukuřicí.", "Namaž na chléb."]
  },
  {
    id: 1782,
    name: "Salát s kuřecím masem a jogurtem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vařené kuřecí prso", amount: 80, unit: "g" },
      { name: "salátová okurka", amount: 60, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "chléb", amount: 50, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej.", "Zeleninu omyj a nakrájej.", "Smíchej s jogurtem a podávej s chlebem."]
  },
  {
    id: 1783,
    name: "Chléb s ricottou a rajčetem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 100, unit: "g" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "rajče", amount: 70, unit: "g" }
    ],
    steps: ["Chléb namaž ricottou.", "Přidej nakrájené rajče."]
  },
  {
    id: 1784,
    name: "Salát z brambor a červené řepy",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 150, unit: "g" },
      { name: "vařená červená řepa", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" }
    ],
    steps: ["Brambory uvař a nech vychladnout.", "Řepu a brambory nakrájej.", "Přidej uvařené vejce a jogurt a promíchej."]
  },
  {
    id: 1785,
    name: "Tortilla s mozzarellou a bazalkou",
    category: "Studená večeře",
    time: 8,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "mozzarella", amount: 70, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "bazalka", amount: 2, unit: "g" }
    ],
    steps: ["Mozzarellu a rajče nakrájej.", "Rozlož na tortillu a přidej bazalku.", "Zabal a podávej."]
  },
  {
    id: 1786,
    name: "Fazolová pomazánka s mrkví",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "bílé fazole v konzervě", amount: 100, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Fazole propláchni a rozmačkej.", "Vmíchej najemno nastrouhanou mrkev a olej.", "Namaž na chléb."]
  },
  {
    id: 1787,
    name: "Cottage salát s paprikou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "cottage sýr", amount: 150, unit: "g" },
      { name: "červená paprika", amount: 60, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Papriku nakrájej na malé kousky.", "Smíchej s cottage sýrem.", "Podávej s rohlíkem."]
  },
  {
    id: 1788,
    name: "Vaječná pomazánka s cottage",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "cottage sýr", amount: 80, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nasekej.", "Promíchej s cottage a pažitkou.", "Namaž na chléb."]
  },
  {
    id: 1789,
    name: "Salát s těstovinami a mozzarellou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Přidej nakrájenou mozzarellu a rajče.", "Zakápni olejem a promíchej."]
  },
  {
    id: 1790,
    name: "Tvarohová pomazánka s paprikou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" },
      { name: "chléb", amount: 90, unit: "g" }
    ],
    steps: ["Papriku nakrájej nadrobno.", "Smíchej s tvarohem.", "Namaž na chléb."]
  },
  {
    id: 1791,
    name: "Kuřecí nudličky s cuketou a kuskusem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "cuketa", amount: 80, unit: "g" },
      { name: "kuskus", amount: 75, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso nakrájej a opeč na oleji.", "Přidej cuketu, krátce podus a podávej s kuskusem."]
  },
  {
    id: 1792,
    name: "Sýrové těstoviny s hráškem",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "mražený hrášek", amount: 60, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" }
    ],
    steps: ["Těstoviny uvař a ke konci přidej hrášek.", "Mléko zahřej a vmíchej nastrouhaný sýr.", "Promíchej s těstovinami."]
  },
  {
    id: 1793,
    name: "Bramborová pánev s vejcem a špenátem",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mražený špenát", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Na pánvi prohřej špenát a přidej brambory.", "Přidej vejce a míchej do ztuhnutí."]
  },
  {
    id: 1794,
    name: "Rajčatová polenta s mozzarellou",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "polenta", amount: 70, unit: "g" },
      { name: "voda", amount: 200, unit: "ml" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "mozzarella", amount: 50, unit: "g" }
    ],
    steps: ["Polentu uvař ve vodě podle návodu.", "Rajče nakrájej a krátce prohřej na pánvi.", "Polentu podávej s rajčetem a mozzarellou."]
  },
  {
    id: 1795,
    name: "Kuřecí pánev s bramborem a mrkví",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej.", "Kuřecí maso opeč na oleji.", "Přidej mrkev a brambory a krátce společně prohřej."]
  },
  {
    id: 1796,
    name: "Těstoviny s rajčaty a ricottou",
    category: "Teplá večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 85, unit: "g" },
      { name: "rajče", amount: 120, unit: "g" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Těstoviny uvař.", "Rajče nakrájej a prohřej s česnekem.", "Vmíchej ricottu a promíchej s těstovinami."]
  },
  {
    id: 1797,
    name: "Hráškové placičky s bramborem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mražený hrášek", amount: 100, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" }
    ],
    steps: ["Hrášek a brambory uvař doměkka.", "Rozmačkej a smíchej s vejcem a strouhankou.", "Vytvaruj placičky a opeč na pánvi."]
  },
  {
    id: 1798,
    name: "Rýžové nudle s vejcem a zeleninou",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "rýžové nudle", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "cuketa", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Nudle připrav podle návodu.", "Zeleninu nakrájej na tenké proužky a opeč na oleji.", "Přidej vejce, míchej do ztuhnutí a promíchej s nudlemi."]
  },
  {
    id: 1799,
    name: "Květáková polévka s bramborem",
    category: "Teplá večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 120, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Květák a brambory nakrájej a uvař doměkka.", "Část zeleniny rozmixuj.", "Přidej mléko a máslo a krátce prohřej."]
  },
  {
    id: 1800,
    name: "Sýrová tortilla s brokolicí",
    category: "Teplá večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "brokolice", amount: 80, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "lučina", amount: 20, unit: "g" }
    ],
    steps: ["Brokolici krátce povař a nasekej.", "Tortillu namaž lučinou a přidej brokolici se sýrem.", "Přelož a opeč na pánvi, dokud se sýr nerozpustí."]
  }
  ,
  {
    id: 1801,
    name: "Tvarohové lívance s jablkem",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 50, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "mléko", amount: 30, unit: "ml" }
    ],
    steps: ["Tvaroh smíchej s vejcem, moukou a mlékem.", "Jablko nastrouhej a vmíchej do těsta.", "Na pánvi opeč malé lívance z obou stran."]
  },
  {
    id: 1802,
    name: "Sýrová omeleta s rajčetem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "rajče", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Vejce rozšlehej a nalij na pánev s máslem.", "Přidej nastrouhaný sýr a nakrájené rajče.", "Opeč omeletu a podávej s chlebem."]
  },
  {
    id: 1803,
    name: "Banánový toust s arašídovým máslem",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "banán", amount: 1, unit: "ks" },
      { name: "arašídové máslo", amount: 20, unit: "g" }
    ],
    steps: ["Toastový chléb lehce opeč.", "Potři arašídovým máslem.", "Přidej kolečka banánu a přiklop druhým toastem."]
  },
  {
    id: 1804,
    name: "Jogurtová miska s hruškou",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "kukuřičné lupínky", amount: 30, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Jogurt dej do misky.", "Hrušku nakrájej na malé kousky.", "Přidej lupínky a trochu medu."]
  },
  {
    id: 1805,
    name: "Bramborové placičky se sýrem",
    category: "Snídaně",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Brambory uvař a nastrouhej.", "Smíchej je s vejcem, sýrem a moukou.", "Vytvaruj placičky a opeč je na oleji."]
  },
  {
    id: 1806,
    name: "Šunkové muffiny bez trouby",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "mléko", amount: 20, unit: "ml" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Vejce prošlehej s mlékem.", "Přidej nakrájenou šunku a sýr.", "Směs nalij do vymazaných silikonových formiček a připrav v horkovzdušné fritéze při 160 °C asi 10 minut."]
  },
  {
    id: 1807,
    name: "Krupicová kaše s kakaem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "cukr", amount: 5, unit: "g" }
    ],
    steps: ["Mléko zahřej v kastrůlku.", "Za stálého míchání přisyp krupičku a vař do zhoustnutí.", "Přidej máslo a posyp kakaem s cukrem."]
  },
  {
    id: 1808,
    name: "Palačinky s tvarohovou náplní",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "cukr", amount: 5, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto.", "Na pánvi usmaž tenké palačinky.", "Tvaroh oslaď, naplň jím palačinky a zaroluj."]
  },
  {
    id: 1809,
    name: "Teplý sendvič s mozzarellou",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "rajče", amount: 1, unit: "ks" },
      { name: "bazalka", amount: 2, unit: "g" }
    ],
    steps: ["Na chléb polož plátky mozzarelly a rajčete.", "Přidej bazalku a přiklop druhým plátkem.", "Opeč v toastovači, dokud se sýr nerozpustí."]
  },
  {
    id: 1810,
    name: "Jablečný tvarohový krém",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s jogurtem.", "Jablko nastrouhej najemno.", "Vmíchej ho do krému a dochuť skořicí."]
  },
  {
    id: 1811,
    name: "Vaječná pomazánka s pažitkou",
    category: "Dopolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "chléb", amount: 70, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nech vychladnout.", "Rozmačkej je s pomazánkovým máslem.", "Přidej pažitku a podávej s chlebem."]
  },
  {
    id: 1812,
    name: "Banánové tvarohové kuličky",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "banán", amount: 1, unit: "ks" },
      { name: "dětské piškoty", amount: 30, unit: "g" },
      { name: "kokos", amount: 10, unit: "g" }
    ],
    steps: ["Banán rozmačkej a smíchej s tvarohem.", "Přidej rozdrcené piškoty.", "Vytvaruj kuličky a obal je v kokosu."]
  },
  {
    id: 1813,
    name: "Jablečné tousty se skořicí",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Jablko nakrájej na tenké plátky.", "Polož ho na chléb a lehce posyp skořicí.", "Přiklop druhým plátkem a opeč v toastovači."]
  },
  {
    id: 1814,
    name: "Mrkvová pomazánka se sýrem",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "lučina", amount: 50, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" },
      { name: "chléb", amount: 70, unit: "g" }
    ],
    steps: ["Mrkev nastrouhej najemno.", "Smíchej ji s lučinou a nastrouhaným sýrem.", "Namaž na chléb."]
  },
  {
    id: 1815,
    name: "Jogurt s broskví a sušenkami",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "broskev", amount: 1, unit: "ks" },
      { name: "dětské sušenky", amount: 25, unit: "g" }
    ],
    steps: ["Broskev omyj a nakrájej.", "Jogurt dej do misky.", "Přidej broskev a rozdrcené sušenky."]
  },
  {
    id: 1816,
    name: "Šunkové rolky se sýrem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "šunka", amount: 60, unit: "g" },
      { name: "plátkový sýr", amount: 40, unit: "g" },
      { name: "okurka", amount: 80, unit: "g" }
    ],
    steps: ["Na plátky šunky polož plátky sýra.", "Zaroluj je do malých rolek.", "Podávej s nakrájenou okurkou."]
  },
  {
    id: 1817,
    name: "Hruškový koktejl s mlékem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Hrušku oloupej a nakrájej.", "Vlož ji do mixéru s mlékem a jogurtem.", "Rozmixuj dohladka a případně lehce oslaď."]
  },
  {
    id: 1818,
    name: "Křupavé sýrové trojúhelníky",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "eidam", amount: 50, unit: "g" },
      { name: "šunka", amount: 30, unit: "g" }
    ],
    steps: ["Tortillu posyp sýrem a přidej šunku.", "Přelož ji napůl a opeč na suché pánvi.", "Nakrájej na trojúhelníky."]
  },
  {
    id: 1819,
    name: "Tvaroh s kakaem a banánem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "banán", amount: 1, unit: "ks" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "mléko", amount: 20, unit: "ml" }
    ],
    steps: ["Tvaroh rozmíchej s mlékem.", "Přidej kakao a rozmačkaný banán.", "Promíchej a podávej."]
  },
  {
    id: 1820,
    name: "Okurkové jednohubky s pomazánkovým sýrem",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "okurka", amount: 150, unit: "g" },
      { name: "pomazánkové máslo", amount: 50, unit: "g" },
      { name: "šunka", amount: 30, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" }
    ],
    steps: ["Okurku nakrájej na silnější kolečka.", "Pomazánkové máslo promíchej s pažitkou.", "Na kolečka dej pomazánku a kousek šunky."]
  },
  {
    id: 1821,
    name: "Kuřecí nudličky na paprice s rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "sladká paprika", amount: 3, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Rýži uvař podle návodu.", "Kuřecí maso nakrájej a opeč s cibulí.", "Přidej papriku, trochu vody a smetanu. Krátce povař a podávej s rýží."]
  },
  {
    id: 1822,
    name: "Těstoviny s rajčatovou omáčkou a mozzarellou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "krájená rajčata v plechovce", amount: 150, unit: "g" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Na oleji krátce opeč česnek, přidej rajčata a pár minut vař.", "Smíchej s těstovinami a podávej s mozzarellou."]
  },
  {
    id: 1823,
    name: "Bramborový guláš s párkem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 250, unit: "g" },
      { name: "párek", amount: 80, unit: "g" },
      { name: "cibule", amount: 50, unit: "g" },
      { name: "sladká paprika", amount: 3, unit: "g" },
      { name: "hladká mouka", amount: 10, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Cibuli osmahni na oleji.", "Přidej papriku, brambory a vodu.", "Vař doměkka, zahusti moukou rozmíchanou ve vodě a přidej kolečka párku."]
  },
  {
    id: 1824,
    name: "Zapečené těstoviny se šunkou na pánvi",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "šunka", amount: 60, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mléko", amount: 40, unit: "ml" }
    ],
    steps: ["Těstoviny uvař a sceď.", "Na pánvi prohřej šunku s těstovinami.", "Přilij vejce rozmíchané s mlékem, posyp sýrem a pod pokličkou nech zatuhnout."]
  },
  {
    id: 1825,
    name: "Čočková polévka s mrkví",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 70, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Na oleji osmahni cibuli a mrkev.", "Přidej brambory, čočku a vodu.", "Vař asi 20 minut, dokud vše nezměkne. Osol podle chuti."]
  },
  {
    id: 1826,
    name: "Kuřecí rizoto s hráškem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "rýže", amount: 80, unit: "g" },
      { name: "mražený hrášek", amount: 50, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař doměkka.", "Kuřecí maso nakrájej a opeč na oleji.", "Přidej mrkev, hrášek a trochu vody. Po změknutí promíchej s rýží a sýrem."]
  },
  {
    id: 1827,
    name: "Zeleninové placičky s bramborovou kaší",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 100, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 30, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Cuketu a mrkev nastrouhej a vymačkej.", "Smíchej s vejcem a strouhankou, vytvaruj placičky a opeč na pánvi.", "Brambory uvař a rozšťouchej s mlékem a máslem."]
  },
  {
    id: 1828,
    name: "Krémová brokolicová polévka",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brokolice", amount: 180, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Na másle osmahni cibuli.", "Přidej brokolici, brambory a vodu.", "Uvař doměkka, rozmixuj a zjemni smetanou."]
  },
  {
    id: 1829,
    name: "Vepřové nudličky s kuskusem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "paprika", amount: 70, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Maso nakrájej na nudličky a opeč s cibulí.", "Přidej papriku, podlij a podus doměkka. Podávej s kuskusem."]
  },
  {
    id: 1830,
    name: "Zeleninové lečo s vejcem a chlebem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "paprika", amount: 100, unit: "g" },
      { name: "rajče", amount: 120, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "chléb", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli opeč na oleji.", "Přidej papriku a rajčata a podus.", "Vmíchej vejce, nech je zatuhnout a podávej s chlebem."]
  },
  {
    id: 1831,
    name: "Masové kuličky v rajčatové omáčce s rýží",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 120, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "krájená rajčata", amount: 150, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 15, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" }
    ],
    steps: ["Mleté maso smíchej s vejcem a strouhankou a vytvaruj kuličky.", "Kuličky opeč na pánvi a přidej cibuli s rajčaty.", "Podlij trochou vody, podus a podávej s uvařenou rýží."]
  },
  {
    id: 1832,
    name: "Bramborové noky se špenátem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "mražený špenát", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Špenát prohřej s česnekem a smetanou.", "Vmíchej noky a posyp sýrem."]
  },
  {
    id: 1833,
    name: "Kuřecí maso na žampionech",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 60, unit: "ml" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař podle návodu.", "Kuřecí maso nakrájej a opeč s cibulí.", "Přilij smetanu, dochuť a krátce povař. Podávej s rýží."]
  },
  {
    id: 1834,
    name: "Fazolový guláš s chlebem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červené fazole v plechovce", amount: 150, unit: "g" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "krájená rajčata", amount: 100, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" }
    ],
    steps: ["Cibuli osmahni v hrnci.", "Přidej brambory, rajčata a trochu vody.", "Po změknutí brambor vmíchej fazole, prohřej a podávej s chlebem."]
  },
  {
    id: 1835,
    name: "Těstoviny s kuřecím masem a kukuřicí",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Kuřecí maso nakrájej a opeč.", "Přidej kukuřici a smetanu, promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1836,
    name: "Rýžový nákyp s meruňkami na pánvi",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 70, unit: "g" },
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "meruňky", amount: 80, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař v mléce doměkka a nech trochu vychladnout.", "Vmíchej vejce, cukr a nakrájené meruňky.", "Směs dej na máslem vymazanou pánev, přiklop a na mírném ohni nech zpevnit."]
  },
  {
    id: 1837,
    name: "Krůtí maso s bramborami a mrkví",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 120, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka.", "Krůtí maso opeč na oleji a přidej mrkev s trochou vody.", "Podus do změknutí a podávej s bramborami a kouskem másla."]
  },
  {
    id: 1838,
    name: "Kuskus se zeleninou a balkánským sýrem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 80, unit: "g" },
      { name: "cuketa", amount: 60, unit: "g" },
      { name: "paprika", amount: 60, unit: "g" },
      { name: "balkánský sýr", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Zeleninu nakrájej a krátce opeč na oleji.", "Smíchej s kuskusem a rozdrob navrch sýr."]
  },
  {
    id: 1839,
    name: "Vaječné nudle s hráškem a sýrem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vaječné nudle", amount: 90, unit: "g" },
      { name: "mražený hrášek", amount: 70, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Nudle uvař podle návodu.", "Hrášek krátce povař a sceď.", "Nudle promíchej s máslem, hráškem a nastrouhaným sýrem."]
  },
  {
    id: 1840,
    name: "Kuřecí karbanátek s bramborovou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 130, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" }
    ],
    steps: ["Maso smíchej s vejcem a strouhankou a vytvaruj karbanátek.", "Opeč ho na pánvi z obou stran a dodělej pod pokličkou.", "Brambory uvař a rozšťouchej s mlékem."]
  },
  {
    id: 1841,
    name: "Zeleninové rizoto s vejcem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Rýži uvař doměkka.", "Mrkev a hrášek uvař nebo podus.", "Vše promíchej, přidej vejce připravené na pánvi a posyp sýrem."]
  },
  {
    id: 1842,
    name: "Pórková polévka s bramborem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "pórek", amount: 80, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "mléko", amount: 50, unit: "ml" },
      { name: "hladká mouka", amount: 5, unit: "g" }
    ],
    steps: ["Pórek nakrájej a krátce osmahni na másle.", "Přidej brambory a vodu a vař doměkka.", "Mouku rozmíchej v mléce, přilij do polévky a krátce provař."]
  },
  {
    id: 1843,
    name: "Vepřové kostky na kmíně s těstovinami",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 130, unit: "g" },
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "kmín", amount: 2, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Maso nakrájej na kostky a opeč s cibulí.", "Přidej kmín, podlij vodou a duste doměkka.", "Těstoviny uvař a podávej s masem a šťávou."]
  },
  {
    id: 1844,
    name: "Tortilla s kuřecím masem a zeleninou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "ledový salát", amount: 30, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Kuřecí maso nakrájej a opeč na pánvi.", "Tortillu potřete jogurtem a přidej salát, rajče a maso.", "Zabal a krátce opeč na suché pánvi."]
  },
  {
    id: 1845,
    name: "Bramborové šišky s mákem",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "hrubá mouka", amount: 70, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "mletý mák", amount: 20, unit: "g" },
      { name: "cukr", amount: 10, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Vypracuj těsto, vytvaruj šišky a uvař je ve vroucí vodě.", "Podávej s máslem, mákem a cukrem."]
  },
  {
    id: 1846,
    name: "Kuřecí směs s paprikou a chlebem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "paprika", amount: 80, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "rajčatový protlak", amount: 15, unit: "g" },
      { name: "chléb", amount: 70, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Maso nakrájej a opeč na oleji.", "Přidej cibuli, papriku a protlak.", "Podlij trochou vody, krátce podus a podávej s chlebem."]
  },
  {
    id: 1847,
    name: "Frittata s bramborami a špenátem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "brambory", amount: 120, unit: "g" },
      { name: "mražený špenát", amount: 50, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory nakrájej na malé kostičky a předvař.", "Na pánvi prohřej špenát a přidej brambory.", "Zalij rozšlehanými vejci, posyp sýrem a pod pokličkou nech ztuhnout."]
  },
  {
    id: 1848,
    name: "Rajčatová polévka s rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "krájená rajčata", amount: 180, unit: "g" },
      { name: "rýže", amount: 35, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "cukr", amount: 3, unit: "g" }
    ],
    steps: ["Na másle osmahni cibuli.", "Přidej rajčata, vodu a rýži.", "Vař, dokud rýže nezměkne, a dochuť špetkou cukru."]
  },
  {
    id: 1849,
    name: "Sýrové noky s hráškem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "mražený hrášek", amount: 60, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 35, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Hrášek krátce povař a sceď.", "V kastrůlku zahřej smetanu se sýrem, přidej noky a hrášek."]
  },
  {
    id: 1850,
    name: "Domácí kuřecí stripsy s bramborami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 30, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Maso nakrájej na proužky.", "Obal je ve vejci a strouhance.", "Připrav v horkovzdušné fritéze při 190 °C asi 12–15 minut a podávej s vařenými bramborami."]
  },
  {
    id: 1851,
    name: "Cizrnové kari s rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "cizrna v plechovce", amount: 150, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "krájená rajčata", amount: 100, unit: "g" },
      { name: "kokosové mléko", amount: 50, unit: "ml" },
      { name: "kari koření", amount: 3, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cizrnu propláchni a dej do hrnce s rajčaty a kari.", "Přidej kokosové mléko, krátce povař a podávej s rýží."]
  },
  {
    id: 1852,
    name: "Těstovinový salát s vejcem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Vejce uvař natvrdo a nakrájej.", "Smíchej s kukuřicí, okurkou a jogurtem."]
  },
  {
    id: 1853,
    name: "Vepřové maso na mrkvi s bramborem",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Maso nakrájej a opeč na oleji.", "Přidej mrkev, trochu vody a duste doměkka.", "Podávej s vařenými bramborami a kouskem másla."]
  },
  {
    id: 1854,
    name: "Květákové placičky s jogurtovým dipem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 180, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Květák uvař doměkka a rozmačkej.", "Smíchej s vejcem a strouhankou, vytvaruj placičky a opeč.", "Jogurt promíchej s trochou česneku a podávej jako dip."]
  },
  {
    id: 1855,
    name: "Kuřecí nudličky se smetanovým kuskusem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Maso nakrájej a opeč s nastrouhanou mrkví.", "Přidej smetanu, krátce prohřej a podávej s kuskusem."]
  },
  {
    id: 1856,
    name: "Špenátové palačinky se sýrem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mražený špenát", amount: 60, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" }
    ],
    steps: ["Špenát rozmraz a vmíchej do těsta z mouky, mléka a vejce.", "Na pánvi usmaž palačinky.", "Naplň je nastrouhaným sýrem a přehni."]
  },
  {
    id: 1857,
    name: "Rýže s kuřecím masem a rajčaty",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 75, unit: "g" },
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso opeč s cibulí.", "Přidej nakrájená rajčata, krátce podus a promíchej s rýží."]
  },
  {
    id: 1858,
    name: "Bramborová polévka s vejcem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "majoránka", amount: 1, unit: "g" }
    ],
    steps: ["Brambory a mrkev nakrájej a dej vařit do vody.", "Když zelenina změkne, přidej majoránku.", "Do polévky vmíchej rozšlehané vejce a krátce povař."]
  },
  {
    id: 1859,
    name: "Tortilla s fazolemi a sýrem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "červené fazole", amount: 80, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "rajčatový protlak", amount: 10, unit: "g" }
    ],
    steps: ["Fazole propláchni a smíchej s kukuřicí a protlakem.", "Směs dej na tortillu a posyp sýrem.", "Přehni a opeč na pánvi z obou stran."]
  },
  {
    id: 1860,
    name: "Domácí noky s rajčatovou omáčkou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 150, unit: "g" },
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Uvařené brambory nastrouhej a smíchej s moukou a vejcem.", "Těsto nakrájej na malé noky a uvař ve vroucí vodě.", "Rajčata krátce povař, přidej noky a posyp sýrem."]
  },
  {
    id: 1861,
    name: "Salát s kuřecím masem a těstovinami",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "ledový salát", amount: 40, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Kuřecí maso opeč a nakrájej.", "Smíchej se zeleninou a jogurtem."]
  },
  {
    id: 1862,
    name: "Krupicové noky v zeleninové polévce",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "petržel", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Z vejce a krupičky připrav hustší těstíčko.", "Mrkev a petržel nakrájej a uvař ve vodě.", "Do polévky lžičkou vkládej noky a vař, dokud nevyplavou a nezměknou."]
  },
  {
    id: 1863,
    name: "Kuřecí maso s brokolicí a bramborami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka.", "Kuřecí maso opeč na oleji a dodělej pod pokličkou.", "Brokolici uvař v páře a podávej s masem a bramborami."]
  },
  {
    id: 1864,
    name: "Zeleninové těstoviny s ricottou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "cuketa", amount: 70, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Cuketu a mrkev nakrájej a krátce opeč.", "Vmíchej ricottu a těstoviny, případně přidej trochu vody z vaření."]
  },
  {
    id: 1865,
    name: "Rychlá čočka s vejcem a chlebem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 70, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "chléb", amount: 60, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Čočku propláchni a uvař doměkka.", "Cibuli osmahni a vmíchej do čočky.", "Podávej s vejcem uvařeným natvrdo a chlebem."]
  },
  {
    id: 1866,
    name: "Vepřové nudličky se zelenými fazolkami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "zelené fazolky", amount: 100, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Maso nakrájej na nudličky a opeč s cibulí.", "Přidej fazolky, trochu vody a duste doměkka."]
  },
  {
    id: 1867,
    name: "Květáková polévka s krupicí",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 150, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "dětská krupička", amount: 15, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" },
      { name: "mléko", amount: 30, unit: "ml" }
    ],
    steps: ["Květák a mrkev nakrájej a uvař doměkka.", "Krupičku rozmíchej v mléce.", "Přilij do polévky a za míchání krátce provař."]
  },
  {
    id: 1868,
    name: "Kuřecí karí nudle",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýžové nudle", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "kokosové mléko", amount: 50, unit: "ml" },
      { name: "kari koření", amount: 2, unit: "g" }
    ],
    steps: ["Nudle připrav podle návodu.", "Kuřecí maso a mrkev nakrájej a opeč.", "Přidej kari a kokosové mléko, krátce povař a smíchej s nudlemi."]
  },
  {
    id: 1869,
    name: "Bramborové placky plněné šunkou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "olej", amount: 10, unit: "ml" }
    ],
    steps: ["Uvařené brambory nastrouhej a smíchej s moukou.", "Z těsta vytvoř dvě placky, naplň šunkou a sýrem a spoj.", "Opeč na pánvi z obou stran."]
  },
  {
    id: 1870,
    name: "Rajčatové fazole s vejcem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bílé fazole v plechovce", amount: 150, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "chléb", amount: 50, unit: "g" }
    ],
    steps: ["Cibuli osmahni a přidej rajčata.", "Vmíchej propláchnuté fazole a prohřej.", "Navrch připrav vejce a podávej s chlebem."]
  },
  {
    id: 1871,
    name: "Šunkový salát s těstovinami",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Šunku a okurku nakrájej.", "Smíchej s kukuřicí a jogurtem."]
  },
  {
    id: 1872,
    name: "Rýže s vejcem a zeleninou po domácku",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař a nech okapat.", "Mrkev s hráškem krátce podus na pánvi.", "Přidej vejce, míchej do ztuhnutí a vmíchej rýži."]
  },
  {
    id: 1873,
    name: "Kuřecí maso s jemnou sýrovou omáčkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "mléko", amount: 80, unit: "ml" },
      { name: "hladká mouka", amount: 5, unit: "g" },
      { name: "těstoviny", amount: 70, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Kuřecí maso opeč na pánvi a dodělej doměkka.", "Mléko zahřej, vmíchej mouku a sýr a míchej do zhoustnutí. Podávej s masem a těstovinami."]
  },
  {
    id: 1874,
    name: "Zeleninová pánev s bramborami a sýrem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "cuketa", amount: 60, unit: "g" },
      { name: "paprika", amount: 60, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej na kostičky.", "Zeleninu opeč na pánvi a přidej brambory.", "Posyp sýrem a pod pokličkou nech rozpustit."]
  },
  {
    id: 1875,
    name: "Mleté maso s rajčaty a kuskusem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 120, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Mleté maso opeč s cibulí.", "Přidej rajčata, podus a podávej s kuskusem."]
  },
  {
    id: 1876,
    name: "Brokolicové těstoviny se smetanou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "česnek", amount: 1, unit: "stroužek" }
    ],
    steps: ["Těstoviny uvař a brokolici krátce povař.", "Česnek prohřej se smetanou.", "Přidej brokolici a těstoviny, promíchej a posyp sýrem."]
  },
  {
    id: 1877,
    name: "Vepřové maso s hráškovou rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "hrášek", amount: 60, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař s hráškem.", "Maso nakrájej na menší kousky a opeč s cibulí.", "Podlij trochou vody a duste doměkka. Podávej s rýží."]
  },
  {
    id: 1878,
    name: "Zeleninová omeleta s bramborami",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "brambory", amount: 100, unit: "g" },
      { name: "paprika", amount: 40, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Brambory předvař a nakrájej.", "Na pánvi prohřej zeleninu s bramborami.", "Zalij vejci, posyp sýrem a pod pokličkou nech zatuhnout."]
  },
  {
    id: 1879,
    name: "Krupoto s mrkví a sýrem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "ječná kroupa", amount: 70, unit: "g" },
      { name: "mrkev", amount: 70, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Kroupy uvař doměkka podle návodu.", "Na másle podus cibuli s mrkví.", "Vmíchej kroupy a nastrouhaný sýr."]
  },
  {
    id: 1880,
    name: "Kuřecí řízek v kukuřičné strouhance",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "kukuřičná strouhanka", amount: 30, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Maso naklepej na tenčí plátek.", "Obal ve vejci a kukuřičné strouhance.", "Připrav v horkovzdušné fritéze při 190 °C asi 12–15 minut a podávej s bramborami."]
  },
  {
    id: 1881,
    name: "Tvarohová pomazánka s ředkvičkami",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "ředkvičky", amount: 50, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "chléb", amount: 70, unit: "g" }
    ],
    steps: ["Ředkvičky nastrouhej najemno.", "Smíchej je s tvarohem a pažitkou.", "Namaž na chléb."]
  },
  {
    id: 1882,
    name: "Jahodový jogurtový pohár",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "jahody", amount: 80, unit: "g" },
      { name: "dětské piškoty", amount: 25, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Jahody omyj a nakrájej.", "Do skleničky vrstvi jogurt, piškoty a jahody.", "Podle chuti lehce oslaď."]
  },
  {
    id: 1883,
    name: "Domácí banánová zmrzlina",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 80, unit: "g" },
      { name: "kakao", amount: 5, unit: "g" }
    ],
    steps: ["Zmražený banán nakrájej na menší kousky.", "Rozmixuj ho s jogurtem a kakaem.", "Podávej ihned jako krémovou zmrzlinu."]
  },
  {
    id: 1884,
    name: "Jablečné placičky",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Jablko nastrouhej.", "Smíchej ho s vejcem, moukou a mlékem.", "Na pánvi opeč malé placičky a posyp skořicí."]
  },
  {
    id: 1885,
    name: "Sýrová pomazánka s paprikou",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "lučina", amount: 60, unit: "g" },
      { name: "červená paprika", amount: 40, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Papriku nakrájej najemno.", "Smíchej ji s lučinou a nastrouhaným sýrem.", "Podávej s rohlíkem."]
  },
  {
    id: 1886,
    name: "Tvarohový dezert s kakaovými piškoty",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "mléko", amount: 30, unit: "ml" },
      { name: "kakao", amount: 5, unit: "g" },
      { name: "dětské piškoty", amount: 30, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej s mlékem a kakaem.", "Piškoty nalámej na menší kousky.", "Vrstvi do skleničky a nech krátce odležet."]
  },
  {
    id: 1887,
    name: "Mrkvové hranolky s jogurtovým dipem",
    category: "Odpolední svačina",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 150, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Mrkev nakrájej na hranolky a promíchej s olejem.", "V horkovzdušné fritéze připrav při 190 °C asi 12–15 minut.", "Jogurt smíchej s trochou česneku a podávej jako dip."]
  },
  {
    id: 1888,
    name: "Hruškový tvaroh s piškoty",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "dětské piškoty", amount: 25, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej dohladka.", "Hrušku nakrájej na malé kousky.", "Podávej s piškoty."]
  },
  {
    id: 1889,
    name: "Domácí sýrové krekry z tortilly",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "sladká paprika", amount: 1, unit: "g" }
    ],
    steps: ["Tortillu nakrájej na malé trojúhelníky.", "Posyp sýrem a špetkou papriky.", "V horkovzdušné fritéze opeč při 170 °C asi 4–5 minut."]
  },
  {
    id: 1890,
    name: "Banánové mléčné smoothie",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "mléko", amount: 200, unit: "ml" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "arašídové máslo", amount: 10, unit: "g" }
    ],
    steps: ["Banán oloupej a nakrájej.", "Vlož všechny suroviny do mixéru.", "Rozmixuj dohladka a podávej vychlazené."]
  },
  {
    id: 1891,
    name: "Chléb s tuňákovou pomazánkou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tuňák ve vlastní šťávě", amount: 80, unit: "g" },
      { name: "pomazánkové máslo", amount: 40, unit: "g" },
      { name: "cibule", amount: 10, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Tuňáka slij a rozmačkej vidličkou.", "Smíchej s pomazánkovým máslem a najemno nakrájenou cibulí.", "Namaž na chléb."]
  },
  {
    id: 1892,
    name: "Těstovinový salát se sýrem a okurkou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "okurka", amount: 60, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "kukuřice", amount: 30, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Sýr a okurku nakrájej na kostičky.", "Smíchej s kukuřicí a jogurtem."]
  },
  {
    id: 1893,
    name: "Vajíčková pomazánka s mrkví",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a rozmačkej.", "Přidej nastrouhanou mrkev a pomazánkové máslo.", "Promíchej a podávej s chlebem."]
  },
  {
    id: 1894,
    name: "Tortilla s lučinou a šunkou",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "lučina", amount: 40, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "ledový salát", amount: 30, unit: "g" },
      { name: "okurka", amount: 40, unit: "g" }
    ],
    steps: ["Tortillu potřete lučinou.", "Přidej šunku, salát a okurku.", "Zaroluj a rozkroj napůl."]
  },
  {
    id: 1895,
    name: "Bramborový salát s vejcem",
    category: "Studená večeře",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "kyselá okurka", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "hořčice", amount: 5, unit: "g" }
    ],
    steps: ["Brambory uvař ve slupce a nech vychladnout.", "Vejce uvař natvrdo a nakrájej.", "Vše smíchej s okurkou, jogurtem a hořčicí."]
  },
  {
    id: 1896,
    name: "Řecký salát s balkánským sýrem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "rajče", amount: 100, unit: "g" },
      { name: "okurka", amount: 100, unit: "g" },
      { name: "paprika", amount: 50, unit: "g" },
      { name: "balkánský sýr", amount: 50, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "chléb", amount: 50, unit: "g" }
    ],
    steps: ["Zeleninu nakrájej na větší kousky.", "Přidej rozdrobený balkánský sýr.", "Zakápni olejem a podávej s chlebem."]
  },
  {
    id: 1897,
    name: "Šunková pomazánka s tvarohem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "šunka", amount: 60, unit: "g" },
      { name: "měkký tvaroh", amount: 70, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Šunku nakrájej najemno.", "Smíchej s tvarohem, jogurtem a pažitkou.", "Podávej s rohlíkem."]
  },
  {
    id: 1898,
    name: "Cizrnový salát s kukuřicí",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "cizrna v plechovce", amount: 120, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "rajče", amount: 60, unit: "g" },
      { name: "okurka", amount: 60, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Cizrnu propláchni a nech okapat.", "Rajče a okurku nakrájej.", "Smíchej se zeleninou a jogurtem."]
  },
  {
    id: 1899,
    name: "Chléb s avokádovou pomazánkou a vejcem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "avokádo", amount: 0.5, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "chléb", amount: 80, unit: "g" },
      { name: "citronová šťáva", amount: 5, unit: "ml" }
    ],
    steps: ["Vejce uvař natvrdo.", "Avokádo rozmačkej s citronovou šťávou.", "Namaž na chléb a přidej nakrájené vejce."]
  },
  {
    id: 1900,
    name: "Tvarohová pomazánka s česnekem a sýrem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej s jogurtem.", "Přidej nastrouhaný sýr a prolisovaný česnek.", "Promíchej a namaž na chléb."]
  }
  ,
  {
    id: 1901,
    name: "Jablečné palačinky s tvarohem",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hladká mouka", amount: 50, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "měkký tvaroh", amount: 60, unit: "g" }
    ],
    steps: ["Z mouky, mléka a vejce připrav těsto.", "Na pánvi usmaž tenkou palačinku.", "Naplň ji tvarohem a nastrouhaným jablkem."]
  },
  {
    id: 1902,
    name: "Snídaňová tortilla s vejcem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "rajče", amount: 40, unit: "g" }
    ],
    steps: ["Vejce připrav jako míchaná.", "Tortillu naplň vejci, rajčetem a sýrem.", "Přehni a opeč na suché pánvi."]
  },
  {
    id: 1903,
    name: "Kakaová krupicová kaše s banánem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mléko", amount: 250, unit: "ml" },
      { name: "dětská krupička", amount: 35, unit: "g" },
      { name: "banán", amount: 1, unit: "ks" },
      { name: "kakao", amount: 5, unit: "g" }
    ],
    steps: ["Mléko zahřej a za stálého míchání přisyp krupičku.", "Vař do zhoustnutí.", "Přidej nakrájený banán a posyp kakaem."]
  },
  {
    id: 1904,
    name: "Slané lívance s cottage sýrem",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "cottage", amount: 100, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 40, unit: "g" },
      { name: "mléko", amount: 30, unit: "ml" }
    ],
    steps: ["Cottage smíchej s vejcem, moukou a mlékem.", "Na pánvi rozehřej trochu oleje.", "Opeč malé lívance z obou stran."]
  },
  {
    id: 1905,
    name: "Toast s míchanými vejci a sýrem",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Toastový chléb opeč.", "Na másle připrav míchaná vejce.", "Vmíchej nastrouhaný sýr a podávej na toustech."]
  },
  {
    id: 1906,
    name: "Tvarohový krém s meruňkami",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 120, unit: "g" },
      { name: "meruňky", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 40, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Tvaroh promíchej s jogurtem.", "Meruňky nakrájej na malé kousky.", "Vmíchej ovoce a podle chuti oslaď."]
  },
  {
    id: 1907,
    name: "Bramborová omeleta se šunkou",
    category: "Snídaně",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 120, unit: "g" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Brambory uvař a nakrájej na plátky.", "Na pánvi prohřej brambory se šunkou.", "Zalij rozšlehanými vejci, posyp sýrem a nech pod pokličkou zatuhnout."]
  },
  {
    id: 1908,
    name: "Banánové placičky s ricottou",
    category: "Snídaně",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "ricotta", amount: 60, unit: "g" },
      { name: "hladká mouka", amount: 35, unit: "g" }
    ],
    steps: ["Banán rozmačkej vidličkou.", "Vmíchej vejce, ricottu a mouku.", "Na pánvi opeč malé placičky."]
  },
  {
    id: 1909,
    name: "Rohlík s tuňákovou pomazánkou",
    category: "Snídaně",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "rohlík", amount: 1, unit: "ks" },
      { name: "tuňák ve vlastní šťávě", amount: 60, unit: "g" },
      { name: "pomazánkové máslo", amount: 35, unit: "g" },
      { name: "okurka", amount: 40, unit: "g" }
    ],
    steps: ["Tuňáka slij a rozmačkej.", "Smíchej s pomazánkovým máslem.", "Namaž na rohlík a přidej okurku."]
  },
  {
    id: 1910,
    name: "Jahodové smoothie s tvarohem",
    category: "Snídaně",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "jahody", amount: 100, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "mléko", amount: 150, unit: "ml" },
      { name: "banán", amount: 0.5, unit: "ks" }
    ],
    steps: ["Jahody omyj a očisti.", "Vlož všechny suroviny do mixéru.", "Rozmixuj dohladka."]
  },
  {
    id: 1911,
    name: "Jablečné kousky s jogurtovým dipem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 80, unit: "g" },
      { name: "med", amount: 5, unit: "g" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Jablko omyj a nakrájej na měsíčky.", "Jogurt promíchej s medem.", "Podávej s jablkem a špetkou skořice."]
  },
  {
    id: 1912,
    name: "Mini sendviče se sýrem a šunkou",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "šunka", amount: 35, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Chléb lehce potřete máslem.", "Přidej šunku a sýr.", "Přiklop druhým plátkem a nakrájej na menší sendviče."]
  },
  {
    id: 1913,
    name: "Tvaroh s broskví a kokosem",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "broskev", amount: 1, unit: "ks" },
      { name: "kokos", amount: 8, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej dohladka.", "Broskev nakrájej na kousky.", "Přidej ovoce a posyp kokosem."]
  },
  {
    id: 1914,
    name: "Mrkvovo-jablečné smoothie",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "jablko", amount: 1, unit: "ks" },
      { name: "pomeranč", amount: 0.5, unit: "ks" },
      { name: "voda", amount: 100, unit: "ml" }
    ],
    steps: ["Mrkev očisti a nakrájej na malé kousky.", "Jablko a pomeranč oloupej.", "Vše rozmixuj s vodou dohladka."]
  },
  {
    id: 1915,
    name: "Kukuřičné placičky se sýrem",
    category: "Dopolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kukuřice", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 30, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Kukuřici slij a část lehce rozmačkej.", "Smíchej s vejcem, moukou a sýrem.", "Na pánvi opeč malé placičky."]
  },
  {
    id: 1916,
    name: "Rýžový pudink s jablkem",
    category: "Dopolední svačina",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 40, unit: "g" },
      { name: "mléko", amount: 180, unit: "ml" },
      { name: "jablko", amount: 0.5, unit: "ks" },
      { name: "skořice", amount: 1, unit: "g" }
    ],
    steps: ["Rýži vař v mléce na mírném ohni doměkka.", "Jablko nastrouhej a krátce podus.", "Vmíchej jablko do rýže a dochuť skořicí."]
  },
  {
    id: 1917,
    name: "Okurkové rolky s cottage",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "okurka", amount: 150, unit: "g" },
      { name: "cottage", amount: 80, unit: "g" },
      { name: "pažitka", amount: 4, unit: "g" },
      { name: "šunka", amount: 30, unit: "g" }
    ],
    steps: ["Okurku nakrájej podélně na tenké plátky.", "Cottage promíchej s pažitkou.", "Na plátky dej cottage a kousek šunky, potom zaroluj."]
  },
  {
    id: 1918,
    name: "Banánové sušenkové kuličky",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "dětské sušenky", amount: 50, unit: "g" },
      { name: "měkký tvaroh", amount: 40, unit: "g" }
    ],
    steps: ["Banán rozmačkej a smíchej s tvarohem.", "Přidej rozdrcené sušenky.", "Vytvaruj malé kuličky a nech je vychladit."]
  },
  {
    id: 1919,
    name: "Sýrové tyčinky z tortilly",
    category: "Dopolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "oregano", amount: 1, unit: "g" }
    ],
    steps: ["Tortillu posyp sýrem a oreganem.", "Nakrájej ji na proužky.", "Opeč v horkovzdušné fritéze při 170 °C asi 5 minut."]
  },
  {
    id: 1920,
    name: "Jogurt s banánem a kukuřičnými lupínky",
    category: "Dopolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "bílý jogurt", amount: 150, unit: "g" },
      { name: "banán", amount: 1, unit: "ks" },
      { name: "kukuřičné lupínky", amount: 25, unit: "g" }
    ],
    steps: ["Jogurt dej do misky.", "Banán nakrájej na kolečka.", "Přidej lupínky a promíchej."]
  },
  {
    id: 1921,
    name: "Kuřecí nudličky s bramborovou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 130, unit: "g" },
      { name: "brambory", amount: 200, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka a rozšťouchej s mlékem a máslem.", "Kuřecí maso nakrájej na nudličky.", "Opeč na oleji a pod pokličkou dodělej doměkka."]
  },
  {
    id: 1922,
    name: "Těstoviny s cuketou a kuřecím masem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "cuketa", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "eidam", amount: 15, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Kuřecí maso a cuketu nakrájej a opeč na pánvi.", "Přidej smetanu, promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1923,
    name: "Zeleninové bramboráčky",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 25, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Brambory a mrkev nastrouhej.", "Přidej vejce, mouku a prolisovaný česnek.", "Na pánvi opeč malé bramboráčky z obou stran."]
  },
  {
    id: 1924,
    name: "Krůtí kuličky s rajčatovou rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "mleté krůtí maso", amount: 120, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "krájená rajčata", amount: 100, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 15, unit: "g" }
    ],
    steps: ["Maso smíchej s vejcem a strouhankou a vytvaruj kuličky.", "Kuličky opeč na pánvi a přidej rajčata.", "Podus doměkka a podávej s uvařenou rýží."]
  },
  {
    id: 1925,
    name: "Fazolová polévka s rajčaty",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "bílé fazole v plechovce", amount: 130, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "chléb", amount: 40, unit: "g" }
    ],
    steps: ["Cibuli a mrkev nakrájej a krátce osmahni.", "Přidej rajčata, vodu a vař do změknutí mrkve.", "Vmíchej propláchnuté fazole, prohřej a podávej s chlebem."]
  },
  {
    id: 1926,
    name: "Vepřová kýta na česneku s rýží",
    category: "Oběd",
    time: 35,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 130, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař podle návodu.", "Maso nakrájej na kostky a opeč s cibulí.", "Přidej česnek, trochu vody a duste doměkka."]
  },
  {
    id: 1927,
    name: "Zeleninový kuskus s vejcem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 75, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Kuskus zalij vroucí vodou a nech nabobtnat.", "Mrkev s hráškem podus doměkka.", "Vejce připrav na pánvi a vše promíchej s máslem."]
  },
  {
    id: 1928,
    name: "Kuřecí maso s mrkvovou omáčkou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "brambory", amount: 170, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka.", "Kuřecí maso opeč na pánvi.", "Mrkev uvař, rozmixuj se smetanou a podávej jako omáčku k masu."]
  },
  {
    id: 1929,
    name: "Těstoviny s hráškovým pestem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "hrášek", amount: 100, unit: "g" },
      { name: "eidam", amount: 25, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Těstoviny uvař.", "Hrášek uvař a rozmixuj s olejem, česnekem a trochou vody z těstovin.", "Omáčku promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1930,
    name: "Vepřové nudličky s paprikovou omáčkou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "paprika", amount: 100, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "těstoviny", amount: 70, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Maso opeč s cibulí a přidej nakrájenou papriku.", "Podlij, podus doměkka a zjemni smetanou."]
  },
  {
    id: 1931,
    name: "Bramborové noky s rajčaty a špenátem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "krájená rajčata", amount: 100, unit: "g" },
      { name: "mražený špenát", amount: 60, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Rajčata a špenát prohřej na pánvi.", "Přidej noky, promíchej a posyp sýrem."]
  },
  {
    id: 1932,
    name: "Kuřecí rizoto s mrkví a kukuřicí",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "rýže", amount: 75, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso nakrájej a opeč s mrkví.", "Přidej kukuřici, promíchej s rýží a posyp sýrem."]
  },
  {
    id: 1933,
    name: "Cuketové placičky s bramborami",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "cuketa", amount: 150, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 35, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cuketu nastrouhej a vymačkej přebytečnou vodu.", "Smíchej s vejcem a moukou a opeč placičky.", "Podávej s vařenými bramborami."]
  },
  {
    id: 1934,
    name: "Rajčatová rýže s mozzarellou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 80, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "mozzarella", amount: 60, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli krátce osmahni na oleji.", "Přidej rýži, rajčata a vodu podle potřeby.", "Uvař doměkka a podávej s mozzarellou."]
  },
  {
    id: 1935,
    name: "Kuřecí karbanátky s kuskusem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 130, unit: "g" },
      { name: "vejce", amount: 0.5, unit: "ks" },
      { name: "strouhanka", amount: 20, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Maso smíchej s vejcem a strouhankou.", "Vytvaruj karbanátky a opeč je na pánvi.", "Kuskus zalij vroucí vodou a podávej jako přílohu."]
  },
  {
    id: 1936,
    name: "Bramborová kaše s dušenou zeleninou a vejcem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "hrášek", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Mrkev a hrášek podus doměkka.", "Vejce uvař natvrdo a podávej se zeleninou a kaší."]
  },
  {
    id: 1937,
    name: "Vepřové maso na rajčatech s kuskusem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "cibule", amount: 30, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Maso nakrájej a opeč s cibulí.", "Přidej rajčata, podus doměkka a podávej s kuskusem."]
  },
  {
    id: 1938,
    name: "Brokolicová rýže se sýrem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 75, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Brokolici uvař doměkka a rozděl na malé kousky.", "Promíchej s rýží, máslem a nastrouhaným sýrem."]
  },
  {
    id: 1939,
    name: "Kuřecí maso s hráškovou omáčkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "hrášek", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "brambory", amount: 170, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař doměkka.", "Kuřecí maso opeč na pánvi.", "Hrášek uvař, rozmixuj se smetanou a podávej jako omáčku."]
  },
  {
    id: 1940,
    name: "Zeleninová polévka s červenou čočkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 50, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "brambory", amount: 80, unit: "g" },
      { name: "pórek", amount: 30, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Zeleninu nakrájej na malé kousky.", "V hrnci ji krátce osmahni na oleji.", "Přidej čočku, vodu a vař do změknutí."]
  },
  {
    id: 1941,
    name: "Těstoviny s krůtím masem a špenátem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "krůtí prsa", amount: 100, unit: "g" },
      { name: "mražený špenát", amount: 70, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Krůtí maso nakrájej a opeč.", "Přidej špenát a smetanu, prohřej a promíchej s těstovinami."]
  },
  {
    id: 1942,
    name: "Brambory s tvarohovým dipem a zeleninou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "pažitka", amount: 4, unit: "g" }
    ],
    steps: ["Brambory uvař doměkka.", "Tvaroh promíchej s jogurtem a pažitkou.", "Podávej s nakrájenou okurkou a dipem."]
  },
  {
    id: 1943,
    name: "Kuřecí směs s kukuřicí a rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "kukuřice", amount: 50, unit: "g" },
      { name: "paprika", amount: 50, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Maso a papriku nakrájej a opeč na pánvi.", "Přidej kukuřici, prohřej a podávej s rýží."]
  },
  {
    id: 1944,
    name: "Zapečené brambory se šunkou na pánvi",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 200, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" }
    ],
    steps: ["Brambory uvař a nakrájej na plátky.", "V pánvi je prohřej se šunkou a smetanou.", "Posyp sýrem, přiklop a nech rozpustit."]
  },
  {
    id: 1945,
    name: "Kuskus s pečenou mrkví a cizrnou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "mrkev", amount: 100, unit: "g" },
      { name: "cizrna v plechovce", amount: 100, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Mrkev nakrájej na hranolky, promíchej s olejem a upeč ve fritéze při 190 °C.", "Kuskus zalij vroucí vodou.", "Vmíchej propláchnutou cizrnu a upečenou mrkev."]
  },
  {
    id: 1946,
    name: "Vepřové maso s dušenou cuketou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "cuketa", amount: 120, unit: "g" },
      { name: "brambory", amount: 160, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař.", "Maso opeč s cibulí a přidej cuketu.", "Podlij trochou vody a duste doměkka."]
  },
  {
    id: 1947,
    name: "Špenátové rizoto s vejcem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 75, unit: "g" },
      { name: "mražený špenát", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 20, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Špenát prohřej na pánvi a vmíchej do rýže.", "Podávej s vejcem připraveným na pánvi a posyp sýrem."]
  },
  {
    id: 1948,
    name: "Kuřecí maso s jemnou rajčatovou omáčkou a noky",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "krájená rajčata", amount: 100, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" }
    ],
    steps: ["Noky uvař podle návodu.", "Kuřecí maso nakrájej a opeč.", "Přidej rajčata a smetanu, krátce povař a podávej s noky."]
  },
  {
    id: 1949,
    name: "Hrášková polévka s krutony",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "hrášek", amount: 150, unit: "g" },
      { name: "brambory", amount: 70, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" },
      { name: "chléb", amount: 40, unit: "g" },
      { name: "máslo", amount: 5, unit: "g" }
    ],
    steps: ["Cibuli krátce osmahni na másle.", "Přidej hrášek, brambory a vodu a uvař doměkka.", "Rozmixuj a podávej s opečenými kostičkami chleba."]
  },
  {
    id: 1950,
    name: "Mleté kuřecí maso s bramborami a zeleninou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "mleté kuřecí maso", amount: 120, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "hrášek", amount: 40, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař.", "Mleté maso opeč na oleji.", "Přidej mrkev a hrášek, podlij a duste doměkka. Podávej s bramborami."]
  },
  {
    id: 1951,
    name: "Těstoviny s cottage a rajčaty",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 90, unit: "g" },
      { name: "cottage", amount: 80, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "bazalka", amount: 2, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Rajče nakrájej na kostičky.", "Promíchej s cottage a bazalkou a vmíchej teplé těstoviny."]
  },
  {
    id: 1952,
    name: "Krůtí nudličky s hráškem a těstovinami",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 120, unit: "g" },
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "hrášek", amount: 60, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" }
    ],
    steps: ["Těstoviny uvař.", "Krůtí maso nakrájej a opeč.", "Přidej hrášek a smetanu, prohřej a promíchej s těstovinami."]
  },
  {
    id: 1953,
    name: "Zeleninové karbanátky z čočky",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "červená čočka", amount: 70, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 25, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" }
    ],
    steps: ["Čočku uvař a nech trochu vychladnout.", "Smíchej s nastrouhanou mrkví, vejcem a strouhankou.", "Vytvaruj karbanátky, opeč na pánvi a podávej s bramborami."]
  },
  {
    id: 1954,
    name: "Kuřecí maso s kukuřičnou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kukuřičná krupice", amount: 60, unit: "g" },
      { name: "mléko", amount: 100, unit: "ml" },
      { name: "eidam", amount: 20, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kukuřičnou krupici uvař v mléce a vodě do zhoustnutí.", "Kuřecí maso opeč na oleji a dodělej doměkka.", "Kaši posyp sýrem a podávej s masem."]
  },
  {
    id: 1955,
    name: "Bramborový guláš se zeleninou",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 220, unit: "g" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "paprika", amount: 50, unit: "g" },
      { name: "cibule", amount: 40, unit: "g" },
      { name: "sladká paprika", amount: 3, unit: "g" }
    ],
    steps: ["Cibuli osmahni v hrnci.", "Přidej papriku, mrkev a brambory.", "Zalij vodou, dochuť a vař do změknutí."]
  },
  {
    id: 1956,
    name: "Vepřové maso s mrkvovým kuskusem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "mrkev", amount: 60, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Maso opeč s cibulí a přidej nastrouhanou mrkev.", "Podlij a duste doměkka, podávej s kuskusem."]
  },
  {
    id: 1957,
    name: "Rýžové nudle se zeleninou a vejcem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "rýžové nudle", amount: 80, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "mrkev", amount: 50, unit: "g" },
      { name: "paprika", amount: 50, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Nudle připrav podle návodu.", "Mrkev a papriku nakrájej na tenké proužky a opeč.", "Přidej vejce, míchej do ztuhnutí a vmíchej nudle."]
  },
  {
    id: 1958,
    name: "Kuřecí maso s rajčatovým kuskusem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Kuřecí maso nakrájej a opeč.", "Rajče nakrájej a vmíchej do kuskusu s olejem. Podávej s masem."]
  },
  {
    id: 1959,
    name: "Bramborové noky s cottage a špenátem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "cottage", amount: 70, unit: "g" },
      { name: "mražený špenát", amount: 60, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Noky uvař podle návodu.", "Špenát prohřej s česnekem.", "Vmíchej cottage a noky a krátce prohřej."]
  },
  {
    id: 1960,
    name: "Rajčatová polévka s mozzarellou",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "krájená rajčata", amount: 180, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "mozzarella", amount: 40, unit: "g" },
      { name: "chléb", amount: 40, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli osmahni na oleji.", "Přidej rajčata, vodu a vař asi 10 minut.", "Rozmixuj a podávej s mozzarellou a chlebem."]
  },
  {
    id: 1961,
    name: "Tortilla s kuřecím masem a kukuřicí",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "kuřecí prsa", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" },
      { name: "bílý jogurt", amount: 25, unit: "g" }
    ],
    steps: ["Kuřecí maso opeč a nakrájej.", "Tortillu potřete jogurtem a naplň masem, kukuřicí a sýrem.", "Přehni a opeč na pánvi."]
  },
  {
    id: 1962,
    name: "Květákové kari s rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 150, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "kokosové mléko", amount: 60, unit: "ml" },
      { name: "kari koření", amount: 3, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Cibuli osmahni a přidej květák a kari.", "Přilij kokosové mléko a trochu vody, duste do změknutí a podávej s rýží."]
  },
  {
    id: 1963,
    name: "Kuřecí maso s bramborovými šiškami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "bramborové šišky", amount: 180, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "cibule", amount: 25, unit: "g" }
    ],
    steps: ["Šišky uvař podle návodu.", "Kuřecí maso nakrájej a opeč s cibulí.", "Přidej smetanu, krátce povař a podávej se šiškami."]
  },
  {
    id: 1964,
    name: "Cizrnové placičky s jogurtovým dipem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "cizrna v plechovce", amount: 140, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 25, unit: "g" },
      { name: "bílý jogurt", amount: 50, unit: "g" },
      { name: "česnek", amount: 0.5, unit: "stroužku" }
    ],
    steps: ["Cizrnu slij a rozmačkej.", "Přidej vejce a strouhanku, vytvaruj placičky a opeč.", "Jogurt smíchej s česnekem a podávej jako dip."]
  },
  {
    id: 1965,
    name: "Krůtí maso na hrášku s bramborami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 120, unit: "g" },
      { name: "hrášek", amount: 80, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař.", "Krůtí maso opeč s cibulí.", "Přidej hrášek a trochu vody, duste doměkka a podávej s bramborami."]
  },
  {
    id: 1966,
    name: "Těstoviny s rajčaty a červenou čočkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "červená čočka", amount: 40, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "eidam", amount: 15, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Čočku uvař v rajčatech s trochou vody a cibulí.", "Omáčku promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1967,
    name: "Vepřové maso s bramborovou kaší a hráškem",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "hrášek", amount: 60, unit: "g" },
      { name: "mléko", amount: 40, unit: "ml" },
      { name: "máslo", amount: 10, unit: "g" }
    ],
    steps: ["Brambory uvař a rozšťouchej s mlékem a máslem.", "Maso opeč na pánvi a dodělej pod pokličkou.", "Hrášek krátce povař a podávej jako přílohu."]
  },
  {
    id: 1968,
    name: "Zeleninová pánev s kuskusem a sýrem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "kuskus", amount: 70, unit: "g" },
      { name: "cuketa", amount: 60, unit: "g" },
      { name: "paprika", amount: 60, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "eidam", amount: 30, unit: "g" }
    ],
    steps: ["Kuskus zalij vroucí vodou.", "Zeleninu nakrájej a opeč na pánvi.", "Promíchej s kuskusem a posyp sýrem."]
  },
  {
    id: 1969,
    name: "Kuřecí maso s česnekovou omáčkou a rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "smetana na vaření", amount: 50, unit: "ml" },
      { name: "česnek", amount: 1, unit: "stroužek" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso opeč na oleji.", "Přidej prolisovaný česnek a smetanu, krátce povař a podávej s rýží."]
  },
  {
    id: 1970,
    name: "Bramborové noky s rajčatovým pestem",
    category: "Oběd",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "bramborové noky", amount: 180, unit: "g" },
      { name: "sušená rajčata", amount: 25, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "eidam", amount: 25, unit: "g" }
    ],
    steps: ["Noky uvař podle návodu.", "Sušená rajčata nasekej a smíchej s olejem.", "Promíchej s noky a posyp sýrem."]
  },
  {
    id: 1971,
    name: "Rýžový salát s kuřecím masem",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "rýže", amount: 70, unit: "g" },
      { name: "kuřecí prsa", amount: 90, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" }
    ],
    steps: ["Rýži uvař a nech vychladnout.", "Kuřecí maso opeč a nakrájej.", "Smíchej s kukuřicí, okurkou a jogurtem."]
  },
  {
    id: 1972,
    name: "Mrkvová polévka s červenou čočkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 120, unit: "g" },
      { name: "červená čočka", amount: 40, unit: "g" },
      { name: "brambory", amount: 60, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Cibuli a mrkev nakrájej a krátce osmahni.", "Přidej brambory, čočku a vodu.", "Uvař doměkka a podle potřeby částečně rozmixuj."]
  },
  {
    id: 1973,
    name: "Kuřecí maso s cuketovou rýží",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 110, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "cuketa", amount: 80, unit: "g" },
      { name: "eidam", amount: 15, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso opeč a přidej nastrouhanou cuketu.", "Krátce podus, promíchej s rýží a posyp sýrem."]
  },
  {
    id: 1974,
    name: "Vaječné noky se špenátem",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "hladká mouka", amount: 60, unit: "g" },
      { name: "mražený špenát", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 30, unit: "ml" }
    ],
    steps: ["Z vejce a mouky připrav husté těsto.", "Lžičkou tvoř noky a vař je ve vroucí vodě.", "Špenát prohřej se smetanou a promíchej s noky."]
  },
  {
    id: 1975,
    name: "Krůtí maso s rajčaty a bramborami",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "krůtí prsa", amount: 120, unit: "g" },
      { name: "brambory", amount: 180, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Brambory uvař.", "Krůtí maso opeč s cibulí.", "Přidej rajče, podlij a krátce podus. Podávej s bramborami."]
  },
  {
    id: 1976,
    name: "Těstoviny s brokolicí a cottage",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "brokolice", amount: 100, unit: "g" },
      { name: "cottage", amount: 70, unit: "g" },
      { name: "eidam", amount: 15, unit: "g" }
    ],
    steps: ["Těstoviny uvař a brokolici krátce povař.", "Brokolici rozděl na malé kousky.", "Smíchej s těstovinami, cottage a nastrouhaným sýrem."]
  },
  {
    id: 1977,
    name: "Vepřové nudličky s mrkví a rýží",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "vepřová kýta", amount: 120, unit: "g" },
      { name: "mrkev", amount: 70, unit: "g" },
      { name: "rýže", amount: 70, unit: "g" },
      { name: "cibule", amount: 25, unit: "g" },
      { name: "olej", amount: 5, unit: "ml" }
    ],
    steps: ["Rýži uvař.", "Maso nakrájej a opeč s cibulí.", "Přidej mrkev, podlij vodou a duste doměkka."]
  },
  {
    id: 1978,
    name: "Květákové placičky s bramborovou kaší",
    category: "Oběd",
    time: 30,
    servings: 1,
    ingredients: [
      { name: "květák", amount: 150, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "strouhanka", amount: 25, unit: "g" },
      { name: "brambory", amount: 150, unit: "g" },
      { name: "mléko", amount: 30, unit: "ml" }
    ],
    steps: ["Květák uvař a rozmačkej.", "Smíchej s vejcem a strouhankou, vytvaruj placičky a opeč.", "Brambory uvař a rozšťouchej s mlékem."]
  },
  {
    id: 1979,
    name: "Kuřecí maso s kukuřičnou omáčkou",
    category: "Oběd",
    time: 25,
    servings: 1,
    ingredients: [
      { name: "kuřecí prsa", amount: 120, unit: "g" },
      { name: "kukuřice", amount: 80, unit: "g" },
      { name: "smetana na vaření", amount: 40, unit: "ml" },
      { name: "rýže", amount: 70, unit: "g" }
    ],
    steps: ["Rýži uvař.", "Kuřecí maso opeč na pánvi.", "Kukuřici rozmixuj se smetanou, krátce zahřej a podávej jako omáčku."]
  },
  {
    id: 1980,
    name: "Rajčatové těstoviny s fazolemi",
    category: "Oběd",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 80, unit: "g" },
      { name: "červené fazole v plechovce", amount: 100, unit: "g" },
      { name: "krájená rajčata", amount: 120, unit: "g" },
      { name: "cibule", amount: 20, unit: "g" },
      { name: "eidam", amount: 15, unit: "g" }
    ],
    steps: ["Těstoviny uvař.", "Cibuli osmahni, přidej rajčata a fazole.", "Krátce povař, promíchej s těstovinami a posyp sýrem."]
  },
  {
    id: 1981,
    name: "Tvarohová pomazánka s pažitkou",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "bílý jogurt", amount: 25, unit: "g" },
      { name: "pažitka", amount: 5, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Tvaroh rozmíchej s jogurtem.", "Přidej nasekanou pažitku.", "Podávej s rohlíkem."]
  },
  {
    id: 1982,
    name: "Jahodový tvarohový krém",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "jahody", amount: 80, unit: "g" },
      { name: "med", amount: 5, unit: "g" }
    ],
    steps: ["Jahody omyj a nakrájej.", "Tvaroh promíchej s medem.", "Vmíchej jahody a podávej."]
  },
  {
    id: 1983,
    name: "Domácí jablečné pyré s piškoty",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "jablko", amount: 2, unit: "ks" },
      { name: "voda", amount: 30, unit: "ml" },
      { name: "skořice", amount: 1, unit: "g" },
      { name: "dětské piškoty", amount: 25, unit: "g" }
    ],
    steps: ["Jablka oloupej, nakrájej a podus s vodou.", "Rozmixuj na pyré a přidej skořici.", "Podávej s piškoty."]
  },
  {
    id: 1984,
    name: "Sýrové tousty s rajčetem",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "toastový chléb", amount: 2, unit: "ks" },
      { name: "eidam", amount: 35, unit: "g" },
      { name: "rajče", amount: 50, unit: "g" }
    ],
    steps: ["Na chléb polož sýr a plátky rajčete.", "Přiklop druhým plátkem.", "Opeč v toastovači."]
  },
  {
    id: 1985,
    name: "Banán s tvarohovým dipem",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "banán", amount: 1, unit: "ks" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" },
      { name: "kakao", amount: 3, unit: "g" }
    ],
    steps: ["Tvaroh rozmíchej s jogurtem a kakaem.", "Banán nakrájej na kolečka.", "Podávej s tvarohovým dipem."]
  },
  {
    id: 1986,
    name: "Mrkvovo-sýrové jednohubky",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mrkev", amount: 80, unit: "g" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "rohlík", amount: 1, unit: "ks" }
    ],
    steps: ["Mrkev a sýr nastrouhej.", "Smíchej s pomazánkovým máslem.", "Namaž na kolečka rohlíku."]
  },
  {
    id: 1987,
    name: "Hruškový jogurtový pohár",
    category: "Odpolední svačina",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "hruška", amount: 1, unit: "ks" },
      { name: "bílý jogurt", amount: 120, unit: "g" },
      { name: "dětské sušenky", amount: 20, unit: "g" }
    ],
    steps: ["Hrušku oloupej a nakrájej.", "Do misky dej jogurt.", "Přidej hrušku a rozdrcené sušenky."]
  },
  {
    id: 1988,
    name: "Křupavá cizrna z horkovzdušné fritézy",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "cizrna v plechovce", amount: 120, unit: "g" },
      { name: "olivový olej", amount: 5, unit: "ml" },
      { name: "sladká paprika", amount: 2, unit: "g" }
    ],
    steps: ["Cizrnu slij, propláchni a osušíš.", "Promíchej s olejem a paprikou.", "Ve fritéze připrav při 190 °C asi 12 minut a během přípravy protřepej."]
  },
  {
    id: 1989,
    name: "Tvarohové kuličky s kokosem",
    category: "Odpolední svačina",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 100, unit: "g" },
      { name: "kokos", amount: 20, unit: "g" },
      { name: "dětské piškoty", amount: 35, unit: "g" }
    ],
    steps: ["Piškoty rozdrť najemno.", "Smíchej s tvarohem a částí kokosu.", "Vytvaruj kuličky a obal je ve zbytku kokosu."]
  },
  {
    id: 1990,
    name: "Okurka s vajíčkovou náplní",
    category: "Odpolední svačina",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "okurka", amount: 150, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a rozmačkej.", "Smíchej s pomazánkovým máslem a pažitkou.", "Okurku nakrájej na silná kolečka a navrch dej náplň."]
  },
  {
    id: 1991,
    name: "Chléb s cottage a rajčetem",
    category: "Studená večeře",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 80, unit: "g" },
      { name: "cottage", amount: 80, unit: "g" },
      { name: "rajče", amount: 70, unit: "g" },
      { name: "pažitka", amount: 3, unit: "g" }
    ],
    steps: ["Cottage promíchej s pažitkou.", "Rajče nakrájej na plátky.", "Namaž cottage na chléb a přidej rajče."]
  },
  {
    id: 1992,
    name: "Těstovinový salát s kuřecí šunkou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "těstoviny", amount: 70, unit: "g" },
      { name: "kuřecí šunka", amount: 50, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "bílý jogurt", amount: 35, unit: "g" }
    ],
    steps: ["Těstoviny uvař a nech vychladnout.", "Šunku a okurku nakrájej.", "Smíchej s kukuřicí a jogurtem."]
  },
  {
    id: 1993,
    name: "Chléb s ředkvičkovou pomazánkou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "chléb", amount: 80, unit: "g" },
      { name: "ředkvičky", amount: 60, unit: "g" },
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "bílý jogurt", amount: 20, unit: "g" }
    ],
    steps: ["Ředkvičky nastrouhej.", "Smíchej s tvarohem a jogurtem.", "Namaž na chléb."]
  },
  {
    id: 1994,
    name: "Tortilla s vajíčkovou pomazánkou",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "tortilla", amount: 1, unit: "ks" },
      { name: "vejce", amount: 2, unit: "ks" },
      { name: "pomazánkové máslo", amount: 30, unit: "g" },
      { name: "ledový salát", amount: 25, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a rozmačkej.", "Smíchej s pomazánkovým máslem.", "Namaž na tortillu, přidej salát a zaroluj."]
  },
  {
    id: 1995,
    name: "Salát z brambor a cottage",
    category: "Studená večeře",
    time: 20,
    servings: 1,
    ingredients: [
      { name: "brambory", amount: 180, unit: "g" },
      { name: "cottage", amount: 80, unit: "g" },
      { name: "okurka", amount: 50, unit: "g" },
      { name: "pažitka", amount: 4, unit: "g" }
    ],
    steps: ["Brambory uvař a nech vychladnout.", "Nakrájej je na kostičky a přidej okurku.", "Promíchej s cottage a pažitkou."]
  },
  {
    id: 1996,
    name: "Šunkové chlebíčky s vajíčkem",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "veka", amount: 80, unit: "g" },
      { name: "šunka", amount: 50, unit: "g" },
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "pomazánkové máslo", amount: 25, unit: "g" },
      { name: "okurka", amount: 30, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Plátky veky potřete pomazánkovým máslem.", "Přidej šunku, vejce a plátek okurky."]
  },
  {
    id: 1997,
    name: "Cizrnová pomazánka s mrkví",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "cizrna v plechovce", amount: 100, unit: "g" },
      { name: "mrkev", amount: 40, unit: "g" },
      { name: "bílý jogurt", amount: 30, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Cizrnu slij a rozmixuj s jogurtem.", "Vmíchej najemno nastrouhanou mrkev.", "Namaž na chléb."]
  },
  {
    id: 1998,
    name: "Salát s mozzarellou a kukuřicí",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "mozzarella", amount: 80, unit: "g" },
      { name: "rajče", amount: 100, unit: "g" },
      { name: "kukuřice", amount: 40, unit: "g" },
      { name: "ledový salát", amount: 40, unit: "g" },
      { name: "chléb", amount: 40, unit: "g" }
    ],
    steps: ["Rajče a mozzarellu nakrájej.", "Smíchej s kukuřicí a natrhaným salátem.", "Podávej s chlebem."]
  },
  {
    id: 1999,
    name: "Tvarohová pomazánka se šunkou a paprikou",
    category: "Studená večeře",
    time: 10,
    servings: 1,
    ingredients: [
      { name: "měkký tvaroh", amount: 80, unit: "g" },
      { name: "šunka", amount: 40, unit: "g" },
      { name: "paprika", amount: 40, unit: "g" },
      { name: "chléb", amount: 80, unit: "g" }
    ],
    steps: ["Šunku a papriku nakrájej najemno.", "Smíchej s tvarohem.", "Namaž na chléb."]
  },
  {
    id: 2000,
    name: "Zeleninový salát s vejcem a sýrem",
    category: "Studená večeře",
    time: 15,
    servings: 1,
    ingredients: [
      { name: "vejce", amount: 1, unit: "ks" },
      { name: "eidam", amount: 40, unit: "g" },
      { name: "rajče", amount: 70, unit: "g" },
      { name: "okurka", amount: 70, unit: "g" },
      { name: "ledový salát", amount: 30, unit: "g" }
    ],
    steps: ["Vejce uvař natvrdo a nakrájej.", "Zeleninu omyj a nakrájej.", "Přidej sýr nakrájený na kostičky a vše promíchej."]
  }
];

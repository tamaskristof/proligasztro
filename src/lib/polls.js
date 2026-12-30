// Sidebar polls. One is picked at random on every page view (RandomPoll), never the same one twice in a row.
// Votes are made up and fixed; voting only reveals the results. Rules: design-system/README.md and the Poll docs
// (four options, the worst one wins, the joke is on the food and Ödön, never on readers, no brands).
export const polls = [
  {
    name: 'koret',
    question: 'Melyik a legrosszabb köret?',
    options: [
      { label: 'Ketchup, önmagában', votes: 412 },
      { label: 'Főtt tészta, másnapi', votes: 178 },
      { label: 'Mikrós krumpli', votes: 121 },
      { label: 'Uborkasaláta tejföl nélkül', votes: 37 },
    ],
  },
  {
    name: 'mikro',
    question: 'Hány percig mikrózod a pörköltet?',
    options: [
      { label: '2 perc, a közepe jéghideg marad', votes: 203 },
      { label: '6 perc, ahogy Ödön', votes: 88 },
      { label: 'Amíg ki nem robban', votes: 311 },
      { label: 'Hidegen eszem, a dobozból', votes: 146 },
    ],
  },
  {
    name: 'fuszer',
    question: 'Mi a magyar konyha legfontosabb fűszere?',
    options: [
      { label: 'Pirospaprika', votes: 264 },
      { label: 'Ételízesítő, egy evőkanállal', votes: 391 },
      { label: 'Ketchup', votes: 97 },
      { label: 'Só, amíg el nem fogy', votes: 155 },
    ],
  },
  {
    name: 'toltott',
    question: 'Hány napos lehet még a töltött káposzta?',
    options: [
      { label: '3 nap', votes: 74 },
      { label: 'Egy hét, minden nap jobb', votes: 219 },
      { label: 'Amíg a szaga engedi', votes: 311 },
      { label: 'A töltött káposzta örök', votes: 133 },
    ],
  },
  {
    name: 'hang',
    question: 'Melyik a konyha legszebb hangja?',
    options: [
      { label: 'A mikró pittyegése', votes: 187 },
      { label: 'A füstjelző', votes: 342 },
      { label: 'Az odaégett tej sistergése', votes: 96 },
      { label: 'A csend, amikor Ödön nem főz', votes: 455 },
    ],
  },
  {
    name: 'parizsi',
    question: 'Mi legyen a maradék rántott párizsival?',
    options: [
      { label: 'Másnap hidegen, a hűtő előtt állva', votes: 402 },
      { label: 'Szendvicsbe, ketchuppal', votes: 167 },
      { label: 'Újra kirántani', votes: 58 },
      { label: 'Maradék? Milyen maradék?', votes: 236 },
    ],
  },
  {
    name: 'halaszle',
    question: 'Mi kerüljön a karácsonyi halászlébe?',
    options: [
      { label: 'Ponty, ahogy illik', votes: 288 },
      { label: 'Szardínia, konzervből', votes: 402 },
      { label: 'Halrudacska', votes: 119 },
      { label: 'Bármi, csak ne Ödön főzze', votes: 297 },
    ],
  },
  {
    name: 'edeny',
    question: 'Melyik a legsokoldalúbb konyhai eszköz?',
    options: [
      { label: 'A bögre', votes: 255 },
      { label: 'A vízforraló (tojást is főz!)', votes: 183 },
      { label: 'A vasaló (melegszendvicshez)', votes: 361 },
      { label: 'A telefon, ételrendeléshez', votes: 249 },
    ],
  },
  {
    name: 'majkrem',
    question: 'Mi illik a legjobban a májkrémhez?',
    options: [
      { label: 'Lilahagyma, ahogy illik', votes: 141 },
      { label: 'Ketchup, vastagon', votes: 377 },
      { label: 'Baracklekvár', votes: 203 },
      { label: 'Semmi, kanállal a dobozból', votes: 289 },
    ],
  },
  {
    name: 'szaloncukor',
    question: 'Melyik a legrosszabb szaloncukor?',
    options: [
      { label: 'Zselés, ami egy évet töltött a fán', votes: 401 },
      { label: 'Kókuszos', votes: 233 },
      { label: 'Marcipános, mert senki sem kéri', votes: 162 },
      { label: 'Az üres staniol, a fáról', votes: 349 },
    ],
  },
  {
    name: 'loncshus',
    question: 'Mi a löncshús legnemesebb felhasználása?',
    options: [
      { label: 'Rántva, panírban', votes: 247 },
      { label: 'Hidegen, egyenesen a dobozból', votes: 402 },
      { label: 'Szusiként, Ödön szerint soha', votes: 98 },
      { label: 'Zsíros kenyérre, vastagon', votes: 183 },
    ],
  },
  {
    name: 'hortobagyi',
    question: 'Mi kerüljön a hortobágyi palacsintába?',
    options: [
      { label: 'Borjúpörkölt, ahogy illik', votes: 156 },
      { label: 'Virsli, ételízesítővel', votes: 388 },
      { label: 'Tegnapi gulyás, leszűrve', votes: 241 },
      { label: 'Kakaó, ha már édes a palacsinta', votes: 173 },
    ],
  },
  {
    name: 'forraltbor',
    question: 'Mivel forralod a bort az irodában?',
    options: [
      { label: 'Lábasban, ahogy illik', votes: 94 },
      { label: 'Vízforralóban, háromszor', votes: 376 },
      { label: 'A kávégép tejhabosítójával', votes: 212 },
      { label: 'Sehogy, a radiátoron langyosodik', votes: 158 },
    ],
  },
  {
    name: 'csaladirecept',
    question: 'Mitől lesz egy recept ősi családi recept?',
    options: [
      { label: 'Nagymama főzte, ősidők óta', votes: 163 },
      { label: 'Kedd óta így csinálom', votes: 384 },
      { label: 'Ha ® van a nevén', votes: 271 },
      { label: 'Ha senki sem emlékszik, honnan van', votes: 205 },
    ],
  },
  {
    name: 'panir',
    question: 'Mibe forgassuk a rántott húst?',
    options: [
      { label: 'Zsemlemorzsába, ahogy illik', votes: 152 },
      { label: 'Cukros kukoricapehelybe', votes: 371 },
      { label: 'Összetört sósrudacskába', votes: 208 },
      { label: 'Abba, ami épp a szekrényben van', votes: 244 },
    ],
  },
  {
    name: 'paprikaskrumpli',
    question: 'Mi legyen a paprikás krumpliban krumpli helyett?',
    options: [
      { label: 'Krumpli, ahogy illik', votes: 133 },
      { label: 'Instant püré, egy zacskó', votes: 342 },
      { label: 'Sós chips, összetörve', votes: 219 },
      { label: 'Tegnapi sült krumpli', votes: 187 },
    ],
  },
  {
    name: 'mosogatogep',
    question: 'Melyik konyhai gép főz a legszebben?',
    options: [
      { label: 'A tűzhely, ahogy illik', votes: 128 },
      { label: 'A mosogatógép, öko programon', votes: 367 },
      { label: 'A kenyérpirító, oldalra fektetve', votes: 214 },
      { label: 'A radiátor, egy éjszaka alatt', votes: 241 },
    ],
  },
  {
    name: 'szilveszter',
    question: 'Miben főzöd a szilveszteri virslit?',
    options: [
      { label: 'Vízben, ahogy illik', votes: 117 },
      { label: 'Pezsgőben, a mikróban', votes: 384 },
      { label: 'A vízforralóban, a forralt bor után', votes: 229 },
      { label: 'Sehogy, hidegen, a pultról', votes: 168 },
    ],
  },
  {
    name: 'randi',
    question: 'Mit főzöl az első randira?',
    options: [
      { label: 'Húslevest, lábasban, ahogy illik', votes: 132 },
      { label: 'Levest a kotyogósban, két csészébe', votes: 371 },
      { label: 'Bögrés pörköltet a mikróban', votes: 218 },
      { label: 'Semmit, Ödön blogját olvassuk fel egymásnak', votes: 187 },
    ],
  },
];

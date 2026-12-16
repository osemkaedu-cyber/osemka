/* Ósemka – JĘZYK ANGIELSKI: działy z teorią, bank zadań, nagrania (lektor przeglądarki), ciekawostki.
   Odpowiedź poprawna jest zawsze pierwsza – aplikacja sama tasuje kolejność. */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const L=[];
const X=(id,t,k,pts,fn)=>L.push({id,t,k,pts,fn});
const G=(id,t,fn)=>L.push({id,t,k:'grp',grp:true,fn});
const S3=['My sister','Tom','My dad','Our teacher','Anna'];

/* ================= DZIAŁY ================= */
const topics=[
{id:'en_present',c:'#1d6b3a',n:'Czasy teraźniejsze',d:'Present Simple i Present Continuous – kiedy który.',
 th:['Present Simple – rzeczy stałe, nawyki, rozkłady: I play football every Saturday. Sygnały: always, usually, often, every day, on Mondays.','W 3. osobie liczby pojedynczej (he, she, it) dodajemy -s/-es: plays, watches, goes, studies (y → ies po spółgłosce).','Pytania i przeczenia z do/does: Does she like tea? He doesn’t play chess. Po does czasownik bez -s!','Present Continuous – czynność trwająca teraz albo tymczasowa: She is reading now. Budowa: am/is/are + -ing. Sygnały: now, at the moment, Look!, Listen!','Pisownia -ing: write → writing (znika e), swim → swimming, run → running (podwojenie), lie → lying.'],
 ex:'Tom usually walks to school, but today he is going by bus. – „usually” → nawyk (Present Simple), „today… is going” → wyjątkowa sytuacja teraz (Present Continuous).',
 how:['Znajdź w zdaniu słowo-sygnał czasu (every day, now, usually, at the moment).','Ustal podmiot – przy he/she/it pamiętaj o -s albo is.','Sprawdź pisownię: -es po ch, sh, s, x, o; -ies po spółgłosce + y; podwojenie przy swim/run.','Przeczytaj zdanie w całości i sprawdź, czy brzmi naturalnie.']},
{id:'en_past',c:'#166534',n:'Czasy przeszłe i Present Perfect',d:'Past Simple, Past Continuous i Present Perfect.',
 th:['Past Simple – zakończona czynność w określonym czasie w przeszłości: I visited Paris last year. Sygnały: yesterday, ago, last week, in 2020.','Czasowniki regularne: -ed (played, studied, stopped). Nieregularne trzeba znać: go–went, see–saw, buy–bought, write–wrote, eat–ate.','Past Continuous – czynność trwająca w przeszłości, przerwana inną: I was watching TV when the phone rang (was/were + -ing).','Present Perfect – doświadczenie lub skutek widoczny teraz, bez podania kiedy: I have never eaten sushi. She has just finished. Budowa: have/has + III forma (gone, seen, eaten, written).','Sygnały Present Perfect: ever, never, already, just, yet, since, for. Uwaga: z yesterday, ago, last… – zawsze Past Simple!'],
 ex:'I have been to London twice, but I went there last year for the first time. – doświadczenie bez daty (have been) i konkretny czas (last year → went).',
 how:['Szukaj określenia czasu: jest konkretna data/„ago” → Past Simple.','„ever/never/just/already” → Present Perfect (have/has + III forma).','Dwie czynności, z których jedna trwała, a druga ją przerwała → was/were + -ing oraz Past Simple.','Sprawdź formę nieregularną – zapamiętaj trzy formy: go–went–gone.']},
{id:'en_future',c:'#15803d',n:'Wyrażanie przyszłości',d:'will, be going to i Present Continuous dla planów.',
 th:['will – decyzja podjęta w chwili mówienia (I’ll help you!), przewidywanie oparte na opinii (I think it will be cold), obietnice.','be going to – zamiar zaplanowany wcześniej (I’m going to learn Spanish) albo przewidywanie na podstawie tego, co widać (Look at the clouds! It’s going to rain).','Present Continuous – ustalone plany z datą i miejscem: We’re meeting at 5 tomorrow.','Present Simple – rozkłady jazdy i programy: The train leaves at 7:15.','Pytania: Will you…? / Are you going to…? Przeczenia: won’t (= will not), isn’t going to.'],
 ex:'„Look at those clouds! It’s going to rain.” – widzimy dowód (chmury), więc używamy going to.',
 how:['Zapytaj: czy to decyzja „teraz” (will), plan wcześniejszy (going to), czy ustalone spotkanie (Present Continuous)?','Szukaj dowodu w sytuacji (chmury → going to).','Rozkład jazdy, plan lekcji → Present Simple.','Uważaj na formy: will + bezokolicznik bez to; am/is/are going to + bezokolicznik.']},
{id:'en_modal',c:'#047857',n:'Czasowniki modalne',d:'can, could, must, mustn’t, have to, don’t have to, should.',
 th:['can – umiejętność, pozwolenie, prośba (Can I go out?); could – umiejętność w przeszłości (I could swim when I was five) i grzeczna prośba.','must – silny obowiązek wynikający z przekonania mówiącego; have to – obowiązek wynikający z zasad (We have to wear a uniform).','mustn’t – ZAKAZ (You mustn’t smoke here). don’t have to – BRAK KONIECZNOŚCI (You don’t have to come – możesz, ale nie musisz).','should – rada (You should see a doctor).','Po czasownikach modalnych bezokolicznik bez to: She can swim (nie: can to swim). Wyjątek: have to.'],
 ex:'You mustn’t use your phone during the exam (zakaz). You don’t have to bring a calculator – there will be one on your desk (nie musisz).',
 how:['Ustal funkcję: umiejętność, prośba, obowiązek, zakaz, brak konieczności czy rada.','Najczęstsza pułapka: mustn’t (nie wolno) ≠ don’t have to (nie trzeba).','Przeszłość umiejętności → could.','Po modalnym czasownik w formie podstawowej.']},
{id:'en_adj',c:'#0f766e',n:'Przymiotniki, stopniowanie, określniki',d:'Stopniowanie, some/any, much/many, przedimki a/an/the.',
 th:['Przymiotniki krótkie: -er / the -est (tall – taller – the tallest; big – bigger – the biggest; happy – happier – the happiest).','Przymiotniki długie: more / the most (more interesting, the most expensive).','Nieregularne: good – better – the best; bad – worse – the worst; far – further – the furthest.','some – w zdaniach twierdzących; any – w pytaniach i przeczeniach. many – rzeczowniki policzalne (many friends), much – niepoliczalne (much milk).','a przed dźwiękiem spółgłoskowym (a book), an przed samogłoskowym (an apple, an hour); the – coś konkretnego, już znanego.'],
 ex:'This is the most interesting book I have ever read – it’s better than the film. – długi przymiotnik (most), nieregularny good → better.',
 how:['Policz sylaby przymiotnika: jedna → -er/-est, trzy i więcej → more/most.','Czy porównujesz dwie rzeczy (than) czy wszystkie (the …est)?','Przy some/any sprawdź, czy zdanie jest pytaniem lub przeczeniem.','Przy a/an słuchaj pierwszego DŹWIĘKU wyrazu, nie litery.']},
{id:'en_struct',c:'#0e7490',n:'Konstrukcje gramatyczne',d:'Tryb warunkowy, strona bierna, -ing czy to + bezokolicznik.',
 th:['Pierwszy tryb warunkowy – realna sytuacja w przyszłości: If it rains, we will stay at home. Po if – Present Simple (nie will!).','Zerowy tryb warunkowy – prawdy ogólne: If you heat ice, it melts.','Strona bierna: be + III forma. Teraźniejsza: English is spoken here. Przeszła: The bridge was built in 1890.','Po enjoy, like, love, hate, finish, stop – forma -ing (I enjoy reading). Po want, decide, hope, would like – to + bezokolicznik (I want to be a doctor).','Po przyimkach zawsze -ing: good at swimming, interested in painting.'],
 ex:'If you study hard, you will pass the exam. – po if Present Simple, w drugiej części will.',
 how:['Widzisz if? W tej części nie używaj will.','Ktoś coś robi czy coś jest robione? Jeśli „jest robione” → be + III forma.','Sprawdź czasownik przed luką: enjoy → -ing, want → to.','Po przyimku (at, in, of) zawsze -ing.']},
{id:'en_func',c:'#155e75',n:'Funkcje językowe',d:'Reagowanie w typowych sytuacjach: prośby, propozycje, podziękowania.',
 th:['Propozycje: How about…? / Let’s… / Why don’t we…? Odpowiedź: Good idea! / I’m afraid I can’t.','Prośby: Can/Could I…? Could you…? Odpowiedź: Sure, here you are. / Of course.','Podziękowania: Thank you! – You’re welcome. / No problem. Przeprosiny: Sorry I’m late. – Never mind. / That’s OK.','Gratulacje: Congratulations! Współczucie: I’m sorry to hear that. Życzenie zdrowia: Get well soon!','W sklepie i kawiarni: I’d like…, please. How much is it? Can I pay by card? Pytanie o drogę: Excuse me, how can I get to…?'],
 ex:'A: I’ve got a terrible cold. B: Oh no! I’m sorry to hear that. Get well soon!',
 how:['Przeczytaj sytuację i ustal funkcję: prośba, propozycja, przeprosiny, podziękowanie?','Odrzuć odpowiedzi, które są poprawne gramatycznie, ale nie pasują do sytuacji.','Zwróć uwagę na czas i formę pytania: Would you like…? → Yes, please / No, thank you.','Wybierz odpowiedź naturalną dla rozmowy, nie dosłowne tłumaczenie z polskiego.']},
{id:'en_rl',c:'#0369a1',n:'Czytanie i słuchanie',d:'Strategie do zadań z tekstem i nagraniem.',
 th:['Najpierw przeczytaj pytania – wiesz wtedy, czego szukać lub słuchać.','Na egzaminie każde nagranie słyszysz dwa razy: za pierwszym razem zaznacz wstępne odpowiedzi, za drugim – sprawdź.','Uważaj na pułapki: w nagraniu często pojawiają się wszystkie opcje (np. trzy godziny), ale tylko jedna jest poprawna.','W czytaniu szukaj synonimów: w tekście „cheap”, w odpowiedzi „not expensive”.','Zadania prawda/fałsz: opieraj się tylko na tekście, nie na własnej wiedzy.'],
 ex:'Pytanie: What time does the train leave? Nagranie: „It was supposed to leave at ten, but now it leaves at ten fifteen.” → Odpowiedź: 10:15 (nie 10:00!).',
 how:['Przeczytaj polecenie i podkreśl słowa-klucze w pytaniach.','Przy słuchaniu zapisuj liczby i godziny w brudnopisie.','Słuchaj do końca – informacja bywa poprawiana („Oh, sorry, I mean…”).','Przy czytaniu wracaj do tekstu i szukaj fragmentu, który potwierdza odpowiedź.']},
{id:'en_write',c:'#1e40af',n:'Wypowiedź pisemna',d:'E-mail i wpis na blogu: 50–120 wyrazów, 3 podpunkty.',
 th:['Na egzaminie piszesz krótki tekst (e-mail lub wpis na blogu) – 50–120 wyrazów, nie licząc podanego początku.','Polecenie ma 3 podpunkty. Za treść (0–4 pkt) liczy się odniesienie do każdego podpunktu i jego rozwinięcie (dodatkowy szczegół, przykład, uzasadnienie).','Spójność i logika (0–2), zakres środków językowych (0–2), poprawność (0–2). Razem 10 punktów.','Przydatne zwroty: Hi…! / Thanks for your email. / I’m writing to tell you about… / Guess what! / Let me know… / Write back soon. / Best wishes,','Każdy podpunkt rozwiń co najmniej jednym zdaniem: nie tylko „We went to Kraków”, ale też „We went to Kraków by train and visited the Wawel Castle.”'],
 ex:'Hi Mike, Guess what! Last week my class went on a trip to the mountains. We climbed a high peak and saw an amazing view. The best part was the evening by the campfire – we sang songs and told funny stories. Why don’t we go hiking together in the summer? Let me know! Best wishes, Ola',
 how:['Podkreśl 3 podpunkty polecenia i odhaczaj je przy pisaniu.','Każdy podpunkt: zdanie główne + rozwinięcie (szczegół, przykład, powód).','Używaj spójników: and, but, because, so, then.','Policz wyrazy (50–120) i sprawdź czasy oraz pisownię.']}
];

/* ================= GENERATORY GRAMATYCZNE ================= */
const VP=[['play','plays','playing','football'],['read','reads','reading','a book'],['watch','watches','watching','TV'],['study','studies','studying','English'],['cook','cooks','cooking','dinner'],['swim','swims','swimming','in the lake'],['write','writes','writing','an email'],['dance','dances','dancing','at the school disco'],['run','runs','running','in the park'],['do','does','doing','homework']];
X('en-pres','en_present','abcd',0,()=>{const v=P(VP),s=P(S3),cont=Math.random()<.5,sig=cont?P(['right now','at the moment']):P(['every Saturday','twice a week','usually','on Sundays']);
 const q=sig==='usually'?`${s} usually ___ ${v[3]}.`:`${s} ___ ${v[3]} ${sig}.`;const ok=cont?`is ${v[2]}`:v[1];
 return{q:`Choose the correct option: <b>${q}</b>`,o:[ok,cont?v[1]:`is ${v[2]}`,v[0],cont?`are ${v[2]}`:`${v[0]}ed`.replace(/eed$/,'ed').replace(/yed$/,'ied').replace(/ee?d$/,'ed')],e:`„${sig}” ${cont?'oznacza czynność trwającą teraz → Present Continuous: is + -ing':'oznacza nawyk lub powtarzalność → Present Simple; przy he/she trzeba dodać -s/-es'}.`,
 h:['Present Simple opisuje nawyki i rzeczy stałe, Present Continuous – to, co dzieje się teraz. O wyborze decydują słowa-sygnały w zdaniu.',`Znajdź sygnał czasu: „${sig}”. Do którego czasu pasuje?`,cont?`Present Continuous: ${s.includes('My')||s==='Tom'||s==='Anna'||s==='Our teacher'?'he/she':'?'} → is + czasownik z -ing.`:`Podmiot „${s}” to on/ona – w Present Simple dodajemy końcówkę -s/-es.`]}});
X('en-pres-txt','en_present','txt',0,()=>{const v=P(VP),s=P(S3),cont=Math.random()<.5,sig=cont?'right now':'every day';
 return{q:`Complete with the correct form of the verb in brackets: <b>${s} ___ (${v[0]}) ${v[3]} ${sig}.</b>`,acc:cont?[`is ${v[2]}`,`'s ${v[2]}`]:[v[1]],e:`Poprawnie: ${cont?`is ${v[2]}`:v[1]} – sygnał „${sig}”.`,
 h:['Słowa-sygnały: every day → Present Simple; right now → Present Continuous.','Podmiot jest w 3. osobie liczby pojedynczej (he/she).',cont?`Utwórz: is + ${v[0]} z końcówką -ing (uważaj na pisownię).`:`Dodaj do „${v[0]}” końcówkę -s, -es albo -ies.`]}});
const VI=[['go','went','gone','to the cinema'],['see','saw','seen','that film'],['eat','ate','eaten','sushi'],['write','wrote','written','a letter'],['buy','bought','bought','a new phone'],['take','took','taken','a lot of photos'],['meet','met','met','my cousin'],['make','made','made','a cake'],['swim','swam','swum','in the sea'],['visit','visited','visited','my grandparents']];
X('en-past','en_past','abcd',0,()=>{const v=P(VI),tp=R(0,2);
 if(tp===0){const w=P(['yesterday','last weekend','two days ago']);return{q:`Choose the correct option: <b>I ___ ${v[3]} ${w}.</b>`,o:[v[1],`have ${v[2]}`,v[0],`was ${v[0]}`],e:`„${w}” to konkretny czas w przeszłości → Past Simple: ${v[1]}.`,h:['Past Simple używamy, gdy mówimy, KIEDY coś się stało (yesterday, ago, last…). Present Perfect – gdy czas nie jest podany.',`Sygnał „${w}” – czy podaje konkretny czas?`,`Druga forma czasownika „${v[0]}” to „${v[1]}”.`]}}
 if(tp===1){return{q:`Choose the correct option: <b>I have never ___ ${v[3]}.</b>`,o:[...new Set([v[2],v[1],v[0],(v[0].replace(/e$/,'')+'ing').replace(/^(swim|run)ing$/,(m,s)=>s+s.slice(-1)+'ing'),v[0]+'s'])].slice(0,4),e:`„have never” → Present Perfect: have + III forma (${v[2]}).`,h:['Present Perfect (have/has + III forma) opisuje doświadczenia życiowe bez podania czasu – często z ever/never.','Po „have” potrzebna jest trzecia forma czasownika.',`Trzy formy: ${v[0]} – ${v[1]} – ?`]}}
 const a=P([['watch','watching','TV','the phone rang'],['read','reading','a book','my mum came in'],['cook','cooking','dinner','the lights went out']]);return{q:`Choose the correct option: <b>I ___ ${a[2]} when ${a[3]}.</b>`,o:[`was ${a[1]}`,`${a[0]}ed`.replace('reaed','read'),`am ${a[1]}`,`have ${a[0]}ed`.replace('reaed','read')],e:'Czynność trwała (was + -ing), gdy przerwało ją inne zdarzenie (Past Simple).',h:['Past Continuous (was/were + -ing) opisuje czynność w trakcie trwania w przeszłości, przerwaną krótszym zdarzeniem.','Która czynność trwała dłużej, a która ją przerwała?',`„when ${a[3]}” to krótkie zdarzenie. Co działo się w tle?`]}});
X('en-past-txt','en_past','txt',0,()=>{const v=P(VI),pp=Math.random()<.5;
 return{q:`Complete with the correct form of the verb in brackets: <b>${pp?`Have you ever ___ (${v[0]}) ${v[3]}?`:`We ___ (${v[0]}) ${v[3]} last Sunday.`}</b>`,acc:[pp?v[2]:v[1]],e:`${pp?'Have you ever… → Present Perfect, III forma':'last Sunday → Past Simple, II forma'}: ${pp?v[2]:v[1]}.`,
 h:['Ever/never → Present Perfect (have + III forma). Last…, yesterday, ago → Past Simple (II forma).',pp?'Po „have” wstaw trzecią formę.':'„last Sunday” to konkretny czas – użyj drugiej formy.',`Formy: ${v[0]} – ${v[1]} – ${v[2]}.`]}});
const ADJ=[['tall','taller','tallest'],['big','bigger','biggest'],['happy','happier','happiest'],['good','better','best'],['bad','worse','worst'],['expensive','more expensive','most expensive'],['interesting','more interesting','most interesting'],['fast','faster','fastest'],['easy','easier','easiest'],['hot','hotter','hottest']];
X('en-adj','en_adj','abcd',0,()=>{const a=P(ADJ),sup=Math.random()<.5;
 if(sup)return{q:`Choose the correct option: <b>It's the ___ day of the year.</b> (${a[0]})`,o:[a[2],a[1],`most ${a[0]}`===a[2]?`${a[0]}est`:`most ${a[0]}`,`${a[0]}er`===a[1]?`more ${a[0]}`:`${a[0]}er`],e:`Stopień najwyższy (the …): ${a[2]}.`,h:['Stopień najwyższy (the …est / the most …) porównuje coś ze wszystkimi innymi.','Przymiotnik krótki → -est, długi → most, nieregularny – trzeba znać.',`Stopniowanie: ${a[0]} – ${a[1]} – ?`]};
 return{q:`Choose the correct option: <b>This one is ___ than that one.</b> (${a[0]})`,o:[a[1],a[2],a[1].startsWith('more')?`${a[0]}er`:`more ${a[0]}`,`the ${a[1]}`],e:`„than” → stopień wyższy: ${a[1]}.`,h:['Stopień wyższy porównuje dwie rzeczy i łączy się z „than”.','Krótki przymiotnik: -er (uwaga na podwojenie: big → bigger, y → ier). Długi: more.',`Stopień wyższy od „${a[0]}” to…?`]}});
X('en-adj-txt','en_adj','txt',0,()=>{const a=P(ADJ),sup=Math.random()<.5;
 return{q:`Complete with the correct form of the adjective: <b>${sup?`Mount Everest is the ___ (${a[0]==='tall'?'high':a[0]}) mountain in the world.`:`My brother is ___ (${a[0]}) than me.`}</b>`,acc:sup?(a[0]==='tall'?['highest']:[a[2]]):[a[1]],e:sup?`Stopień najwyższy: ${a[0]==='tall'?'highest':a[2]}.`:`Stopień wyższy z „than”: ${a[1]}.`,
 h:['Than → stopień wyższy; the … in the world → stopień najwyższy.','Sprawdź długość przymiotnika i czy jest nieregularny (good, bad).',sup?'Dodaj -est albo most (lub forma nieregularna).':'Dodaj -er albo more (lub forma nieregularna).']}});

/* ================= ZADANIA STAŁE ================= */
const ST=[
 ['en_future','Look at those black clouds! It ___ rain.','is going to','will','rains','is raining','Widzimy dowód (chmury) → be going to.'],
 ['en_future','A: I’m thirsty. B: Wait, I ___ get you some water.','’ll','am going to','get','am getting','Decyzja podjęta w chwili mówienia → will (’ll).'],
 ['en_future','We ___ our grandparents tomorrow – we bought the train tickets last week.','are visiting','visit','visited','have visited','Ustalony plan na jutro → Present Continuous.'],
 ['en_future','I think people ___ on Mars one day.','will live','are living','lived','have lived','Przewidywanie oparte na opinii (I think) → will.'],
 ['en_future','The train ___ at 7:15 tomorrow morning.','leaves','left','has left','leave','Rozkład jazdy → Present Simple (3. osoba: leaves).'],
 ['en_modal','You ___ use your phone during the exam. It’s forbidden.','mustn’t','don’t have to','can','should','Zakaz → mustn’t.'],
 ['en_modal','Tomorrow is Saturday, so I ___ get up early.','don’t have to','mustn’t','must','can’t','Brak konieczności → don’t have to.'],
 ['en_modal','You look tired. You ___ go to bed earlier.','should','mustn’t','can’t','have','Rada → should.'],
 ['en_modal','She ___ swim when she was five.','could','can','must','should','Umiejętność w przeszłości → could.'],
 ['en_modal','In our school we ___ wear a uniform. It’s a rule.','have to','don’t have to','mustn’t','can’t','Obowiązek wynikający z zasad → have to.'],
 ['en_struct','If it ___ tomorrow, we’ll stay at home.','rains','will rain','rained','is raining','Po if w 1. trybie warunkowym – Present Simple.'],
 ['en_struct','If you study hard, you ___ the exam.','will pass','pass','passed','are passing','Druga część 1. trybu warunkowego → will + bezokolicznik.'],
 ['en_struct','This bridge ___ in 1890.','was built','built','is built','has built','Strona bierna w przeszłości: was + III forma.'],
 ['en_struct','English ___ in many countries.','is spoken','speaks','is speaking','spoke','Strona bierna w teraźniejszości: is + III forma.'],
 ['en_struct','I enjoy ___ books in the evening.','reading','to read','read','reads','Po enjoy → forma -ing.'],
 ['en_struct','I want ___ a doctor in the future.','to be','being','be','been','Po want → to + bezokolicznik.'],
 ['en_adj','There isn’t ___ milk in the fridge.','any','some','many','a','Przeczenie → any.'],
 ['en_adj','How ___ people came to the party?','many','much','any','a lot','People – policzalne → many.'],
 ['en_adj','She is ___ honest person.','an','a','the','–','„honest” zaczyna się od dźwięku samogłoskowego (h nieme) → an.'],
 ['en_adj','I’ve got ___ friends in London.','some','any','much','a','Zdanie twierdzące, l. mnoga → some.']];
VP.push(['clean','cleans','cleaning','my room'],['visit','visits','visiting','grandma'],['learn','learns','learning','Spanish'],['wash','washes','washing','the dishes'],['ride','rides','riding','a bike'],['draw','draws','drawing','pictures'],['listen','listens','listening','to music'],['go','goes','going','to the gym'],['help','helps','helping','her mum'],['fix','fixes','fixing','the car']);
VI.push(['drink','drank','drunk','hot chocolate'],['ride','rode','ridden','a horse'],['speak','spoke','spoken','to a famous actor'],['find','found','found','some money'],['lose','lost','lost','my keys'],['win','won','won','a competition'],['break','broke','broken','my arm'],['fly','flew','flown','in a helicopter'],['sing','sang','sung','in a choir'],['climb','climbed','climbed','a mountain'],['travel','travelled','travelled','by plane']);
ADJ.push(['cheap','cheaper','cheapest'],['beautiful','more beautiful','most beautiful'],['funny','funnier','funniest'],['old','older','oldest'],['dangerous','more dangerous','most dangerous'],['small','smaller','smallest'],['popular','more popular','most popular'],['far','further','furthest'],['busy','busier','busiest'],['thin','thinner','thinnest']);
ST.push(
 ['en_present','Water ___ at 100 degrees Celsius.','boils','is boiling','boil','boiled','Fakt naukowy, prawda ogólna → Present Simple (3. os.: boils).'],
 ['en_present','Be quiet! The baby ___.','is sleeping','sleeps','sleep','slept','„Be quiet!” – dzieje się teraz → Present Continuous.'],
 ['en_present','___ your brother like pizza?','Does','Do','Is','Are','Pytanie w Present Simple z he/she → Does.'],
 ['en_present','My parents ___ in a bank.','work','works','are work','working','Podmiot w l. mnogiej (they) → work bez -s.'],
 ['en_present','I ___ understand this word. Can you help me?','don’t','doesn’t','am not','isn’t','Przeczenie z I → don’t + czasownik.'],
 ['en_present','Look! Those boys ___ football in the rain.','are playing','play','plays','is playing','„Look!” → teraz; they → are + -ing.'],
 ['en_past','When I was a child, I ___ in Gdańsk.','lived','have lived','live','was live','„When I was a child” – zakończony okres w przeszłości → Past Simple.'],
 ['en_past','She ___ her homework yet.','hasn’t finished','didn’t finish','doesn’t finish','isn’t finishing','„yet” w przeczeniu → Present Perfect.'],
 ['en_past','We ___ each other since 2019.','have known','know','knew','are knowing','„since” → Present Perfect.'],
 ['en_past','What ___ you doing at 8 p.m. yesterday?','were','did','was','have','Czynność w trakcie o konkretnej porze w przeszłości → Past Continuous (were + -ing).'],
 ['en_past','I ___ my phone. I can’t find it anywhere.','have lost','lost','lose','was losing','Skutek widoczny teraz (nie mogę znaleźć) → Present Perfect.'],
 ['en_past','Did you ___ the match last night?','watch','watched','watching','watches','Po „did” czasownik w formie podstawowej.'],
 ['en_past','He ___ to school yesterday because he was ill.','didn’t go','hasn’t gone','doesn’t go','wasn’t go','„yesterday” → Past Simple; przeczenie: didn’t + forma podstawowa.'],
 ['en_future','I promise I ___ tell anyone.','won’t','am not going','don’t','am not','Obietnica → will/won’t.'],
 ['en_future','She has bought paint. She ___ paint her room.','is going to','will','paints','painted','Zamiar zaplanowany wcześniej (kupiła farbę) → be going to.'],
 ['en_future','Our flight ___ at 6:40 tomorrow.','leaves','is leaving to','will leaving','left','Rozkład lotów → Present Simple.'],
 ['en_future','A: The phone is ringing. B: I ___ answer it.','’ll','am going to','answer','answered','Decyzja w chwili mówienia → will.'],
 ['en_modal','___ I open the window? It’s hot in here.','Can','Must','Should to','Have','Prośba o pozwolenie → Can I…?'],
 ['en_modal','You ___ be late for the exam. The doors close at 9.','mustn’t','don’t have to','needn’t to','can','Zakaz/silna konieczność, by się nie spóźnić → mustn’t.'],
 ['en_modal','It’s a free museum. You ___ pay for the tickets.','don’t have to','mustn’t','have to','must','Bilety są darmowe – nie trzeba płacić → don’t have to.'],
 ['en_modal','My grandpa ___ speak three languages when he was young.','could','can','must','should','Umiejętność w przeszłości → could.'],
 ['en_modal','You’ve got a cold. You ___ drink hot tea.','should','mustn’t','can’t','don’t have to','Rada → should.'],
 ['en_adj','This is ___ film I have ever seen.','the best','the better','the goodest','best','Stopień najwyższy od good → the best.'],
 ['en_adj','My bag is ___ than yours.','heavier','heavyer','more heavy','heaviest','heavy → heavier (y → i + er).'],
 ['en_adj','Is there ___ sugar in the cupboard?','any','some','many','a','Pytanie z rzeczownikiem niepoliczalnym → any.'],
 ['en_adj','We haven’t got ___ time. Hurry up!','much','many','a few','some','time – niepoliczalne, przeczenie → much.'],
 ['en_adj','I saw ___ elephant at the zoo.','an','a','the','–','elephant zaczyna się od samogłoski → an.'],
 ['en_adj','___ sun is shining today.','The','A','An','–','Jest tylko jedno słońce → the.'],
 ['en_adj','He is as tall ___ his father.','as','than','like','that','Konstrukcja as … as – tak samo jak.'],
 ['en_adj','I have ___ friends in this town – only two.','a few','a lot of','much','many','Kilka (niewiele, ale trochę) – a few z rzeczownikami policzalnymi.'],
 ['en_struct','If you ___ ice, it melts.','heat','will heat','heated','are heating','Zerowy tryb warunkowy (prawda ogólna) → Present Simple w obu częściach.'],
 ['en_struct','If I ___ time tomorrow, I’ll call you.','have','will have','had','am having','Po if w 1. trybie warunkowym → Present Simple.'],
 ['en_struct','The Harry Potter books ___ by J.K. Rowling.','were written','wrote','are writing','have write','Strona bierna w przeszłości: were + III forma.'],
 ['en_struct','Our classroom ___ every day.','is cleaned','cleans','is cleaning','cleaned','Strona bierna w teraźniejszości: is + III forma.'],
 ['en_struct','She decided ___ a new phone.','to buy','buying','buy','bought','Po decide → to + bezokolicznik.'],
 ['en_struct','He is good at ___.','drawing','draw','to draw','draws','Po przyimku (at) → forma -ing.'],
 ['en_struct','Would you like ___ some tea?','to have','having','have','had','Po would like → to + bezokolicznik.'],
 ['en_struct','They finished ___ the house at 5 p.m.','painting','to paint','paint','painted','Po finish → forma -ing.'],
 ['en_struct','This is the boy ___ won the race.','who','which','where','what','Zaimek względny dla osób → who.'],
 ['en_struct','That’s the shop ___ I bought my trainers.','where','who','which','when','Miejsce → where.']
);

ST.forEach((s,i)=>X('en-st-'+i,s[0],'abcd',0,()=>({q:`Choose the correct option: <b>${s[1]}</b>`,o:[s[2],s[3],s[4],s[5]],e:s[6],
 h:[topics.find(t=>t.id===s[0]).th[0],'Przeczytaj całe zdanie i znajdź słowo, które decyduje o formie (sygnał czasu, if, zakaz, liczba mnoga…).',`Wskazówka: ${s[6].split('→')[0].trim()}.`]})));

/* ===== (dodatkowe generatory) ===== */

/* ===== ZADANIA GENEROWANE: formy czasowników, poprawne zdania, słownictwo ===== */
X('en-irr','en_past','txt',0,()=>{const v=P(VI.filter(x=>x[1]!==x[0]+'ed'&&!x[1].endsWith('ed'))),pp=Math.random()<.5;
 return{q:`Write the ${pp?'past participle (III forma)':'Past Simple form (II forma)'} of the verb <b>${v[0]}</b>.`,acc:[pp?v[2]:v[1]],e:`${v[0]} – ${v[1]} – ${v[2]}.`,
 h:['Czasowniki nieregularne trzeba znać na pamięć: forma podstawowa – Past Simple – Past Participle (np. go – went – gone).','II forma służy do Past Simple (I went), III forma – do Present Perfect i strony biernej (I have gone, it was written).',`Zacznij od: ${v[0]} – ${pp?v[1]+' – ?':'?'}`]}});
const TM=['every day','every weekend','on Mondays','twice a week'];
X('en-correct','en_present','abcd',0,()=>{const v=P(VP),s=P(S3),tm=P(TM),cont=Math.random()<.4;const nw=cont?'right now':tm;
 const ok=cont?`${s} is ${v[2]} ${v[3]} ${nw}.`:`${s} ${v[1]} ${v[3]} ${nw}.`;
 const bad=cont?[`${s} ${v[1]} ${v[3]} ${nw}.`,`${s} are ${v[2]} ${v[3]} ${nw}.`,`${s} is ${v[0]} ${v[3]} ${nw}.`]:[`${s} ${v[0]} ${v[3]} ${nw}.`,`${s} is ${v[0]} ${v[3]} ${nw}.`,`${s} ${v[2]} ${v[3]} ${nw}.`];
 return{q:'Which sentence is correct?',o:[ok,...bad],e:`Poprawnie: „${ok}” – ${cont?'„right now” → Present Continuous: is + -ing':`„${nw}” → Present Simple, 3. osoba z -s/-es`}.`,
 h:['Sprawdź każde zdanie: czy czas pasuje do określenia czasu i czy forma czasownika zgadza się z podmiotem.',`Określenie „${nw}” wskazuje ${cont?'na Present Continuous':'na Present Simple'}.`,cont?'Present Continuous = is/am/are + czasownik z -ing.':'Present Simple z he/she: czasownik + -s/-es, bez „is”.']}});
X('en-correct-past','en_past','abcd',0,()=>{const v=P(VI);const w=P(['yesterday','last summer','two weeks ago']);const ok=`I ${v[1]} ${v[3]} ${w}.`;
 const bad=[...new Set([`I have ${v[2]} ${v[3]} ${w}.`,`I ${v[0]} ${v[3]} ${w}.`,`I was ${v[0]} ${v[3]} ${w}.`,`I did ${v[1]} ${v[3]} ${w}.`])].filter(x=>x!==ok).slice(0,3);
 return{q:'Which sentence is correct?',o:[ok,...bad],e:`„${w}” → Past Simple: ${v[1]}. Present Perfect nie łączy się z określeniami typu yesterday, ago, last…`,
 h:['Określenia yesterday, ago, last… wymagają Past Simple.','Present Perfect (have + III forma) nie łączy się z dokładnym czasem w przeszłości.',`II forma czasownika „${v[0]}” to „${v[1]}”.`]}});
const VOC=[['borrow','pożyczyć (od kogoś)'],['lend','pożyczyć (komuś)'],['already','już'],['yet','jeszcze / już (w pytaniach)'],['enough','wystarczająco'],['expensive','drogi'],['cheap','tani'],['weather','pogoda'],['neighbour','sąsiad'],['journey','podróż'],['luggage','bagaż'],['receipt','paragon'],['bill','rachunek'],['to book','zarezerwować'],['to miss the bus','spóźnić się na autobus'],['to fail an exam','oblać egzamin'],['to pass an exam','zdać egzamin'],['to take a photo','zrobić zdjęcie'],['healthy','zdrowy'],['to be afraid of','bać się'],['to be good at','być dobrym w'],['to look for','szukać'],['to look after','opiekować się'],['to look forward to','nie móc się doczekać'],['to get up','wstawać'],['to turn off','wyłączyć'],['to put on','założyć (ubranie)'],['to take off','zdjąć (ubranie) / wystartować'],['to give up','poddać się / rzucić (nałóg)'],['to find out','dowiedzieć się'],['crowded','zatłoczony'],['quiet','cichy'],['lazy','leniwy'],['friendly','przyjazny'],['bored','znudzony'],['boring','nudny'],['tired','zmęczony'],['worried','zmartwiony'],['proud','dumny'],['brave','odważny'],['ceiling','sufit'],['floor','podłoga / piętro'],['stairs','schody'],['kitchen','kuchnia'],['bathroom','łazienka'],['to cook','gotować'],['to fry','smażyć'],['knife','nóż'],['fork','widelec'],['spoon','łyżka'],['to win','wygrać'],['to lose','przegrać / zgubić'],['match','mecz'],['coach','trener / autokar'],['ticket','bilet'],['platform','peron'],['flight','lot'],['to land','wylądować'],['sunny','słoneczny'],['cloudy','pochmurny'],['foggy','mglisty'],['to rain','padać (deszcz)'],['umbrella','parasol'],['library','biblioteka'],['bookshop','księgarnia'],['chemist’s','apteka'],['baker’s','piekarnia'],['butcher’s','sklep mięsny'],['to be ill','być chorym'],['headache','ból głowy'],['sore throat','ból gardła'],['medicine','lekarstwo'],['to save money','oszczędzać pieniądze'],['to spend money','wydawać pieniądze'],['pocket money','kieszonkowe'],['subject','przedmiot szkolny'],['homework','praca domowa'],['timetable','plan lekcji / rozkład jazdy'],['to be late','spóźnić się'],['to share','dzielić się']];
X('en-voc','en_rl','abcd',0,()=>{const v=P(VOC);const back=Math.random()<.5;const pool=VOC.filter(x=>x!==v);
 return back?{q:`Jak po angielsku powiesz: <b>${v[1]}</b>?`,o:[v[0],...[...new Set(pool.map(x=>x[0]))].sort(()=>Math.random()-.5).slice(0,3)],e:`${v[1]} – ${v[0]}.`,h:['Na egzaminie słownictwo sprawdzają zadania z lukami i wybór wyrazu pasującego do kontekstu.','Przypomnij sobie zdanie, w którym użyłbyś tego słowa po angielsku.',`Szukasz słowa o znaczeniu: „${v[1]}”.`]}
 :{q:`Co znaczy <b>${v[0]}</b>?`,o:[v[1],...[...new Set(pool.map(x=>x[1]))].sort(()=>Math.random()-.5).slice(0,3)],e:`${v[0]} – ${v[1]}.`,h:['Na egzaminie słownictwo sprawdzają zadania z lukami i wybór wyrazu pasującego do kontekstu.','Spróbuj ułożyć z tym słowem krótkie zdanie po angielsku – pomoże ci to przypomnieć znaczenie.',`Pomyśl o kontekście: gdzie najczęściej słyszysz „${v[0]}”?`]}});

/* ================= FUNKCJE JĘZYKOWE ================= */
const FN=[
 ['Chcesz zaproponować koledze wspólne wyjście do kina. Co powiesz?','How about going to the cinema tonight?','I went to the cinema yesterday.','What a great film it was!','I’m afraid I can’t.'],
 ['Spóźniłeś się na spotkanie z koleżanką. Co powiesz?','Sorry I’m late.','You’re welcome.','Never mind.','Excuse me, where is the station?'],
 ['Kolega mówi: „Thank you for your help.” Jak zareagujesz?','You’re welcome.','Thank you too.','Yes, please.','I’m sorry.'],
 ['Koleżanka pyta: „Can I borrow your pen?” Jak zareagujesz?','Sure, here you are.','No, I’m not.','Yes, I can.','It’s mine pen.'],
 ['Kolega pyta: „What does your brother look like?” Jak odpowiesz?','He’s tall and has dark hair.','He likes football.','He’s fine, thanks.','He looks at the window.'],
 ['Koleżanka pyta: „How was your holiday?” Jak odpowiesz?','It was great, thanks!','I’m going to Spain.','By plane.','Yes, I was.'],
 ['Chcesz zapytać przechodnia o drogę na dworzec. Co powiesz?','Excuse me, how can I get to the station?','Where were you yesterday?','Is the station big?','I’m going to the station.'],
 ['Kelner pyta: „What would you like?” Jak odpowiesz?','I’d like a hot chocolate, please.','I like chocolate.','Yes, I would.','It’s delicious.'],
 ['Kolega mówi: „I’ve passed my exam!” Jak zareagujesz?','Congratulations!','Bless you!','Never mind.','Get well soon!'],
 ['Koleżanka mówi: „I’ve got a terrible headache.” Jak zareagujesz?','Oh no! You should take a rest.','Congratulations!','That’s a great idea.','Me too, I’m fine.'],
 ['Gospodyni pyta: „Would you like some more cake?” Nie chcesz więcej. Co powiesz?','No, thanks. I’m full.','Yes, I would like.','You’re welcome.','Here you are.'],
 ['Dzwonisz i chcesz rozmawiać z Kate. Osoba odbiera: „Hello?” Co powiesz?','Hello, can I speak to Kate, please?','Hello, I’m speaking to Kate.','Kate is speaking English.','Hello, are you Kate’s phone?'],
 ['Kolega pyta: „What’s the weather like?” Jak odpowiesz?','It’s sunny and warm.','I like sunny weather.','It’s Monday.','Yes, it is.'],
 ['Koleżanka mówi: „Let’s meet at five.” Zgadzasz się. Co powiesz?','OK, see you then!','Nice to meet you.','I meet at five.','Yes, it is.']];
FN.push(
 ['Kolega mówi: „Let’s go swimming!” Nie masz czasu. Co odpowiesz?','Sorry, I can’t. I have to study.','Yes, I can swim.','Swimming is a sport.','I went swimming.'],
 ['Pytasz w sklepie o cenę koszulki. Co powiesz?','How much is this T-shirt?','How many T-shirts?','Is this T-shirt?','What colour do you like?'],
 ['Sprzedawca pyta: „Can I help you?” Szukasz butów. Co odpowiesz?','Yes, please. I’m looking for trainers.','No, I can’t.','Yes, I help you.','I’m fine, thanks.'],
 ['Chcesz zapytać kolegę, czy pożyczy ci rower. Co powiesz?','Could I borrow your bike, please?','Can you lend my bike?','Do you like your bike?','Where is your bike from?'],
 ['Kolega kichnął. Co powiesz?','Bless you!','Congratulations!','Cheers!','Good luck!'],
 ['Koleżanka mówi: „I’ve lost my dog.” Jak zareagujesz?','Oh no! I’m so sorry. Can I help you look for him?','That’s great news!','Congratulations!','Never mind, it’s fine.'],
 ['Kolega ma jutro ważny mecz. Co mu powiesz?','Good luck!','Bless you!','Well done!','Get well soon!'],
 ['Chcesz poznać czyjeś imię. Co powiesz?','What’s your name?','How are you?','Where are you?','How old is your name?'],
 ['Ktoś pyta: „How often do you go to the cinema?” Jak odpowiesz?','About once a month.','For two hours.','At the cinema.','Yes, I do.'],
 ['Ktoś pyta: „How long does the journey take?” Jak odpowiesz?','About three hours.','By train.','At 6 o’clock.','Very long trains.'],
 ['Koleżanka pyta: „What do you do in your free time?” Jak odpowiesz?','I usually play the guitar.','I’m free now.','It’s free.','I did my homework.'],
 ['Chcesz zaproponować pomoc starszej pani z ciężką torbą. Co powiesz?','Can I help you with your bag?','Can you help me?','Your bag is heavy.','Where is your bag?'],
 ['Nie usłyszałeś, co powiedział nauczyciel. Co powiesz?','Sorry, could you repeat that, please?','Sorry, I’m late.','Excuse me, where is the toilet?','You’re welcome.'],
 ['Kolega pyta: „Do you mind if I open the window?” Nie masz nic przeciwko. Co odpowiesz?','No, not at all. Go ahead.','Yes, of course I mind.','Yes, open it, I mind.','No, I don’t like windows.'],
 ['W restauracji chcesz zapłacić. Co powiesz kelnerowi?','Could I have the bill, please?','Could I have the menu, please?','How much are you?','I’d like to order.'],
 ['Ktoś pyta: „Whose bag is this?” To twoja torba. Co odpowiesz?','It’s mine.','It’s me.','It’s my.','It’s I.'],
 ['Kolega pyta: „Which do you prefer, tea or coffee?” Jak odpowiesz?','I prefer tea.','Yes, please.','Tea is hot.','I drink.'],
 ['Koleżanka zaprasza: „Would you like to come to my party?” Przyjmujesz zaproszenie. Co powiesz?','I’d love to! Thanks for inviting me.','Yes, I like parties.','No, thanks. I’d love to.','I am a party.'],
 ['Chcesz wiedzieć, o której zaczyna się film. Co zapytasz?','What time does the film start?','How long is the film?','Where is the film?','Who is in the film?'],
 ['Kolega pyta: „How are you?” Czujesz się dobrze. Co odpowiesz?','I’m fine, thanks. And you?','I’m fifteen.','I’m a student.','How are you?']
);


FN.forEach((f,i)=>X('en-fn-'+i,'en_func','abcd',0,()=>({q:f[0],o:[f[1],f[2],f[3],f[4]],e:`Najlepiej pasuje: „${f[1]}”.`,
 h:['Zadania z funkcji językowych sprawdzają, czy umiesz zareagować naturalnie w typowej sytuacji. Kilka odpowiedzi może być poprawnych gramatycznie, ale tylko jedna pasuje do sytuacji.','Ustal funkcję wypowiedzi: propozycja, przeprosiny, prośba, podziękowanie, gratulacje?','Przeczytaj każdą odpowiedź jako kolejną kwestię rozmowy – która brzmi naturalnie?']})));

/* ================= CZYTANIE ================= */
G('en-r-camp','en_rl',()=>({ctx:'<b>SUMMER CAMP AT LAKE WOODS</b><br>For teenagers aged 12–15 · 1–14 August<br>Activities: kayaking, climbing, campfire evenings<br>Price: £350 (meals included)<br>Phones are not allowed during activities.<br>Sign up by 30 June at the school office.',items:[
 {k:'abcd',q:'Who is the camp for?',o:['teenagers aged 12–15','children under 12','parents and children','students over 15'],e:'„For teenagers aged 12–15”.'},
 {k:'abcd',q:'What is included in the price?',o:['meals','a new phone','transport to the lake','climbing shoes'],e:'„Price: £350 (meals included)”.'},
 {k:'pf',q:'Are the sentences true or false?',s:[['Participants can use phones during kayaking.',false],['You must sign up by the end of June.',true]],e:'Telefony są niedozwolone podczas zajęć. Zapisy do 30 czerwca.'}]}));
G('en-r-jake','en_rl',()=>({ctx:'<b>From:</b> Jake<br>Hi Ola,<br>Thanks for your email! Last weekend I went to a music festival with my cousin. We saw my favourite band, but it rained all day, so we got really wet! Next month my family is moving to a new flat near the city centre. I’m a bit sad because I’ll have to change schools, but my new room will be much bigger. Are you coming to London in the summer?<br>Write soon,<br>Jake',items:[
 {k:'abcd',q:'Why did Jake and his cousin get wet?',o:['It rained all day.','They swam in a lake.','They fell into a fountain.','They washed a car.'],e:'„it rained all day, so we got really wet”.'},
 {k:'abcd',q:'Why is Jake a bit sad about moving?',o:['He will have to change schools.','His new room is smaller.','He will live far from the centre.','His cousin is moving too.'],e:'„I’m a bit sad because I’ll have to change schools”.'},
 {k:'pf',q:'Are the sentences true or false?',s:[['Jake went to the festival alone.',false],['Jake’s new flat is near the city centre.',true]],e:'Był z kuzynem. Mieszkanie jest blisko centrum.'}]}));
G('en-r-dogs','en_rl',()=>({ctx:'<b>Reading dogs at school</b><br>Some schools in Britain have special “reading dogs”. Once a week a calm, friendly dog visits the school and stays in a quiet room. Children who find reading difficult read stories aloud to the dog. Teachers say that shy pupils feel more relaxed, because the dog listens patiently and never laughs at mistakes. After a few months many children read more confidently – and some of them even start reading for fun at home.',items:[
 {k:'abcd',q:'What is the main idea of the text?',o:['Dogs help shy children to read with more confidence.','Dogs learn to read at school.','Schools need more teachers.','Children should not read aloud.'],e:'Tekst opisuje, jak psy pomagają nieśmiałym dzieciom czytać pewniej.'},
 {k:'abcd',q:'Why do shy pupils feel relaxed?',o:['The dog never laughs at their mistakes.','They read in the playground.','The teacher reads for them.','They can choose any book.'],e:'„the dog listens patiently and never laughs at mistakes”.'},
 {k:'abcd',q:'How often does the dog visit the school?',o:['once a week','every day','twice a month','once a year'],e:'„Once a week a calm, friendly dog visits the school”.'}]}));

/* ================= SŁUCHANIE (lektor przeglądarki) ================= */
G('en-l-train','en_rl',()=>({listen:[['M','Excuse me, when does the next train to Oxford leave?'],['F','It was supposed to leave at ten, but today it leaves at ten fifteen, from platform three.'],['M','Thank you. And how much is a return ticket?'],['F','It’s twenty-four pounds.']],items:[
 {k:'abcd',q:'What time does the next train to Oxford leave?',o:['10:15','10:00','10:50','3:00'],e:'„today it leaves at ten fifteen” – 10:00 to pierwotny plan.'},
 {k:'abcd',q:'Which platform does the train leave from?',o:['3','2','4','10'],e:'„from platform three”.'},
 {k:'abcd',q:'How much is a return ticket?',o:['£24','£14','£20','£42'],e:'„It’s twenty-four pounds”.'}]}));
G('en-l-plan','en_rl',()=>({listen:[['F','Hi Tom! Are you free on Saturday?'],['M','In the morning I have a football match, but I’m free in the afternoon.'],['F','Great! Let’s go to the new science museum. It opens at nine and closes at six.'],['M','Good idea. Shall we meet at the bus stop at two?'],['F','Perfect. See you then!']],items:[
 {k:'abcd',q:'What is Tom doing on Saturday morning?',o:['playing in a football match','visiting a museum','waiting at the bus stop','working at a shop'],e:'„In the morning I have a football match”.'},
 {k:'abcd',q:'Where are they going to meet?',o:['at the bus stop','at the museum','at the stadium','at Tom’s house'],e:'„Shall we meet at the bus stop at two?”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['The museum closes at six.',true],['They are meeting at nine.',false]],e:'Muzeum zamykane o 18:00. Spotkanie o 14:00 (o 9:00 muzeum się otwiera).'}]}));
G('en-l-dentist','en_rl',()=>({listen:[['F','Hello, this is Doctor Brown’s dental clinic. I’m calling about your appointment on Thursday. I’m afraid the doctor is ill, so the appointment is cancelled. Could you come on Friday at half past four instead? Please call us back to confirm. Thank you, goodbye.']],items:[
 {k:'abcd',q:'Why is the clinic calling?',o:['The Thursday appointment is cancelled.','The patient forgot to pay.','The clinic is moving.','The doctor wants a new patient.'],e:'„the appointment is cancelled”.'},
 {k:'abcd',q:'When is the new appointment?',o:['Friday, 4:30','Thursday, 4:30','Friday, 3:30','Thursday, 5:30'],e:'„on Friday at half past four”.'},
 {k:'abcd',q:'What should the listener do?',o:['call the clinic back','come on Thursday','send an email','buy some medicine'],e:'„Please call us back to confirm”.'}]}));

/* ===== NOWE TEKSTY DO CZYTANIA ===== */
const RD=(id,ctx,items)=>G(id,'en_rl',()=>({ctx,items}));
RD('en-r-zoo','<b>CITY ZOO – NOTICE</b><br>From 1 May the zoo opens at 9 a.m. and closes at 7 p.m.<br>Feeding the penguins: every day at 3 p.m.<br>Please do not feed the animals yourself.<br>Students with a student card pay half price.<br>The café is closed on Mondays.',[
 {k:'abcd',q:'What time does the zoo close from 1 May?',o:['7 p.m.','9 a.m.','3 p.m.','9 p.m.'],e:'„closes at 7 p.m.”'},
 {k:'abcd',q:'Who can get a cheaper ticket?',o:['students with a student card','families with dogs','people who come on Monday','visitors who feed the penguins'],e:'„Students with a student card pay half price.”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['Visitors can feed the animals themselves.',false],['You can’t buy a coffee in the zoo café on Monday.',true]],e:'Karmić zwierząt nie wolno. Kawiarnia jest zamknięta w poniedziałki.'}]);
RD('en-r-blog','<b>Mia’s blog</b><br>Last month I started learning to play the drums. My parents weren’t happy at first because drums are loud! So now I practise in my grandad’s garage. He was a drummer in a rock band in the 1980s, so he gives me lessons for free. Next week we are going to play together at my school’s talent show. I’m nervous, but I’m also really excited.',[
 {k:'abcd',q:'Why does Mia practise in her grandad’s garage?',o:['because the drums are too loud at home','because her grandad has no house','because the school is closed','because she likes cars'],e:'Rodzice nie byli zadowoleni, bo perkusja jest głośna.'},
 {k:'abcd',q:'What did Mia’s grandad do in the 1980s?',o:['He played the drums in a rock band.','He was a music teacher.','He sold drums.','He organised talent shows.'],e:'„He was a drummer in a rock band in the 1980s.”'},
 {k:'abcd',q:'How does Mia feel about the talent show?',o:['nervous but excited','bored','angry','sad and tired'],e:'„I’m nervous, but I’m also really excited.”'}]);
RD('en-r-recipe','<b>Easy banana pancakes</b><br>You need: 1 banana, 2 eggs, a pinch of cinnamon.<br>1. Mash the banana with a fork.<br>2. Add the eggs and cinnamon and mix well.<br>3. Heat a little oil in a pan and fry small pancakes for about one minute on each side.<br>Serve with yoghurt and fresh fruit. No sugar needed – the banana makes them sweet!',[
 {k:'abcd',q:'What is the first thing you do?',o:['mash the banana','heat the oil','add the eggs','fry the pancakes'],e:'Krok 1: „Mash the banana with a fork.”'},
 {k:'abcd',q:'Why don’t you need sugar?',o:['The banana makes the pancakes sweet.','The yoghurt is very sweet.','Cinnamon is a kind of sugar.','Eggs are sweet.'],e:'„No sugar needed – the banana makes them sweet!”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['You fry each side for about one minute.',true],['The recipe needs flour.',false]],e:'Smaży się ok. minuty z każdej strony. Mąki nie ma w przepisie.'}]);
RD('en-r-email2','<b>From:</b> Sophie<br>Hi Kasia,<br>I’m so happy you’re coming to stay with us in July! You’ll sleep in my room – my mum has bought a new sofa bed for you. My town is small, but there’s a beautiful beach only ten minutes away by bike. Don’t forget your swimsuit! Also, my brother Tom is learning Polish, so he wants to practise with you. Please bring some photos of your family – my parents would love to see them.<br>See you soon!<br>Sophie',[
 {k:'abcd',q:'Where will Kasia sleep?',o:['on a sofa bed in Sophie’s room','in a hotel','in Tom’s room','in a tent on the beach'],e:'„You’ll sleep in my room – my mum has bought a new sofa bed for you.”'},
 {k:'abcd',q:'How can you get to the beach?',o:['by bike in ten minutes','by train in an hour','only by car','on foot in two hours'],e:'„only ten minutes away by bike”'},
 {k:'abcd',q:'What does Sophie ask Kasia to bring?',o:['a swimsuit and photos of her family','a bike','Polish books for Tom','a sofa bed'],e:'„Don’t forget your swimsuit!” oraz „Please bring some photos of your family”.'}]);
RD('en-r-robot','<b>Robots in the classroom?</b><br>In some Japanese schools, small robots help children learn English. The robots can talk, answer simple questions and play language games. Teachers say that shy students are more willing to speak to a robot than in front of the whole class, because a robot never laughs at mistakes. However, the robots cannot replace teachers. They can’t understand feelings or explain difficult ideas in different ways. Most experts believe that robots will be helpers, not teachers.',[
 {k:'abcd',q:'Why do shy students like speaking to robots?',o:['A robot doesn’t laugh at their mistakes.','Robots give them good marks.','Robots speak Japanese.','Robots are very funny.'],e:'„a robot never laughs at mistakes”'},
 {k:'abcd',q:'What can’t the robots do?',o:['understand feelings','talk','play language games','answer simple questions'],e:'„They can’t understand feelings…”'},
 {k:'abcd',q:'What is the main idea of the text?',o:['Robots can help in lessons, but they won’t replace teachers.','Robots will soon replace all teachers.','Japanese students don’t like English.','Robots are too expensive for schools.'],e:'Tekst kończy się wnioskiem: roboty będą pomocnikami, nie nauczycielami.'}]);
RD('en-r-lost','<b>LOST!</b><br>Black and white cat called Pepper. Lost on Saturday evening near Park Road. He’s very friendly but a bit scared of dogs. He’s wearing a red collar with a small bell.<br>If you see him, please call Olivia: 07700 900123.<br>Reward: £50!',[
 {k:'abcd',q:'Where was the cat lost?',o:['near Park Road','in the city centre','at the vet’s','near the school'],e:'„Lost on Saturday evening near Park Road.”'},
 {k:'abcd',q:'How can you recognise Pepper?',o:['He’s black and white and has a red collar with a bell.','He’s all black and very big.','He has a blue collar.','He is scared of people.'],e:'„Black and white cat… red collar with a small bell.”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['Pepper is scared of dogs.',true],['Olivia will give £15 to the person who finds the cat.',false]],e:'Kot boi się psów. Nagroda to 50 funtów.'}]);
RD('en-r-volunteer','<b>Teen volunteers</b><br>Every Saturday morning, a group of teenagers from Bristol meets at the local park. They pick up litter, plant flowers and repair old benches. The idea came from fifteen-year-old Leo, who was tired of seeing rubbish everywhere. “At first there were only three of us,” he says. “Now we are more than forty!” The town council was so impressed that it gave the group money to buy new tools.',[
 {k:'abcd',q:'Why did Leo start the group?',o:['He was tired of seeing rubbish everywhere.','He wanted to earn money.','His teacher told him to.','He needed new tools.'],e:'„Leo, who was tired of seeing rubbish everywhere”'},
 {k:'abcd',q:'How many people are in the group now?',o:['more than forty','three','fifteen','exactly forty'],e:'„Now we are more than forty!”'},
 {k:'abcd',q:'What did the town council do?',o:['gave the group money for new tools','closed the park','built new benches','asked the group to stop'],e:'„gave the group money to buy new tools”'}]);
RD('en-r-museum','<b>Science Museum – Holiday Workshops</b><br>Monday: Build a robot (ages 10–14), 10:00–12:00<br>Wednesday: Space and planets (ages 8–12), 11:00–13:00<br>Friday: Kitchen chemistry (ages 12–16), 14:00–16:00<br>All workshops cost £8. Book online – places are limited!',[
 {k:'abcd',q:'Which workshop is for a 15-year-old?',o:['Kitchen chemistry','Space and planets','Build a robot','none of them'],e:'Kitchen chemistry jest dla wieku 12–16. Robot – 10–14, kosmos – 8–12.'},
 {k:'abcd',q:'When does the workshop about planets start?',o:['on Wednesday at 11:00','on Monday at 10:00','on Friday at 14:00','on Wednesday at 13:00'],e:'„Wednesday: Space and planets… 11:00–13:00”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['All workshops have the same price.',true],['You can only book at the museum.',false]],e:'Każde warsztaty kosztują 8 funtów. Rezerwacja jest online.'}]);
RD('en-r-sport','<b>An unusual sport</b><br>Have you heard of underwater hockey? Players wear masks, snorkels and fins, and they push a heavy puck along the bottom of a swimming pool with short sticks. The game started in England in the 1950s. Divers invented it to keep fit during the cold winter months when they couldn’t dive in the sea. Today there are world championships, and teams from over twenty countries take part.',[
 {k:'abcd',q:'Where do players move the puck?',o:['along the bottom of a swimming pool','on ice','on the beach','on the surface of the sea'],e:'„push a heavy puck along the bottom of a swimming pool”'},
 {k:'abcd',q:'Why was the game invented?',o:['so divers could keep fit in winter','to replace football','for a TV programme','to teach children to swim'],e:'„to keep fit during the cold winter months when they couldn’t dive in the sea”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['The sport started in the 1950s.',true],['Only English teams play the sport today.',false]],e:'Gra powstała w latach 50. Dziś grają drużyny z ponad 20 krajów.'}]);

/* ===== NOWE NAGRANIA ===== */
const LS=(id,listen,items)=>G(id,'en_rl',()=>({listen,items}));
LS('en-l-cinema',[['F','Two tickets for the seven o’clock film, please.'],['M','I’m sorry, it’s sold out. There are still seats for the nine fifteen show.'],['F','Oh, that’s quite late. OK, we’ll take them. How much is it?'],['M','It’s eight pounds each, so sixteen pounds altogether.']],[
 {k:'abcd',q:'Why can’t the woman see the seven o’clock film?',o:['It is sold out.','It is too expensive.','It is cancelled.','It is too late.'],e:'„I’m sorry, it’s sold out.”'},
 {k:'abcd',q:'What time is the film they choose?',o:['9:15','7:00','8:00','9:50'],e:'„seats for the nine fifteen show”'},
 {k:'abcd',q:'How much do they pay altogether?',o:['£16','£8','£15','£60'],e:'„sixteen pounds altogether”'}]);
LS('en-l-weather',[['M','And now the weather for tomorrow. In the morning it will be cloudy and cool, with temperatures around twelve degrees. In the afternoon the sun will come out and it will get warmer – up to eighteen degrees. But take an umbrella in the evening, because heavy rain is coming from the west.']],[
 {k:'abcd',q:'What will the weather be like in the morning?',o:['cloudy and cool','sunny and hot','rainy and windy','snowy'],e:'„In the morning it will be cloudy and cool”'},
 {k:'abcd',q:'What is the highest temperature tomorrow?',o:['18 degrees','12 degrees','8 degrees','20 degrees'],e:'„up to eighteen degrees”'},
 {k:'abcd',q:'When will it rain?',o:['in the evening','in the morning','at lunchtime','all day'],e:'„take an umbrella in the evening”'}]);
LS('en-l-shop',[['F','Hello, can I help you?'],['M','Yes, I’d like to return this jacket. It’s too small.'],['F','Do you have the receipt?'],['M','Yes, here it is. Do you have it in a larger size?'],['F','Let me check… Yes, we have it in large, but only in blue, not in green.'],['M','Blue is fine. I’ll take it.']],[
 {k:'abcd',q:'Why does the man want to return the jacket?',o:['It is too small.','It is too expensive.','It is broken.','He doesn’t like the colour.'],e:'„It’s too small.”'},
 {k:'abcd',q:'What colour jacket does he get in the end?',o:['blue','green','black','red'],e:'„we have it in large, but only in blue… Blue is fine.”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['The man has the receipt.',true],['The shop has the jacket in large in green.',false]],e:'Ma paragon. W rozmiarze L jest tylko niebieska.'}]);
LS('en-l-school',[['M','Good morning, everyone. Some information about tomorrow’s trip to the castle. The coach leaves at half past eight, not at eight as I said last week. Please be at the school gate at quarter past eight. Bring a packed lunch and a raincoat. We’ll be back at about four o’clock.']],[
 {k:'abcd',q:'What time does the coach leave?',o:['8:30','8:00','8:15','4:00'],e:'„The coach leaves at half past eight, not at eight”'},
 {k:'abcd',q:'Where should students meet?',o:['at the school gate','at the castle','at the bus station','in the classroom'],e:'„be at the school gate at quarter past eight”'},
 {k:'abcd',q:'What do students need to bring?',o:['a packed lunch and a raincoat','money for lunch and a camera','sports clothes','an umbrella and a map'],e:'„Bring a packed lunch and a raincoat.”'}]);
LS('en-l-doctor',[['M','Hello, I’d like to make an appointment with Doctor Evans.'],['F','Is it urgent?'],['M','Not really. I’ve had a sore throat for three days.'],['F','Doctor Evans is free on Thursday at ten, or Friday at half past two.'],['M','I’m at school on Thursday morning, so Friday, please.']],[
 {k:'abcd',q:'What is the problem?',o:['a sore throat','a broken leg','a headache','a stomach ache'],e:'„I’ve had a sore throat for three days.”'},
 {k:'abcd',q:'When is the appointment?',o:['Friday at 2:30','Thursday at 10:00','Friday at 10:00','Thursday at 2:30'],e:'Chłopak jest w szkole w czwartek rano, więc wybiera piątek o 14:30.'},
 {k:'abcd',q:'How long has he been ill?',o:['three days','one week','two days','since yesterday'],e:'„for three days”'}]);
LS('en-l-holiday',[['F','So, Jack, how was your holiday in Scotland?'],['M','Amazing! We stayed in a small cottage near a lake. It rained a lot, but we still went hiking every day.'],['F','Did you see any animals?'],['M','Yes, lots of deer, and one day we saw a golden eagle! My sister took a great photo of it.']],[
 {k:'abcd',q:'Where did Jack stay?',o:['in a cottage near a lake','in a hotel in the city','in a tent on the beach','with his grandparents'],e:'„We stayed in a small cottage near a lake.”'},
 {k:'abcd',q:'What was the weather like?',o:['It rained a lot.','It was sunny every day.','It snowed.','It was very hot.'],e:'„It rained a lot”'},
 {k:'abcd',q:'Who took a photo of the eagle?',o:['Jack’s sister','Jack','Jack’s dad','a guide'],e:'„My sister took a great photo of it.”'}]);
LS('en-l-party',[['F','Hi Ben! It’s Amy. Are you coming to my birthday party on Saturday?'],['M','Of course! What time does it start?'],['F','At five. But it isn’t at my house any more – it’s at the bowling centre in Green Street.'],['M','Great! Do I need to bring anything?'],['F','No, just yourself. Oh, and comfortable socks for bowling!']],[
 {k:'abcd',q:'Where is the party?',o:['at the bowling centre','at Amy’s house','at Ben’s house','in the park'],e:'„it isn’t at my house any more – it’s at the bowling centre”'},
 {k:'abcd',q:'What time does the party start?',o:['5:00','7:00','6:00','Saturday morning'],e:'„At five.”'},
 {k:'abcd',q:'What should Ben bring?',o:['comfortable socks','a cake','a present for Amy’s brother','bowling shoes'],e:'„just yourself… and comfortable socks for bowling!”'}]);
LS('en-l-radio',[['M','Welcome to Teen Radio. Today in our studio we have Lily, who is only fourteen and has already written two books. Lily, when did you start writing?'],['F','When I was nine. My first story was about a dragon who was afraid of fire!'],['M','And what is your new book about?'],['F','It’s about a girl who travels in time to ancient Egypt.']],[
 {k:'abcd',q:'How old is Lily?',o:['14','9','12','19'],e:'„who is only fourteen”'},
 {k:'abcd',q:'What was her first story about?',o:['a dragon who was afraid of fire','a girl in ancient Egypt','a time machine','a radio presenter'],e:'„My first story was about a dragon who was afraid of fire!”'},
 {k:'abcd',q:'Where does the girl in the new book travel?',o:['to ancient Egypt','to the future','to a dragon’s cave','to London'],e:'„travels in time to ancient Egypt”'}]);
LS('en-l-sports',[['M','Hi, I’d like some information about the swimming club.'],['F','Sure. We have lessons for teenagers on Tuesdays and Thursdays from six to seven.'],['M','How much does it cost?'],['F','It’s twenty pounds a month, but the first lesson is free.'],['M','Great. Do I need to bring my own towel?'],['F','Yes, please. And a swimming cap – it’s required.']],[
 {k:'abcd',q:'When are the lessons for teenagers?',o:['Tuesdays and Thursdays','Mondays and Wednesdays','every day','only at weekends'],e:'„on Tuesdays and Thursdays”'},
 {k:'abcd',q:'How much is the first lesson?',o:['It’s free.','£20','£6','£7'],e:'„the first lesson is free”'},
 {k:'pf',q:'Are the sentences true or false?',s:[['You must wear a swimming cap.',true],['The club gives you a towel.',false]],e:'Czepek jest wymagany. Ręcznik trzeba przynieść własny.'}]);


/* ================= WYPOWIEDŹ PISEMNA ================= */
const KR_EN=[['Treść',4,'odniesienie się do 3 podpunktów i rozwinięcie każdego'],['Spójność i logika',2,'tekst czyta się płynnie, są spójniki'],['Zakres środków językowych',2,'różnorodne słownictwo i struktury'],['Poprawność środków językowych',2,'mało błędów gramatycznych i ortograficznych']];
const WR=[
 {q:'Wróciłeś/wróciłaś z wycieczki klasowej. W e-mailu do kolegi z Anglii:<br>• napisz, dokąd pojechaliście,<br>• opisz, co najbardziej Ci się podobało,<br>• zaproponuj wspólny wyjazd w przyszłości.<br>Rozpocznij od: <i>Hi Mike,</i>',m:'Hi Mike, Guess what! Last week my class went on a trip to the Tatra Mountains. We stayed in a small hostel and climbed a high peak. The best part was the evening by the campfire – we sang songs and told funny stories. The view from the top was amazing too! Why don’t we go hiking together next summer? I can show you the most beautiful trails. Let me know what you think! Best wishes, Ola'},
 {q:'Twoja klasa organizuje akcję charytatywną. We wpisie na blogu:<br>• napisz, na czym polega akcja,<br>• wyjaśnij, dlaczego zdecydowaliście się ją zorganizować,<br>• zachęć czytelników do udziału.',m:'Hi everyone! This month my class is organising a charity cake sale at our school. We are baking cakes and cookies, and all the money will go to the local animal shelter. We decided to do it because the shelter has a lot of dogs and cats and needs food and blankets for winter. Please come to our school hall on Friday after lessons – buy a cake, help the animals and have fun with us! See you there!'},
 {q:'Masz nowe hobby. W e-mailu do koleżanki z Kanady:<br>• napisz, czym się zajmujesz,<br>• opisz, jak zaczęła się Twoja przygoda z tym hobby,<br>• zapytaj o jej zainteresowania.<br>Rozpocznij od: <i>Hi Emma,</i>',m:'Hi Emma, How are you? I want to tell you about my new hobby – I’ve started taking photos of nature. Every weekend I go to the forest with my camera and photograph birds and flowers. It all started last summer when my uncle gave me his old camera for my birthday. Since then I’ve taken hundreds of pictures! What about you? What do you like doing in your free time? Write back soon! Love, Kasia'}];
/* ===== NOWE TEMATY WYPOWIEDZI PISEMNEJ ===== */
WR.push(
 {q:'Twoja szkoła organizuje dzień sportu. We wpisie na blogu:<br>• napisz, jakie zawody się odbyły,<br>• opisz, w czym wziąłeś/wzięłaś udział i jak Ci poszło,<br>• zaproponuj, co można zmienić w przyszłym roku.',m:'Hi everyone! Last Friday our school had a Sports Day. There were running races, a volleyball tournament and a funny sack race for teachers! I took part in the 400-metre race and I came second, so I got a silver medal. I was really proud. Next year I think we should add a basketball competition because a lot of students love basketball. What do you think? Write in the comments!'},
 {q:'Kolega z Anglii pyta o Twoje święta. W e-mailu:<br>• napisz, jak spędziłeś/spędziłaś święta,<br>• opisz potrawę, która najbardziej Ci smakowała,<br>• zaproś go na święta do Polski.<br>Rozpocznij od: <i>Hi Jack,</i>',m:'Hi Jack, Thanks for your email! I spent Christmas with my family at my grandparents’ house in the mountains. On Christmas Eve we had twelve dishes and opened presents. My favourite dish was pierogi with cabbage and mushrooms – my grandma makes the best ones in the world! Why don’t you come to Poland next Christmas? You can stay with us and try all our traditional food. Let me know! Best wishes, Tomek'},
 {q:'Przeprowadziłeś/przeprowadziłaś się do nowego mieszkania. W e-mailu do koleżanki z Irlandii:<br>• napisz, gdzie teraz mieszkasz,<br>• opisz swój nowy pokój,<br>• zapytaj ją o jej plany na wakacje.<br>Rozpocznij od: <i>Hi Ciara,</i>',m:'Hi Ciara, I have some big news – we moved to a new flat last month! Now we live near the city centre, so I can walk to school in ten minutes. My new room is bigger than the old one. It has a large window, a blue sofa and lots of shelves for my books. I painted one wall green myself! What about you? What are your plans for the summer holidays? Write back soon! Love, Zosia'},
 {q:'Byłeś/byłaś na koncercie. We wpisie na blogu:<br>• napisz, kto wystąpił i gdzie odbył się koncert,<br>• opisz, co najbardziej Ci się podobało,<br>• poleć czytelnikom muzykę tego wykonawcy.',m:'Hi everyone! Last Saturday I went to a concert of my favourite band, Blue Lights, at the stadium in Warsaw. There were thousands of people there! The best moment was when the singer invited a girl from the audience to sing with her on stage. The atmosphere was amazing and everybody was dancing. If you like pop-rock, you should listen to their new album. I’m sure you’ll love it!'},
 {q:'Twój kolega z Kanady chce zacząć uprawiać sport. W e-mailu:<br>• napisz, jaki sport uprawiasz,<br>• wyjaśnij, dlaczego warto go spróbować,<br>• podaj radę, jak zacząć.<br>Rozpocznij od: <i>Hi Ryan,</i>',m:'Hi Ryan, It’s great that you want to start doing sport! I play volleyball three times a week in a school club. I think you should try it because it’s a team sport, so you meet a lot of new friends, and it keeps you really fit. My advice is to start slowly – find a local club for beginners and go to a free first lesson. Don’t forget comfortable shoes! Good luck and tell me how it goes. Cheers, Kuba'},
 {q:'Wziąłeś/wzięłaś udział w szkolnym projekcie ekologicznym. We wpisie na blogu:<br>• napisz, na czym polegał projekt,<br>• opisz, co było najtrudniejsze,<br>• zachęć czytelników do dbania o środowisko.',m:'Hello readers! This spring my class took part in an eco project called “Clean River”. For two weeks we collected rubbish near the river in our town and made posters about recycling. The most difficult part was carrying heavy bags of rubbish – we found more than one hundred plastic bottles! Please remember: every small action helps. Use a reusable bottle, sort your rubbish and turn off the lights when you leave a room!'}
);

WR.forEach((w,i)=>X('en-wr-'+i,'en_write','essay',10,()=>({q:w.q,min:50,max:120,crit:KR_EN,steps:['Przykładowa odpowiedź:',w.m],
 h:['Wypowiedź pisemna to 50–120 wyrazów. Za treść liczy się odniesienie do każdego z 3 podpunktów i jego rozwinięcie – brak podpunktu to utrata punktów.','Plan: powitanie → podpunkt 1 + szczegół → podpunkt 2 + szczegół → podpunkt 3 + szczegół → pożegnanie. Używaj spójników: and, but, because, so.','Przydatne zwroty: Guess what!, Last week…, The best part was…, Why don’t we…?, Let me know!, Write back soon!']})));

/* ================= CIEKAWOSTKI ================= */
const facts=[
 ['en_rl','„The quick brown fox jumps over the lazy dog” zawiera wszystkie litery alfabetu angielskiego – to pangram.'],
 ['en_rl','Najczęściej używaną literą w angielskich tekstach jest „e”.'],
 ['en_rl','Po podboju Anglii przez Normanów w 1066 roku do angielskiego trafiły tysiące słów z francuskiego, np. „beef”, „pork”.'],
 ['en_write','W brytyjskim angielskim piszemy „colour”, a w amerykańskim „color”.'],
 ['en_write','Słowo „bookkeeper” ma trzy pary podwójnych liter z rzędu: oo, kk, ee.'],
 ['en_write','„Strengths” to jedno z najdłuższych angielskich słów o jednej sylabie.'],
 ['en_write','W słowie „facetious” samogłoski a, e, i, o, u występują w kolejności alfabetycznej.'],
 ['en_present','Końcówkę -s w 3. osobie (he plays) zapomina wielu uczniów – to najczęstszy błąd na egzaminach.'],
 ['en_present','„Ough” czyta się różnie: though, through, rough, cough – angielska wymowa bywa podchwytliwa.'],
 ['en_past','„Go – went – gone”: forma „went” pochodzi od dawnego czasownika „wend” (iść, wędrować).'],
 ['en_past','Angielski ma ponad 200 czasowników nieregularnych, ale około 50 z nich wystarcza w codziennych rozmowach.'],
 ['en_future','„Will” było kiedyś czasownikiem „chcieć” – stąd w angielskim „willpower”, czyli siła woli.'],
 ['en_modal','„Mustn’t” oznacza zakaz, a „don’t have to” – brak konieczności. To jedna z najczęstszych pułapek egzaminacyjnych.'],
 ['en_adj','„Good – better – best” i „bad – worse – worst” to najważniejsze nieregularne stopniowania.'],
 ['en_adj','Mówimy „an hour”, bo „h” w „hour” jest nieme, ale „a house”, bo „h” wymawiamy.'],
 ['en_struct','Wyrażenie „OK” pojawiło się w gazetach w Bostonie w 1839 roku jako żartobliwy skrót od „oll korrect”.'],
 ['en_func','„Bless you!” mówi się po kichnięciu – to odpowiednik polskiego „Na zdrowie!”.'],
 ['en_func','Brytyjczycy bardzo często mówią „sorry” – nawet gdy to ktoś inny na nich wpadł.'],
 ['en_func','„How do you do?” to bardzo formalne powitanie – odpowiada się na nie… tym samym pytaniem.'],
 ['en_rl','Na egzaminie każde nagranie słyszysz dwa razy – za drugim razem sprawdzaj odpowiedzi.'],
 ['en_write','Na egzaminie wypowiedź pisemna to 50–120 wyrazów i aż 10 z 55 punktów.']];

facts.push(
 ['en_rl','„Bookworm” (dosłownie „książkowy robak”) to po angielsku mól książkowy.'],
 ['en_write','W e-mailu nieformalnym możesz zacząć od „Hi…!” i zakończyć „Love,”, „Best wishes,” albo „Cheers,”.'],
 ['en_past','„Read” w przeszłości pisze się tak samo, ale czyta inaczej: /red/ zamiast /riːd/.'],
 ['en_present','Brytyjczycy mówią „I’ve got a dog”, a Amerykanie częściej „I have a dog” – obie formy są poprawne.'],
 ['en_adj','„Further” i „farther” znaczą „dalej”. „Further” używa się też w znaczeniu „dodatkowy” (further information).'],
 ['en_struct','„Tomato” Brytyjczycy wymawiają /təˈmɑːtəʊ/, a Amerykanie /təˈmeɪtoʊ/.'],
 ['en_func','„Cheers!” w Wielkiej Brytanii to nie tylko toast, ale też potoczne „dzięki”.'],
 ['en_modal','„Can” w zdaniu „Can I go out?” to prośba o pozwolenie, a „May I go out?” brzmi bardziej oficjalnie.'],
 ['en_future','W angielskim nie ma osobnej formy czasu przyszłego – używa się will, going to albo czasów teraźniejszych.'],
 ['en_rl','Najdłuższe angielskie słowo w popularnych słownikach to „pneumonoultramicroscopicsilicovolcanoconiosis” – nazwa choroby płuc.'],
 ['en_write','W angielskim po „Dear Sir or Madam” kończymy list „Yours faithfully”, a po „Dear Mr Smith” – „Yours sincerely”.']
);

window.SUBJ_DATA=window.SUBJ_DATA||{};
window.SUBJ_DATA.ang={topics,facts,L,mk(e){for(let i=0;i<40;i++){const x=e.fn();if(!x)continue;if(e.grp){const shared={n:0};return x.items.map((it,j)=>({...it,t:it.t||e.t,ctx:x.ctx,listen:x.listen,au:shared,gid:e.id,id:e.id+'#'+j,h:it.h||[x.listen?'W zadaniach ze słuchu najpierw przeczytaj pytania, potem słuchaj nagrania. Na egzaminie słyszysz je dwa razy.':'Najpierw przeczytaj pytanie, potem znajdź w tekście fragment, którego dotyczy.','Szukaj słów z pytania albo ich synonimów w '+(x.listen?'nagraniu':'tekście')+'. Uważaj na informacje, które pojawiają się, ale są potem poprawiane.','Wróć do fragmentu i sprawdź, czy Twoja odpowiedź wynika z niego wprost.']}))}return{...x,id:e.id,t:e.t,k:e.k,...(e.pts?{pts:e.pts}:{})}}throw new Error('en '+e.id)}};
})();

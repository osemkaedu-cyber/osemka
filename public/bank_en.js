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
ST.forEach((s,i)=>X('en-st-'+i,s[0],'abcd',0,()=>({q:`Choose the correct option: <b>${s[1]}</b>`,o:[s[2],s[3],s[4],s[5]],e:s[6],
 h:[topics.find(t=>t.id===s[0]).th[0],'Przeczytaj całe zdanie i znajdź słowo, które decyduje o formie (sygnał czasu, if, zakaz, liczba mnoga…).',`Wskazówka: ${s[6].split('→')[0].trim()}.`]})));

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

/* ================= WYPOWIEDŹ PISEMNA ================= */
const KR_EN=[['Treść',4,'odniesienie się do 3 podpunktów i rozwinięcie każdego'],['Spójność i logika',2,'tekst czyta się płynnie, są spójniki'],['Zakres środków językowych',2,'różnorodne słownictwo i struktury'],['Poprawność środków językowych',2,'mało błędów gramatycznych i ortograficznych']];
const WR=[
 {q:'Wróciłeś/wróciłaś z wycieczki klasowej. W e-mailu do kolegi z Anglii:<br>• napisz, dokąd pojechaliście,<br>• opisz, co najbardziej Ci się podobało,<br>• zaproponuj wspólny wyjazd w przyszłości.<br>Rozpocznij od: <i>Hi Mike,</i>',m:'Hi Mike, Guess what! Last week my class went on a trip to the Tatra Mountains. We stayed in a small hostel and climbed a high peak. The best part was the evening by the campfire – we sang songs and told funny stories. The view from the top was amazing too! Why don’t we go hiking together next summer? I can show you the most beautiful trails. Let me know what you think! Best wishes, Ola'},
 {q:'Twoja klasa organizuje akcję charytatywną. We wpisie na blogu:<br>• napisz, na czym polega akcja,<br>• wyjaśnij, dlaczego zdecydowaliście się ją zorganizować,<br>• zachęć czytelników do udziału.',m:'Hi everyone! This month my class is organising a charity cake sale at our school. We are baking cakes and cookies, and all the money will go to the local animal shelter. We decided to do it because the shelter has a lot of dogs and cats and needs food and blankets for winter. Please come to our school hall on Friday after lessons – buy a cake, help the animals and have fun with us! See you there!'},
 {q:'Masz nowe hobby. W e-mailu do koleżanki z Kanady:<br>• napisz, czym się zajmujesz,<br>• opisz, jak zaczęła się Twoja przygoda z tym hobby,<br>• zapytaj o jej zainteresowania.<br>Rozpocznij od: <i>Hi Emma,</i>',m:'Hi Emma, How are you? I want to tell you about my new hobby – I’ve started taking photos of nature. Every weekend I go to the forest with my camera and photograph birds and flowers. It all started last summer when my uncle gave me his old camera for my birthday. Since then I’ve taken hundreds of pictures! What about you? What do you like doing in your free time? Write back soon! Love, Kasia'}];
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

window.SUBJ_DATA=window.SUBJ_DATA||{};
window.SUBJ_DATA.ang={topics,facts,L,mk(e){for(let i=0;i<40;i++){const x=e.fn();if(!x)continue;if(e.grp){const shared={n:0};return x.items.map((it,j)=>({...it,t:it.t||e.t,ctx:x.ctx,listen:x.listen,au:shared,gid:e.id,id:e.id+'#'+j,h:it.h||[x.listen?'W zadaniach ze słuchu najpierw przeczytaj pytania, potem słuchaj nagrania. Na egzaminie słyszysz je dwa razy.':'Najpierw przeczytaj pytanie, potem znajdź w tekście fragment, którego dotyczy.','Szukaj słów z pytania albo ich synonimów w '+(x.listen?'nagraniu':'tekście')+'. Uważaj na informacje, które pojawiają się, ale są potem poprawiane.','Wróć do fragmentu i sprawdź, czy Twoja odpowiedź wynika z niego wprost.']}))}return{...x,id:e.id,t:e.t,k:e.k,...(e.pts?{pts:e.pts}:{})}}throw new Error('en '+e.id)}};
})();

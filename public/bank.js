/* Ósemka – bank zadań. Każdy schemat losuje liczby i kontekst, a odpowiedź poprawna jest zawsze pierwsza (aplikacja tasuje kolejność). */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[R(0,a.length-1)];
const r2=x=>Math.round(x*100)/100;
const f=n=>typeof n!=='number'?n:(Number.isInteger(r2(n))?r2(n).toLocaleString('pl-PL'):r2(n).toLocaleString('pl-PL',{maximumFractionDigits:2})).replace(/-/g,'−');
const zl=n=>r2(n).toFixed(2).replace('.',',')+' zł';
const F=(a,b)=>`<sup>${a}</sup>⁄<sub>${b}</sub>`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a*b/gcd(a,b);
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):F(n,d)};
const pad=m=>String(m).padStart(2,'0');
const clk=(h,m)=>`${h}:${pad(m)}`;
const hm=t=>`${Math.floor(t/60)} h ${t%60} min`;
const sup=n=>`<sup>${String(n).replace('-','−')}</sup>`;
const tC=v=>(v<0?'−':'')+Math.abs(v)+'°C';
const lin=(k,m)=>`${k===1?'':k}x ${m<0?'−':'+'} ${Math.abs(m)}`;
const N=['Ola','Kuba','Zosia','Antek','Maja','Filip','Hania','Staś','Lena','Igor','Julia','Tymek','Nina','Bartek'];
const pl=(n,a,b,c)=>!Number.isInteger(n)?b:n===1?a:(n%10>=2&&n%10<=4&&(n%100<12||n%100>14))?b:c;
const two=()=>{const a=P(N);let b=P(N);while(b===a)b=P(N);return[a,b]};
/* opcje: poprawna pierwsza, bez powtórek, uzupełniane liczbami obok poprawnej */
function O(ans,c,fm=f){const s=[fm(ans)];const add=v=>{if(v==null||(typeof v==='number'&&(!isFinite(v)||v<=0)))return;const x=fm(typeof v==='number'?r2(v):v);if(!s.includes(x))s.push(x)};c.forEach(v=>{if(s.length<4)add(v)});if(typeof ans==='number'){const st=ans>=20?Math.max(1,Math.round(ans/10)):1;for(let k=1;s.length<4&&k<30;k++){add(ans+k*st);if(s.length<4)add(ans-k*st)}}return s.slice(0,4)}
const L=[];const X=(id,t,k,pts,fn)=>L.push({id,t,k,pts,fn});

/* ---------- rysunki ---------- */
const svg=(vb,lab,inner)=>`<svg viewBox="${vb}" role="img" aria-label="${lab}">${inner}</svg>`;
const figDach=b=>svg('0 0 260 130',`Przekrój dachu, kąt przy podstawie ${b} stopni`,`<polygon points="20,110 240,110 130,${110-Math.round(110*Math.tan(b*Math.PI/180))}" fill="color-mix(in srgb,var(--acc) 12%,transparent)" stroke="currentColor" stroke-width="2"/><path d="M58,110 A38,38 0 0 0 ${20+38*Math.cos(b*Math.PI/180)},${110-38*Math.sin(b*Math.PI/180)}" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="64" y="104" font-size="13" fill="currentColor">${b}°</text><text x="125" y="${110-Math.round(110*Math.tan(b*Math.PI/180))+28}" font-size="15" font-weight="700" fill="var(--acc)">?</text><text x="112" y="126" font-size="12" fill="currentColor">poziom</text>`);
const figKw=svg('0 0 180 175','Kwadrat ABCD, punkt E środek boku AB, zaznaczony trójkąt EBC',`<polygon points="90,150 150,150 150,30" fill="color-mix(in srgb,var(--acc) 22%,transparent)"/><rect x="30" y="30" width="120" height="120" fill="none" stroke="currentColor" stroke-width="2"/><line x1="90" y1="150" x2="150" y2="30" stroke="currentColor" stroke-width="2"/><g font-size="14" fill="currentColor"><text x="14" y="166">A</text><text x="154" y="166">B</text><text x="154" y="26">C</text><text x="14" y="26">D</text><text x="85" y="168">E</text></g>`);
function figBars(c,xt,yt){const mx=Math.max(...c),st=mx>10?4:2,top=Math.ceil(mx/st)*st,sc=120/top,W=300,bw=Math.min(40,200/c.length),gap=(W-50)/c.length;let g='';for(let v=0;v<=top;v+=st)g+=`<line x1="40" x2="${W-6}" y1="${150-v*sc}" y2="${150-v*sc}" stroke="var(--line)"/><text x="32" y="${154-v*sc}" text-anchor="end">${v}</text>`;
 return svg(`0 0 ${W} 192`,`Diagram słupkowy: ${c.map((v,i)=>i+' – '+v).join(', ')}`,`<g font-size="12" fill="currentColor">${g}${c.map((v,i)=>`<rect x="${48+i*gap+(gap-bw)/2}" y="${150-v*sc}" width="${bw}" height="${v*sc}" rx="3" fill="var(--acc)"/><text x="${48+i*gap+gap/2}" y="168" text-anchor="middle">${i}</text>`).join('')}<text x="${W/2+20}" y="188" text-anchor="middle">${xt}</text><text x="4" y="14">${yt}</text></g>`)}
function figTrap(B,t,h){const s=Math.min(180/B,96/h),x0=30,y0=130,tb=x0+t*s,bb=x0+B*s,yt=y0-h*s;return svg('0 0 240 165',`Trapez prostokątny: podstawy ${B} m i ${t} m, wysokość ${h} m`,`<polygon points="${x0},${y0} ${bb},${y0} ${tb},${yt} ${x0},${yt}" fill="color-mix(in srgb,var(--ok) 14%,transparent)" stroke="currentColor" stroke-width="2"/><path d="M${x0},${y0-10} h10 v10 M${x0},${yt+10} h10 v-10" fill="none" stroke="currentColor"/><g font-size="13" fill="currentColor"><text x="${(x0+bb)/2-14}" y="150">${B} m</text><text x="${(x0+tb)/2-14}" y="${yt-8}">${t} m</text><text x="0" y="${(y0+yt)/2+4}">${h} m</text><text x="${(tb+bb)/2+8}" y="${(y0+yt)/2}" fill="var(--acc)" font-weight="700">?</text></g>`)}
function figRect(a,b){return svg('0 0 220 150',`Prostokąt ${a} na ${b} z przekątną`,`<rect x="20" y="20" width="180" height="100" fill="color-mix(in srgb,var(--ok) 12%,transparent)" stroke="currentColor" stroke-width="2"/><line x1="20" y1="120" x2="200" y2="20" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 4"/><g font-size="13" fill="currentColor"><text x="96" y="140">${f(a)} m</text><text x="204" y="74">${f(b)} m</text></g>`)}
function figBox(a,b,c,u){return svg('0 0 230 160',`Prostopadłościan ${a} na ${b} na ${c} ${u}`,`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30,60 h120 v80 h-120 z" fill="color-mix(in srgb,var(--acc) 10%,transparent)"/><path d="M30,60 l40,-35 h120 l-40,35 M190,25 v80 l-40,35"/></g><path d="M30,140 l40,-35 h120 M70,105 v-80" fill="none" stroke="currentColor" stroke-dasharray="4 4"/><g font-size="13" fill="currentColor"><text x="74" y="156">${f(a)} ${u}</text><text x="174" y="132">${f(b)} ${u}</text><text x="196" y="70">${f(c)} ${u}</text></g>`)}

/* ================= LICZBY I DZIAŁANIA ================= */
X('l-zakupy','liczby','abcd',0,()=>{const [a,b]=P([['jabłek','gruszek'],['ziemniaków','marchwi'],['truskawek','czereśni'],['pomidorów','ogórków'],['śliwek','winogron']]);const n=P(N),k1=R(2,4),k2=R(1,3),p1=R(25,89)*10,p2=R(25,89)*10,c1=k1*p1,c2=k2*p2,t=c1+c2,pay=t<5000?5000:10000;
 return{q:`${n} kupuje ${k1} kg ${a} po ${zl(p1/100)} za kilogram i ${k2} kg ${b} po ${zl(p2/100)} za kilogram. Płaci banknotem ${pay/100} zł. Ile reszty otrzyma?`,
 o:O((pay-t)/100,[t/100,(pay-t)/100-1,(pay-c1-p2)/100],zl),
 e:`Koszt ${a}: ${k1} · ${zl(p1/100)} = ${zl(c1/100)}. Koszt ${b}: ${k2} · ${zl(p2/100)} = ${zl(c2/100)}. Razem ${zl(t/100)}, więc reszta to ${pay/100} − ${f(t/100)} = ${zl((pay-t)/100)}. Pułapka: ${zl(t/100)} to koszt zakupów, a nie reszta.`,
 h:['Cena „za kilogram” mówi, ile kosztuje JEDEN kilogram. Kupując 3 kg, płacisz tę cenę trzy razy – dlatego mnożymy cenę przez liczbę kilogramów. Mnożenie to po prostu szybkie dodawanie tych samych liczb.','Zrób to w czterech krokach: 1) koszt pierwszego produktu, 2) koszt drugiego, 3) dodaj oba koszty, 4) reszta = banknot − koszt zakupów. Przeczytaj jeszcze raz pytanie: chodzi o resztę, nie o cenę zakupów.',`Pierwszy krok: ${k1} · ${zl(p1/100)} = ${zl(c1/100)}. Teraz policz koszt ${b} i dodaj oba wyniki.`]}});

X('l-czas','liczby','abcd',0,()=>{const [ctx,dst]=P([['Pociąg odjeżdża z Krakowa','do Gdańska'],['Autobus wyrusza z Lublina','do Wrocławia'],['Samochód rusza z Poznania','do Zakopanego'],['Pociąg odjeżdża z Warszawy','do Szczecina']]);const sh=R(6,10),sm=R(35,55);let em=R(5,25);while(sm-em===30)em=R(5,25);const eh=sh+R(3,6),d=(eh*60+em)-(sh*60+sm);
 return{q:`${ctx} o ${clk(sh,sm)} i przyjeżdża ${dst} o ${clk(eh,em)} tego samego dnia. Ile trwa podróż?`,
 o:O(hm(d),[hm(d+60),hm((eh-sh)*60+(sm-em)),hm((eh-sh-1)*60+(sm-em)),hm(d+40)]),
 e:`Od ${clk(sh,sm)} do ${sh+1}:00 mija ${60-sm} min, od ${sh+1}:00 do ${eh}:00 – ${eh-sh-1} h, a od ${eh}:00 do ${clk(eh,em)} – ${em} min. Razem ${hm(d)}.`,
 h:['Godzina ma 60 minut, a nie 100. Dlatego czasu nie odejmuje się jak liczb z przecinkiem: gdy „pożyczasz” godzinę, dostajesz 60 minut. Tu minuty końca są mniejsze niż minuty startu, więc taka pożyczka jest potrzebna.','Najpewniej liczyć „po kawałku” na osi czasu: 1) od godziny startu do najbliższej pełnej godziny, 2) pełne godziny, 3) minuty od ostatniej pełnej godziny do przyjazdu. Na koniec dodaj kawałki.',`Od ${clk(sh,sm)} do ${sh+1}:00 mija ${60-sm} min. Teraz policz pełne godziny od ${sh+1}:00 do ${eh}:00 i dodaj ${em} min.`]}});

X('l-ksiazka','liczby','pf',0,()=>{const [[a,b],[c,d]]=P([[[2,5],[1,3]],[[1,4],[2,5]],[[1,3],[1,4]],[[3,8],[1,4]],[[1,6],[3,8]],[[2,9],[1,3]],[[3,10],[2,5]]]);const n=P(N),M=lcm(b,d),Nn=M*Math.ceil(R(120,360)/M),d1=Nn/b*a,d2=Nn/d*c,rest=Nn-d1-d2;const t2=Math.random()<.5,x=t2?rest:rest+P([10,-10,20]);
 return{q:`Książka ma ${Nn} stron. ${n} czyta ją przez dwa dni: w poniedziałek ${F(a,b)} książki, a we wtorek ${F(c,d)} książki.`,
 s:[[`We wtorek ${n} czyta więcej stron niż w poniedziałek.`,d2>d1],[`Po tych dwóch dniach do końca książki zostaje ${x} stron.`,t2]],
 e:`Poniedziałek: ${Nn} : ${b} · ${a} = ${d1} stron. Wtorek: ${Nn} : ${d} · ${c} = ${d2} stron. Zostaje ${Nn} − ${d1} − ${d2} = ${rest} stron.`,
 h:[`Ułamek z liczby liczymy w dwóch ruchach: dzielimy przez mianownik (to jedna „część”), a potem mnożymy przez licznik (bierzemy tyle części). Na przykład ${F(2,5)} z 300: 300 : 5 = 60 to jedna piąta, a dwie piąte to 2 · 60 = 120.`,'Nie oceniaj zdań „na oko” po wielkości ułamków. Najpierw policz liczbę stron z poniedziałku i z wtorku, potem to, co zostało (wszystkie strony − przeczytane). Dopiero na tych liczbach sprawdź oba zdania.',`Poniedziałek: ${Nn} : ${b} = ${Nn/b}, a ${Nn/b} · ${a} = ${d1} stron. Zrób to samo dla wtorku.`]}});

X('l-temp','liczby','dob',0,()=>{const t0=-R(3,12),up=R(-t0+2,-t0+12),noon=t0+up;let dn=R(4,15);while(noon-dn===0)dn=R(4,15);const night=noon-dn;
 return{q:`O 6:00 termometr pokazuje ${tC(t0)}. Do południa temperatura rośnie o ${up} stopni, a od południa do 22:00 spada o ${dn} stopni.`,p:['W południe temperatura wynosi','O 22:00 temperatura wynosi'],
 g:[[tC(noon),tC(-t0+up)],[tC(night),tC(-night)]],
 e:`${tC(t0)} + ${up}° = ${tC(noon)}, a potem ${tC(noon)} − ${dn}° = ${tC(night)}.`,
 h:['Liczby ujemne najłatwiej zrozumieć na termometrze. Wzrost temperatury to ruch w górę skali, spadek – w dół. Gdy idziesz w górę od liczby ujemnej, najpierw dochodzisz do zera, a dopiero potem jesteś „na plusie”.','Licz po kolei: najpierw temperatura w południe (start + wzrost), a dopiero od niej odejmij spadek do 22:00. Nie dodawaj od razu wszystkiego naraz.',`Od ${tC(t0)} do 0°C jest ${-t0} stopni. Wzrost wynosi ${up}, więc ponad zerem zostaje jeszcze ${up+t0} stopni.`]}});

X('l-budzet','liczby','tn',0,()=>{const [A,B]=P([['zeszyty','długopisy'],['batony','soki'],['bilety ulgowe','bilety normalne'],['bułki','jogurty']]);const n=P(N),pa=R(3,9)+P([0,.5]),pb=R(2,8)+P([0,.5]),na=R(2,4),nb=R(2,4),t=na*pa+nb*pb,K=Math.round(t)+P([-3,-2,2,3,4]);const ok=K>=t;
 return{q:`${n} ma ${K} zł. Czy to wystarczy na ${na} ${A} po ${zl(pa)} i ${nb} ${B} po ${zl(pb)}?`,a:ok?'T':'N',
 u:[`${na} · ${f(pa)} + ${nb} · ${f(pb)} = ${f(t)} zł, a to ${ok?'nie więcej':'więcej'} niż ${K} zł.`,`${f(pa)} + ${f(pb)} = ${f(pa+pb)} zł, a to ${pa+pb<=K?'mniej':'więcej'} niż ${K} zł.`,`${na} + ${nb} = ${na+nb}, a ${na+nb} < ${K}.`],
 e:`Zakupy kosztują ${zl(t)}, więc ${ok?'pieniędzy wystarczy':'pieniędzy nie wystarczy'}. Dodanie samych cen pomija liczbę sztuk, a porównywanie liczby sztuk ze złotówkami nie ma sensu.`,
 h:['W zadaniach „T/N z uzasadnieniem” punkt dostajesz tylko wtedy, gdy wybierzesz dobrą odpowiedź I dobre uzasadnienie. Uzasadnienie musi pokazywać właściwy powód, a nie tylko coś, co brzmi mądrze.','Policz dokładny koszt zakupów: liczba sztuk · cena jednej sztuki, osobno dla każdego rodzaju, potem dodaj. Porównaj wynik z kwotą, którą masz.',`${na} · ${zl(pa)} = ${zl(na*pa)}. Dolicz drugi rodzaj i porównaj z ${K} zł.`]}});

X('l-opak','liczby','open',2,()=>{const [it,sm,bg,k]=P([['Kawa','250 g','1 kg',4],['Proszek do prania','1 kg','4 kg',4],['Sok','0,5 l','2 l',4],['Ryż','400 g','2 kg',5],['Płatki owsiane','250 g','500 g',2],['Karma dla kota','100 g','1 kg',10]]);const ps=R(3,19)*100+P([49,90,99]),sv=R(2,9)*100+P([0,50]),pb=k*ps-sv;
 return{q:`${it} kosztuje ${zl(ps/100)} za opakowanie ${sm} albo ${zl(pb/100)} za opakowanie ${bg}. Ile złotych zaoszczędzi osoba, która kupi jedno opakowanie ${bg} zamiast ${k} opakowań ${sm}?`,ans:sv/100,unit:'zł',
 steps:[`${k} opakowań po ${sm} to tyle samo towaru co jedno opakowanie ${bg}.`,`Koszt ${k} małych opakowań: ${k} · ${zl(ps/100)} = ${zl(k*ps/100)}.`,`Oszczędność: ${f(k*ps/100)} − ${f(pb/100)} = ${zl(sv/100)}.`],kr:[`Obliczenie kosztu ${k} małych opakowań (${zl(k*ps/100)}).`],
 h:['Żeby uczciwie porównać dwie oferty, trzeba porównać TĘ SAMĄ ilość towaru. Duże opakowanie zawiera dokładnie tyle, ile kilka małych – więc liczymy, ile kosztowałoby tyle małych opakowań.','Krok 1: koszt małych opakowań = liczba opakowań · cena jednego. Krok 2: oszczędność = koszt małych − cena dużego. Odpowiedź zapisz w złotych.',`${k} · ${zl(ps/100)} = ${zl(k*ps/100)}. Odejmij teraz cenę dużego opakowania.`]}});

X('l-pizza','liczby','abcd',0,()=>{const d=P([8,12]);let x,y;do{x=R(1,d/2);y=R(1,d/2)}while(x+y>=d||x===y||(x+y)%d===0);const [n1,n2]=two(),rem=d-x-y;const g1=gcd(x,d),g2=gcd(y,d),A1=x/g1,B1=d/g1,A2=y/g2,B2=d/g2;
 return{q:`Pizzę pokrojono na ${d} równych kawałków. ${n1} zjada ${fr(x,d)} pizzy, a ${n2} – ${fr(y,d)} pizzy. Jaka część pizzy zostaje?`,
 o:O(fr(rem,d),[fr(B1+B2-A1-A2>0?B1+B2-A1-A2:1,B1+B2),fr(x+y,d),rem>1?fr(rem-1,d):fr(rem+1,d),fr(rem,2*d),fr(rem+2,d)]),
 e:`${fr(x,d)} = ${F(x,d)}, ${fr(y,d)} = ${F(y,d)}. Zjedzono ${F(x+y,d)}, zostaje ${F(d,d)} − ${F(x+y,d)} = ${F(rem,d)}${fr(rem,d)!==F(rem,d)?' = '+fr(rem,d):''}. Ułamków nie dodaje się, dodając liczniki i mianowniki osobno!`,
 h:[`Ułamek opisuje część całości. Całą pizzę zapisujemy jako 1, czyli ${F(d,d)}. Ułamki można dodawać tylko wtedy, gdy opisują kawałki tej samej wielkości – czyli mają ten sam mianownik.`,`Zamień oba ułamki na ${d}-te części (zapytaj: ile to kawałków z ${d}?). Dodaj zjedzone kawałki i odejmij je od wszystkich ${d}.`,`${fr(x,d)} pizzy to ${x} z ${d} kawałków, a ${fr(y,d)} to ${y} z ${d}. Ile kawałków zjedzono razem?`]}});

X('l-model','liczby','abcd',0,()=>{const k=R(3,6),p=R(16,29),c=R(12,24),n=P(N);
 return{q:`${n} kupuje w kinie ${k} biletów po ${p} zł i jeden duży popcorn za ${c} zł. Które wyrażenie pozwala obliczyć, ile zapłaci?`,
 o:[`${k} · ${p} + ${c}`,`${k} · (${p} + ${c})`,`(${k} + ${p}) · ${c}`,`${k} + ${p} · ${c}`],
 e:`Bilety: ${k} · ${p} = ${k*p} zł, popcorn kupujemy raz: + ${c} zł. Razem ${k*p+c} zł. Wyrażenie ${k} · (${p} + ${c}) liczyłoby popcorn dla każdej osoby.`,
 h:['Kolejność działań: najpierw mnożenie, potem dodawanie, a nawias zmienia tę kolejność. Wyrażenie musi mówić dokładnie to samo co treść zadania.','Przetłumacz treść na kawałki: koszt biletów = liczba biletów · cena biletu; koszt popcornu = jego cena; razem = suma. Potem szukaj wyrażenia, które liczy właśnie to.',`Bilety to ${k} · ${p}. Popcorn jest JEDEN, więc jego cenę dodajemy raz – nie mnożymy jej przez ${k}.`]}});

X('l-autobus','liczby','open',3,()=>{const m0=R(0,20),I=P([15,20,25,35,40]),n=P(N);let th,tm,T,w;do{th=R(7,9);tm=R(0,59);T=th*60+tm-(6*60+m0);w=I-T%I}while(T%I===0);const nx=th*60+tm+w,prev=nx-I;
 return{q:`Autobus odjeżdża z przystanku pierwszy raz o ${clk(6,m0)}, a potem co ${I} minut. ${n} przychodzi na przystanek o ${clk(th,tm)}. Ile minut czeka na najbliższy autobus?`,ans:w,unit:'min',
 steps:[`Od ${clk(6,m0)} do ${clk(th,tm)} mija ${T} min.`,`${T} : ${I} = ${Math.floor(T/I)} reszty ${T%I} – czyli ostatni autobus odjechał ${T%I} min przed przyjściem (o ${clk(Math.floor(prev/60),prev%60)}).`,`Następny odjeżdża ${I} min po poprzednim, o ${clk(Math.floor(nx/60),nx%60)}.`,`Czekanie: ${I} − ${T%I} = ${w} min.`],kr:['Wypisanie kolejnych godzin odjazdów albo obliczenie czasu, jaki minął od pierwszego odjazdu.','Znalezienie godziny pierwszego odjazdu po przyjściu na przystanek.'],
 h:['Autobus odjeżdża w równych odstępach, więc kolejne godziny odjazdu powstają przez dodawanie tego samego odstępu. Pamiętaj, że po 60 minutach zaczyna się nowa godzina (np. 6:50 + 20 min = 7:10).','Możesz wypisywać kolejne odjazdy, aż przekroczysz godzinę przyjścia. Szybciej: policz, ile minut minęło od pierwszego odjazdu, i sprawdź, ile pełnych odstępów się w tym mieści (dzielenie z resztą).',`Od ${clk(6,m0)} do ${clk(th,tm)} mija ${T} min. ${T} : ${I} = ${Math.floor(T/I)} reszty ${T%I}. Co ta reszta mówi o ostatnim autobusie?`]}});

X('l-pudelka','liczby','abcd',0,()=>{const [g1,g2,b]=P([['jajek','wytłaczanek',10],['jajek','wytłaczanek',6],['kredek','pudełek',12],['zdjęć','stron albumu',6],['butelek','skrzynek',12],['ciastek','tacek',8]]);let Nn;do{Nn=R(40,160)}while(Nn%b===0);const full=Math.floor(Nn/b),r=Nn%b;
 return{q:`Mamy ${Nn} ${g1}. Pakujemy je po ${b} do ${g2}. Ile pełnych ${g2} otrzymamy i ile ${g1} zostanie?`,
 o:O(`${full} pełnych, zostaje ${r}`,[`${full+1} pełnych, zostaje 0`,`${full} pełnych, zostaje ${b-r}`,`${f(r2(Nn/b))} pełnych, zostaje 0`,`${full-1} pełnych, zostaje ${r}`]),
 e:`${b} · ${full} = ${b*full} ≤ ${Nn}, a ${b} · ${full+1} = ${b*(full+1)} > ${Nn}. Zostaje ${Nn} − ${b*full} = ${r}.`,
 h:[`To dzielenie z resztą: sprawdzamy, ile razy liczba ${b} „mieści się” w ${Nn}. Reszta to to, czego zabraknie do kolejnego pełnego opakowania – dlatego zawsze jest mniejsza niż ${b}.`,`Szukaj największej wielokrotności ${b}, która nie przekracza ${Nn}. To liczba pełnych opakowań · ${b}. Różnica z ${Nn} to reszta. Liczba z przecinkiem nie ma tu sensu – nie da się mieć „pół wytłaczanki”.`,`${b} · ${full} = ${b*full}, a ${b} · ${full+1} = ${b*(full+1)} – to już za dużo.`]}});

/* ================= POTĘGI I PIERWIASTKI ================= */
X('p-bakterie','potegi','abcd',0,()=>{const a=R(2,9)*100,n=R(3,6);
 return{q:`Liczba bakterii w hodowli podwaja się co godzinę. O 8:00 było ich ${a}. Ile bakterii będzie o ${8+n}:00?`,o:O(a*2**n,[a*2*n,a*2**(n-1),a*n*n,a*2**(n+1)]),
 e:`Od 8:00 do ${8+n}:00 mija ${n} h, więc liczba podwaja się ${n} razy: ${a} · 2${sup(n)} = ${a} · ${2**n} = ${f(a*2**n)}. Liczba ${a} · 2 · ${n} oznaczałaby dodawanie tej samej liczby co godzinę, a nie podwajanie.`,
 h:['Podwojenie to mnożenie przez 2. Podwojenie co godzinę przez 3 godziny to mnożenie przez 2 · 2 · 2 = 2³. Potęga to skrót: wykładnik mówi, ile razy mnożymy przez tę samą liczbę.','Policz, ile godzin minęło – tyle razy podwajasz. Wynik = liczba początkowa · 2 do potęgi (liczba godzin).',`Minęło ${n} h, więc mnożymy ${a} przez 2${sup(n)} = ${2**n}.`]}});

X('p-notacja','potegi','abcd',0,()=>{let m;do{m=R(12,98)/10}while(Number.isInteger(m));const k=R(4,8),s='0,'+'0'.repeat(k-1)+String(m).replace('.',''),ctx=P(['Średnica pewnego ziarenka pyłku wynosi','Grubość pewnej folii wynosi','Długość pewnej bakterii wynosi','Średnica pewnego włókna wynosi']);
 return{q:`${ctx} ${s} m. Jak zapisać tę długość w notacji wykładniczej?`,o:[`${f(m)} · 10${sup(-k)} m`,`${f(m)} · 10${sup(k)} m`,`${f(m)} · 10${sup(-(k+1))} m`,`${f(m)} · 10${sup(-(k-1))} m`],
 e:`Przecinek przesuwamy o ${k} miejsc w prawo, żeby otrzymać ${f(m)}. Każde przesunięcie w prawo to mnożenie przez 10, więc żeby wartość się nie zmieniła, mnożymy przez 10${sup(-k)}.`,
 h:['Notacja wykładnicza to zapis: liczba od 1 do 10 · potęga dziesiątki. Ujemny wykładnik oznacza bardzo małą liczbę – 10⁻³ to 0,001, czyli dzielenie przez 10 trzy razy.','Przesuwaj przecinek w prawo, aż przed nim zostanie jedna cyfra różna od zera. Policz, o ile miejsc go przesunąłeś – to wykładnik, ze znakiem minus (bo liczba jest mniejsza od 1).',`Z ${s} robimy ${f(m)}. Policz, o ile miejsc przesunąłeś przecinek.`]}});

X('p-ilerazy','potegi','abcd',0,()=>{const b=R(2,4),c=P([2,3,5]),d=R(2,4),n=R(3,8),m=n+d,[g1,g2]=two(),u=P(['punktów','monet','gwiazdek']);
 return{q:`W grze komputerowej ${g1} ma ${b*c} · 10${sup(m)} ${u}, a ${g2} ${b} · 10${sup(n)} ${u}. Ile razy więcej ${u} ma ${g1}?`,o:[`${c} · 10${sup(d)}`,`${c} · 10${sup(d+1)}`,`${c} · 10${sup(d-1)}`,`${c} · 10${sup(m+n)}`],
 e:`(${b*c} · 10${sup(m)}) : (${b} · 10${sup(n)}) = (${b*c} : ${b}) · 10${sup(m+'−'+n)} = ${c} · 10${sup(d)}.`,
 h:['„Ile razy więcej” liczymy dzieleniem: większa liczba : mniejsza. Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładniki – bo wspólne dziesiątki się skracają.','Podziel osobno liczby stojące przed potęgami i osobno potęgi dziesiątki. Wyniki pomnóż.',`${b*c} : ${b} = ${c}, a 10${sup(m)} : 10${sup(n)} = 10${sup(m+'−'+n)}.`]}});

X('p-dzialka','potegi','abcd',0,()=>{const s=P([2,3,5]),k=R(2,7),A=k*k*s;
 return{q:`Działka ma kształt kwadratu o polu ${A} m². Długość boku tej działki jest równa`,o:O(`${k}√${s} m`,[`${f(A/2)} m`,`${k*s} m`,`${s}√${k} m`,`${k*k} m`,`${k+1}√${s} m`,`${k}√${s===2?3:2} m`]),
 e:`Bok = √${A} = √(${k*k} · ${s}) = √${k*k} · √${s} = ${k}√${s} m (około ${f(r2(k*Math.sqrt(s)))} m).`,
 h:['Pole kwadratu to bok · bok. Szukamy więc liczby, która pomnożona przez siebie da pole – to pierwiastek z pola. Gdy pole nie jest kwadratem liczby całkowitej, wynik zostawiamy z pierwiastkiem.','Rozłóż pole na iloczyn, w którym jeden czynnik jest kwadratem liczby (4, 9, 16, 25, 36, 49…). Wtedy √(a · b) = √a · √b i jeden pierwiastek „wychodzi” jako liczba całkowita.',`${A} = ${k*k} · ${s}, a √${k*k} = ${k}.`]}});

X('p-porownaj','potegi','tn',0,()=>{let m,n;do{m=R(3,6);n=R(m+1,10)}while(3*m===2*n);const ok=3*m>2*n;
 return{q:`Czy liczba 8${sup(m)} jest większa od liczby 4${sup(n)}?`,a:ok?'T':'N',u:[`8${sup(m)} = 2${sup(3*m)}, 4${sup(n)} = 2${sup(2*n)}, a ${3*m} ${ok?'>':'<'} ${2*n}.`,'8 jest większe od 4.',`${m} < ${n}.`],
 e:`Sprowadzamy do podstawy 2: 8${sup(m)} = (2³)${sup(m)} = 2${sup(3*m)}, 4${sup(n)} = (2²)${sup(n)} = 2${sup(2*n)}. Większa jest potęga z większym wykładnikiem. Samo porównanie podstaw albo samych wykładników nic nie mówi.`,
 h:['Potęg o różnych podstawach i różnych wykładnikach nie porównasz „na oko”. Trik: zapisz obie liczby jako potęgi tej samej podstawy. 8 = 2³, a 4 = 2² – więc obie są potęgami dwójki.','Użyj wzoru (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>. Gdy podstawy są takie same, większa jest ta potęga, która ma większy wykładnik.',`8${sup(m)} = (2³)${sup(m)} = 2${sup(3*m)}. Zrób to samo z 4${sup(n)}.`]}});

X('p-pf','potegi','pf',0,()=>{const b=P([2,3,5,7]);let m,n;do{m=R(2,6);n=R(2,5)}while(m*n===m+n);const t1=Math.random()<.5,t2=Math.random()<.5;
 return{q:'Oceń prawdziwość zdań o działaniach na potęgach.',s:[[`${b}${sup(m)} · ${b}${sup(n)} = ${b}${sup(t1?m+n:m*n)}`,t1],[`(${b}${sup(m)})${sup(n)} = ${b}${sup(t2?m*n:m+n)}`,t2]],
 e:`Mnożenie potęg: dodajemy wykładniki, ${m} + ${n} = ${m+n}. Potęga potęgi: mnożymy wykładniki, ${m} · ${n} = ${m*n}.`,
 h:[`Potęga to skrót mnożenia: ${b}³ = ${b} · ${b} · ${b}. W ${b}³ · ${b}² masz razem 3 + 2 = 5 czynników ${b} – dlatego wykładniki się dodaje. W (${b}³)² masz 2 grupy po 3 czynniki, czyli 6 – wykładniki się mnoży.`,'Przy każdym zdaniu zdecyduj: to mnożenie potęg (dodaj wykładniki) czy potęga potęgi (pomnóż wykładniki)? Porównaj swój wynik z tym, co napisano.',`W pierwszym zdaniu poprawny wykładnik to ${m+n}, w drugim ${m*n}.`]}});

X('p-szacuj','potegi','abcd',0,()=>{let Nn;do{Nn=R(11,95)}while(Number.isInteger(Math.sqrt(Nn)));const k=Math.floor(Math.sqrt(Nn));
 return{q:`Kwadratowy dywan ma pole ${Nn} dm². Długość boku dywanu jest liczbą`,o:[`większą od ${k} dm i mniejszą od ${k+1} dm`,`większą od ${k-1} dm i mniejszą od ${k} dm`,`większą od ${k+1} dm i mniejszą od ${k+2} dm`,`większą od ${Math.floor(Nn/2)} dm i mniejszą od ${Math.floor(Nn/2)+1} dm`],
 e:`${k}² = ${k*k} < ${Nn} < ${(k+1)**2} = ${k+1}², więc ${k} < √${Nn} < ${k+1}.`,
 h:['Bok kwadratu to pierwiastek z pola. Gdy pole nie jest kwadratem liczby całkowitej, pierwiastek nie jest liczbą całkowitą – ale możemy go „złapać” między dwie sąsiednie liczby całkowite.',`Znajdź kwadrat liczby całkowitej tuż mniejszy od ${Nn} i tuż większy od ${Nn}. Pierwiastek leży między tymi liczbami. Uwaga: pierwiastek to nie połowa liczby!`,`Sprawdź: ${k}² = ${k*k}, a ${k+1}² = ${(k+1)**2}. Gdzie między nimi leży ${Nn}?`]}});

X('p-ogrodzenie','potegi','open',2,()=>{const s=R(7,25),A=s*s;
 return{q:`Kwadratowy ogród ma pole ${A} m². Ile metrów siatki potrzeba, aby ogrodzić cały ogród?`,ans:4*s,unit:'m',steps:[`Bok kwadratu: √${A} = ${s} m, bo ${s} · ${s} = ${A}.`,`Obwód: 4 · ${s} = ${4*s} m.`],kr:[`Obliczenie długości boku ogrodu (${s} m).`],
 h:['Pole i obwód to różne rzeczy: pole mówi, ile miejsca zajmuje ogród (m²), a obwód – jak długa jest jego granica (m). Siatka idzie wzdłuż granicy, więc potrzebny jest obwód.','Najpierw z pola oblicz bok (pierwiastek, bo pole = bok · bok), potem obwód kwadratu = 4 · bok.',`Jaka liczba pomnożona przez siebie daje ${A}? To jest bok.`]}});

X('p-krople','potegi','open',3,()=>{const v=P([.04,.05,.08]),Lt=P([1,2,3,5]),ml=Lt*1000,d=Math.round(ml/v);
 return{q:`Jedna kropla wody ma objętość ${f(v)} ml. Ile kropli mieści się w butelce o pojemności ${Lt} l?`,ans:d,unit:'kropli',steps:[`${Lt} l = ${f(ml)} ml (bo 1 l = 1000 ml).`,`Liczba kropli: ${f(ml)} : ${f(v)} = ${f(d)}.`,`Pomocnie: dzielenie przez ${f(v)} to mnożenie przez ${f(1/v)}.`],kr:['Zamiana litrów na mililitry.','Zapisanie poprawnego dzielenia objętości butelki przez objętość kropli.'],
 h:['Pytanie „ile razy się mieści” rozwiązujemy dzieleniem. Ale obie wielkości muszą być w tych samych jednostkach – nie da się dzielić litrów przez mililitry.','Krok 1: zamień litry na mililitry (1 l = 1000 ml). Krok 2: podziel objętość butelki przez objętość kropli. Dzielenie przez liczbę mniejszą od 1 daje wynik WIĘKSZY od dzielnej – to normalne.',`${Lt} l = ${f(ml)} ml. Teraz ${f(ml)} : ${f(v)} – pomnóż obie liczby przez 100, żeby pozbyć się przecinka.`]}});

X('p-skrzynie','potegi','abcd',0,()=>{const T=R(600,1100),c=[];for(let a=2;a<=10;a++)for(let b=2;b<=10;b++){const v=a**b;if(v>=T*.4&&v<=T&&!c.some(x=>x[2]===v))c.push([a,b,v])}if(c.length<4)return null;const s=[];while(s.length<4&&c.length){s.push(c.splice(R(0,c.length-1),1)[0])}s.sort((x,y)=>y[2]-x[2]);
 return{q:`W grze cztery skrzynie kryją nagrody: ${shufS(s.map(x=>`${x[0]}${sup(x[1])}`)).join(', ')} monet. W której skrzyni jest najwięcej monet?`,o:s.map(x=>`${x[0]}${sup(x[1])}`),
 e:`Obliczamy: ${s.map(x=>`${x[0]}${sup(x[1])} = ${f(x[2])}`).join(', ')}. Największa jest ${s[0][0]}${sup(s[0][1])}.`,
 h:['Ani większa podstawa, ani większy wykładnik same nie przesądzają, która potęga jest większa. Trzeba policzyć wartości (albo sprowadzić do wspólnej podstawy).','Licz krok po kroku, mnożąc przez podstawę kolejne razy: 3² = 9, 3³ = 27, 3⁴ = 81 itd. Zapisuj wyniki pośrednie.',`Na start: ${s[0][0]}${sup(s[0][1])} = ${f(s[0][2])}. Policz pozostałe i porównaj.`]}});
function shufS(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}

X('p-ziemia','potegi','abcd',0,()=>({q:'Masa Ziemi wynosi około 6 · 10<sup>24</sup> kg, a masa Księżyca około 7,35 · 10<sup>22</sup> kg. Ile razy, w przybliżeniu, masa Ziemi jest większa od masy Księżyca?',o:['około 80 razy','około 8 razy','około 800 razy','około 8000 razy'],
 e:'(6 : 7,35) · 10<sup>24−22</sup> ≈ 0,82 · 100 ≈ 82, czyli około 80 razy.',
 h:['„Ile razy większa” to dzielenie. Przy liczbach w notacji wykładniczej dzielimy osobno liczby przed potęgami i osobno potęgi 10 (odejmując wykładniki).','Oblicz 10<sup>24</sup> : 10<sup>22</sup>, a potem oszacuj 6 : 7,35 – to trochę mniej niż 1.','10<sup>24</sup> : 10<sup>22</sup> = 10<sup>2</sup> = 100. A 6 : 7,35 ≈ 0,8. Pomnóż.']}));

X('p-2do20','potegi','tn',0,()=>({q:'Czy liczba 2<sup>20</sup> jest większa od liczby 10<sup>6</sup>?',a:'T',u:['2<sup>20</sup> = (2<sup>10</sup>)<sup>2</sup> = 1024<sup>2</sup>, a 1024 > 1000, więc 1024<sup>2</sup> > 1000<sup>2</sup> = 10<sup>6</sup>.','wykładnik 20 jest większy od wykładnika 6.','2<sup>20</sup> = 2 · 20 = 40.'],
 e:'Podstawy są różne, więc nie porównujemy wykładników. 2<sup>10</sup> = 1024 > 10<sup>3</sup>, więc 2<sup>20</sup> > 10<sup>6</sup>.',
 h:['Potęga to wielokrotne mnożenie, a nie mnożenie podstawy przez wykładnik: 2<sup>20</sup> to 20 dwójek pomnożonych przez siebie.','Przydatny fakt: 2<sup>10</sup> = 1024, czyli trochę więcej niż 1000 = 10<sup>3</sup>. Zapisz 2<sup>20</sup> jako (2<sup>10</sup>)<sup>2</sup>.','2<sup>20</sup> = (2<sup>10</sup>)<sup>2</sup> = 1024<sup>2</sup>, a 10<sup>6</sup> = 1000<sup>2</sup>. Która podstawa jest większa?']}));

/* ================= PROCENTY ================= */
X('pr-2obn','procenty','abcd',0,()=>{const Xp=R(8,40)*20,p1=P([10,20,25,50]),p2=P([10,20,25]),a=r2(Xp*(1-p1/100)),v=r2(a*(1-p2/100)),it=P(['Buty','Kurtka','Plecak','Hulajnoga']);
 return{q:`${it} kosztował(a) ${Xp} zł. W styczniu cenę obniżono o ${p1}%, a w lutym nową cenę obniżono jeszcze o ${p2}%. Ile wynosi cena po drugiej obniżce?`.replace('kosztował(a)',it==='Kurtka'||it==='Hulajnoga'?'kosztowała':it==='Buty'?'kosztowały':'kosztował'),
 o:O(v,[r2(Xp*(1-(p1+p2)/100)),a,r2(Xp-p1-p2)],zl),
 e:`Po pierwszej obniżce: ${Xp} · ${f(1-p1/100)} = ${zl(a)}. Po drugiej: ${f(a)} · ${f(1-p2/100)} = ${zl(v)}. Obniżka o ${p1+p2}% dałaby ${zl(Xp*(1-(p1+p2)/100))} – to błąd, bo druga obniżka liczy się od niższej ceny.`,
 h:['Obniżka o p% oznacza, że płacimy (100 − p)% ceny. Najważniejsze: druga obniżka liczy się od NOWEJ, już niższej ceny – a nie od ceny początkowej. Dlatego dwóch obniżek nie wolno po prostu dodać.',`Krok 1: cena po pierwszej obniżce = ${Xp} · (1 − ${p1}/100). Krok 2: tę nową cenę pomnóż przez (1 − ${p2}/100).`,`${Xp} · ${f(1-p1/100)} = ${f(a)} zł. Teraz obniż tę kwotę o ${p2}%.`]}});

X('pr-goradol','procenty','abcd',0,()=>{const Xp=R(3,12)*100,p=P([10,20,25]),up=r2(Xp*(1+p/100)),v=r2(up*(1-p/100));
 return{q:`Rower kosztował ${Xp} zł. Jego cenę podniesiono o ${p}%, a po miesiącu nową cenę obniżono o ${p}%. Ile kosztuje teraz rower?`,o:O(v,[Xp,up,r2(Xp*(1-p/100))],zl),
 e:`Po podwyżce: ${Xp} · ${f(1+p/100)} = ${zl(up)}. Po obniżce: ${f(up)} · ${f(1-p/100)} = ${zl(v)}. Obniżka liczy się od wyższej ceny, więc odejmujemy więcej, niż dodaliśmy – rower jest tańszy niż na początku.`,
 h:['Procent zawsze liczy się „od czegoś”. Podwyżka liczy się od ceny starej, a obniżka – od ceny już podwyższonej. Te same p% z większej liczby to więcej złotych.','Krok 1: cena po podwyżce = cena · (1 + p/100). Krok 2: cena po obniżce = cena po podwyżce · (1 − p/100). Nie zakładaj, że wrócisz do ceny początkowej – policz.',`${Xp} · ${f(1+p/100)} = ${f(up)} zł. Teraz obniż tę kwotę o ${p}%.`]}});

X('pr-wycieczka','procenty','pf',0,()=>{let g,b;do{g=P([10,12,15,16,18,20]);b=P([10,12,14,15,16,20])}while(g===b||g+b>32);const pg=P([50,75,80,60]),pb=P([25,40,50,60,70]);if(pg===pb)return null;if(g*pg%100||b*pb%100)return null;const wg=g*pg/100,wb=b*pb/100,w=wg+wb,T=g+b;const t1=Math.random()<.5,x=t1?w:w+P([1,-1,2]);
 const f2=Math.random()<.5;const s2=f2?[`Na wycieczkę jedzie ${(pg+pb)/2}% uczniów klasy.`,Math.abs(w/T*100-(pg+pb)/2)<1e-9]:[`Na wycieczkę jedzie więcej niż połowa uczniów klasy.`,w>T/2];
 return{q:`W klasie jest ${T} uczniów, w tym ${g} dziewcząt. Na wycieczkę jedzie ${pg}% dziewcząt i ${pb}% chłopców.`,s:[[`Na wycieczkę jedzie ${x} uczniów.`,t1],s2],
 e:`Dziewczęta: ${f(pg/100)} · ${g} = ${wg}. Chłopcy (${b}): ${f(pb/100)} · ${b} = ${wb}. Razem ${w} z ${T}, czyli ${f(r2(w/T*100))}%. Średnia z ${pg}% i ${pb}% pasowałaby tylko przy równej liczbie dziewcząt i chłopców.`,
 h:['Procent z liczby: p% z a = (p/100) · a. Ważne: procenty dla różnych grup liczymy od różnych liczb (dziewcząt jest inna liczba niż chłopców), więc nie wolno ich po prostu uśredniać.',`Krok 1: oblicz liczbę chłopców (${T} − ${g}). Krok 2: ile dziewcząt jedzie, ile chłopców. Krok 3: dodaj i porównaj z całą klasą.`,`Chłopców jest ${b}. Dziewcząt jedzie ${f(pg/100)} · ${g} = ${wg}.`]}});

X('pr-sklepy','procenty','dob',0,()=>{let Pa,a,Pb,b,va,vb;do{Pa=R(10,30)*20;a=P([10,15,20,25,30]);Pb=Pa-R(1,5)*10;b=P([5,10,15,20]);va=r2(Pa*(1-a/100));vb=r2(Pb*(1-b/100))}while(va===vb||a===b);const [s1,s2]=P([['Moda','Styl'],['Trend','Look'],['Sportex','Biegacz']]),it=P(['kurtka','bluza','para butów']),d=r2(Math.abs(va-vb));
 return{q:`W sklepie ${s1} ${it} kosztuje ${Pa} zł i jest przeceniona o ${a}%. W sklepie ${s2} ta sama ${it} kosztuje ${Pb} zł i jest przeceniona o ${b}%.`.replace(/przeceniona/g,it==='para butów'?'przeceniona':'przeceniona'),p:['Po przecenie taniej jest w sklepie','Różnica cen po przecenach wynosi'],
 g:[[va<vb?s1:s2,va<vb?s2:s1],[zl(d),zl(d===Math.abs(Pa-Pb)?d+5:Math.abs(Pa-Pb))]],
 e:`${s1}: ${Pa} · ${f(1-a/100)} = ${zl(va)}. ${s2}: ${Pb} · ${f(1-b/100)} = ${zl(vb)}. Taniej w sklepie ${va<vb?s1:s2}, różnica ${zl(d)}. Większa przecena nie zawsze oznacza niższą cenę!`,
 h:['Przecena o p% oznacza, że płacisz (100 − p)% ceny. Większy procent przeceny nie musi dawać niższej ceny, bo liczy się od innej kwoty. Trzeba policzyć obie ceny końcowe.','Policz cenę po przecenie w każdym sklepie: cena · (1 − p/100). Porównaj wyniki i odejmij mniejszą od większej.',`${s1}: ${Pa} · ${f(1-a/100)} = ${zl(va)}. Policz cenę w sklepie ${s2}.`]}});

X('pr-test','procenty','abcd',0,()=>{const n=P([20,25,40,50]),pp=P([60,64,70,72,76,80,84,88,90,92,96]);if(n*pp%100)return null;const k=n*pp/100,nm=P(N);
 return{q:`Na sprawdzianie można zdobyć ${n} punktów. ${nm} zdobywa ${k} ${pl(k,'punkt','punkty','punktów')}. Jaki procent wszystkich punktów to stanowi?`,o:O(pp,[k,n-k,Math.round(k/n*10)],v=>f(v)+'%'),
 e:`${k} : ${n} = ${f(k/n)} = ${pp}%.`,
 h:['„Jaki procent liczby a stanowi b” liczymy tak: b : a, a wynik zamieniamy na procenty (mnożymy przez 100%). Procent to „ile na sto” – zamieniamy więc ułamek tak, jakby wszystkich punktów było 100.',`Zapisz ułamek ${F(k,n)}. Możesz rozszerzyć go do mianownika 100 albo podzielić licznik przez mianownik.`,`${F(k,n)} – pomnóż licznik i mianownik przez ${100/n}, żeby w mianowniku było 100.`]}});

X('pr-przed','procenty','abcd',0,()=>{const p=P([10,20,25,30,40]),Xp=R(4,30)*20,Y=r2(Xp*(1-p/100)),it=P(['gra planszowa','słuchawki','książka','zegarek']);
 return{q:`Po obniżce o ${p}% ${it} ${it==='słuchawki'?'kosztują':'kosztuje'} ${zl(Y)}. Ile ${it==='słuchawki'?'kosztowały':it==='zegarek'?'kosztował':'kosztowała'} przed obniżką?`,o:O(Xp,[r2(Y*(1+p/100)),Y+p,r2(Y/(p/100))],zl),
 e:`Cena po obniżce to ${100-p}% ceny wyjściowej: ${f(Y)} : ${f(1-p/100)} = ${zl(Xp)}. Dodanie ${p}% do nowej ceny (${zl(Y*(1+p/100))}) to błąd – ${p}% nowej ceny to mniej niż ${p}% starej.`,
 h:[`Gdy cena spadła o ${p}%, nowa cena stanowi ${100-p}% starej. Znamy więc część (${100-p}%), a szukamy całości (100%) – do tego służy dzielenie, a nie dodawanie procentów.`,`Ułóż równanie: ${f(1-p/100)} · x = ${f(Y)}. Podziel obie strony przez ${f(1-p/100)}. Sprawdź wynik: obniż go o ${p}% – musi wyjść ${f(Y)}.`,`x = ${f(Y)} : ${f(1-p/100)}. Pomnóż obie liczby przez 100, żeby pozbyć się przecinków.`]}});

X('pr-pp','procenty','tn',0,()=>{const [a,b]=P([[4,5],[2,3],[5,6],[4,6],[2,4],[5,7]]),d=b-a,rel=Math.round(d/a*100);const pp=d===1?'1 punkt procentowy':`${d} punkty procentowe`;
 return{q:`Oprocentowanie lokaty wzrosło z ${a}% do ${b}%. Czy oznacza to, że oprocentowanie wzrosło o ${d}%?`,a:'N',u:[`wzrosło o ${pp}, a to ${rel}% dotychczasowej wartości.`,`${b} − ${a} = ${d}.`,'procenty zawsze można odejmować jak zwykłe liczby.'],
 e:`Różnica dwóch wartości procentowych to punkty procentowe: ${b} − ${a} = ${d} p.p. Wzrost „o ile procent” liczymy względem starej wartości: ${d} : ${a} = ${f(d/a)} = ${rel}%.`,
 h:['Punkty procentowe to zwykła różnica dwóch wartości podanych w procentach (np. z 4% na 5% to +1 punkt procentowy). „Wzrost o p%” mówi natomiast, o jaką część STAREJ wartości coś urosło.',`Policz różnicę ${b} − ${a} (to punkty procentowe), a potem sprawdź, jaką częścią starej wartości ${a}% jest ta różnica.`,`Różnica to ${d} p.p. A ${d} z ${a} to ${F(d,a)} – ile to procent?`]}});

X('pr-vat','procenty','abcd',0,()=>{const Xp=R(1,20)*100,v=r2(Xp*1.23),it=P(['Rower','Laptop','Telewizor','Fotel']);
 return{q:`Cena netto, czyli bez podatku VAT, ${it.toLowerCase()==='fotel'?'fotela':it==='Rower'?'roweru':it==='Laptop'?'laptopa':'telewizora'} wynosi ${Xp} zł. Do ceny dolicza się podatek VAT 23%. Ile wynosi cena brutto (z podatkiem)?`,o:O(v,[Xp+23,r2(Xp*.77),r2(Xp*1.023)],zl),
 e:`Cena brutto = netto + 23% netto = ${Xp} · 1,23 = ${zl(v)}.`,
 h:['Cena brutto to cena netto powiększona o podatek. 23% liczymy od ceny netto, więc cena brutto stanowi 100% + 23% = 123% ceny netto.','Pomnóż cenę netto przez 1,23 albo policz osobno 23% ceny i dodaj do niej.',`23% z ${Xp} to ${f(r2(Xp*.23))} zł. Dodaj do ceny netto.`]}});

X('pr-pensja','procenty','open',2,()=>{const S=R(30,60)*100,p=P([5,10]),a=r2(S*(1+p/100)),b=r2(a*(1+p/100)),n=P(['Pan Marek','Pani Ewa','Pan Tomasz','Pani Anna']);
 return{q:`${n} zarabia${n.startsWith('Pani')?'ła':'ł'} ${S} zł. Dostał${n.startsWith('Pani')?'a':''} podwyżkę o ${p}%, a po roku nowa pensja wzrosła o kolejne ${p}%. Ktoś twierdzi, że pensja wzrosła łącznie o ${2*p}%, czyli do ${S*(1+2*p/100)} zł. Oblicz, ile naprawdę wynosi teraz pensja.`,ans:b,unit:'zł',
 steps:[`Po pierwszej podwyżce: ${S} · ${f(1+p/100)} = ${f(a)} zł.`,`Po drugiej: ${f(a)} · ${f(1+p/100)} = ${f(b)} zł.`,`Druga podwyżka liczy się od wyższej kwoty, więc łączny wzrost to więcej niż ${2*p}%.`],kr:[`Poprawne obliczenie pensji po pierwszej podwyżce (${f(a)} zł).`],
 h:['Każda kolejna podwyżka procentowa liczy się od aktualnej pensji, a nie od pierwszej. Dlatego dwie podwyżki po p% dają razem więcej niż 2p%.',`Krok 1: pensja po pierwszej podwyżce = ${S} · ${f(1+p/100)}. Krok 2: wynik pomnóż jeszcze raz przez ${f(1+p/100)}.`,`${S} · ${f(1+p/100)} = ${f(a)} zł. Teraz podnieś tę kwotę o ${p}%.`]}});

X('pr-ankieta','procenty','open',3,()=>{const T=R(4,15)*20,p=P([30,35,40,45]),[dd,q]=P([[4,'jedna czwarta'],[5,'jedna piąta']]),a=T*p/100,b=T/dd,c=T-a-b;if(c<=0)return null;const [s1,s2,s3]=P([['piłkę nożną','koszykówkę','pływanie'],['siatkówkę','tenis','bieganie'],['taniec','judo','pływanie']]);
 return{q:`W ankiecie wzięło udział ${T} uczniów. ${p}% z nich wybrało ${s1}, ${q} wszystkich uczniów – ${s2}, a pozostali – ${s3}. Ilu uczniów wybrało ${s3}?`,ans:c,unit:'uczniów',
 steps:[`${s1}: ${f(p/100)} · ${T} = ${a}.`,`${s2}: ${T} : ${dd} = ${b}.`,`${s3}: ${T} − ${a} − ${b} = ${c}.`],kr:[`Obliczenie liczby uczniów, którzy wybrali ${s1} (${a}).`,`Obliczenie liczby uczniów, którzy wybrali ${s2} (${b}).`],
 h:['Procent i ułamek to dwa sposoby zapisu części całości: 25% to to samo co ¼. Oba liczymy od tej samej całości – wszystkich ankietowanych.','Policz osobno liczbę uczniów w pierwszej i drugiej grupie, a resztę otrzymasz, odejmując je od wszystkich.',`${p}% z ${T} to ${f(p/100)} · ${T} = ${a}. Teraz ${q} z ${T}.`]}});

X('pr-lokata','procenty','abcd',0,()=>{const K=R(2,20)*1000,p=P([2,3,4,5]),o=K*p/100,net=r2(o*.81);
 return{q:`Na roczną lokatę wpłacono ${f(K)} zł przy oprocentowaniu ${p}% w skali roku. Od odsetek bank pobiera 19% podatku. Ile odsetek zostanie po zapłaceniu podatku?`,o:O(net,[o,r2(o*.19),r2(K*p/100-19)],zl),
 e:`Odsetki: ${f(K)} · ${f(p/100)} = ${zl(o)}. Podatek: 19% odsetek, więc zostaje 81%: ${f(o)} · 0,81 = ${zl(net)}.`,
 h:['Odsetki to „zapłata” banku za przechowanie pieniędzy – liczymy je jako procent wpłaconej kwoty. Podatek liczy się od odsetek, a nie od całej wpłaty.',`Krok 1: odsetki = ${p}% z ${f(K)} zł. Krok 2: po podatku zostaje 100% − 19% = 81% odsetek.`,`Odsetki: ${f(K)} · ${f(p/100)} = ${f(o)} zł. Ile to 81% tej kwoty?`]}});

/* ================= WYRAŻENIA ALGEBRAICZNE ================= */
X('w-naklejki','wyrazenia','abcd',0,()=>{const k=R(2,4),m=R(2,6),[a,b,c]=[P(N),P(N),P(N)],A=`${2*k+1}x − ${m}`;
 return{q:`${a} ma x naklejek. ${b===a?'Kuba':b} ma ${k} razy więcej naklejek niż ${a}, a ${c===a||c===b?'Ela':c} ma o ${m} mniej niż ${b===a?'Kuba':b}. Które wyrażenie opisuje, ile naklejek mają razem?`,o:[A,`${2*k+1}x + ${m}`,`${k+1}x − ${m}`,`${2*k}x − ${m}`],
 e:`Pierwsza osoba: x, druga: ${k}x, trzecia: ${k}x − ${m}. Razem: x + ${k}x + ${k}x − ${m} = ${A}.`,
 h:['Wyrażenie algebraiczne to „przepis” na liczbę, w którym zamiast nieznanej liczby piszemy literę. „k razy więcej” tłumaczymy na mnożenie, a „o m mniej” na odejmowanie.','Opisz każdą osobę za pomocą x, po kolei. Potem dodaj trzy wyrażenia i zredukuj wyrazy podobne (dodaj liczby stojące przy x).',`Druga osoba ma ${k}x naklejek. Trzecia ma o ${m} mniej niż druga, czyli ${k}x − ${m}.`]}});

X('w-prostokat','wyrazenia','pf',0,()=>{const k=R(2,7),t1=Math.random()<.5,t2=Math.random()<.5;
 return{q:`Prostokątna grządka ma boki długości a oraz a + ${k}.`,s:[[`Obwód grządki jest równy 4a + ${t1?2*k:k}.`,t1],[`Pole grządki jest równe a<sup>2</sup> + ${t2?k+'a':k}.`,t2]],
 e:`Obwód: 2 · (a + a + ${k}) = 4a + ${2*k}. Pole: a · (a + ${k}) = a<sup>2</sup> + ${k}a – a trzeba pomnożyć przez każdy wyraz w nawiasie.`,
 h:['Wzory zostają te same, nawet gdy boki są wyrażeniami: obwód = suma wszystkich boków (2 · (a + b)), pole = a · b. Przy mnożeniu przez nawias mnożymy przez KAŻDY wyraz w nawiasie.',`Podstaw boki do wzorów: obwód = 2 · (a + a + ${k}), pole = a · (a + ${k}). Uprość i porównaj ze zdaniami.`,`2 · (2a + ${k}) = 4a + ${2*k}. Teraz rozwiń a · (a + ${k}).`]}});

X('w-taxi','wyrazenia','abcd',0,()=>{const s=R(6,10),c=P([2.5,3,3.5,4]),d=R(4,15),v=r2(s+c*d);
 return{q:`Taksówka pobiera ${s} zł opłaty początkowej i ${zl(c)} za każdy przejechany kilometr. Ile zapłacimy za kurs długości ${d} km?`,o:O(v,[r2((s+c)*d),r2(s*d+c),r2(s+c+d)],zl),
 e:`Koszt = ${s} + ${f(c)} · ${d} = ${s} + ${f(c*d)} = ${zl(v)}. Opłatę początkową płacimy raz, a cenę za kilometr – tyle razy, ile kilometrów.`,
 h:['Taki cennik opisuje wyrażenie: koszt = opłata stała + cena za km · liczba km. Część stała nie zależy od długości kursu, a część zmienna rośnie z każdym kilometrem.','Najpierw pomnóż cenę za kilometr przez liczbę kilometrów, potem dodaj opłatę początkową (kolejność działań: mnożenie przed dodawaniem).',`${f(c)} · ${d} = ${f(c*d)} zł. Dodaj ${s} zł opłaty początkowej.`]}});

X('w-rodzina','wyrazenia','abcd',0,()=>{let a,b;do{a=R(1,3);b=R(2,4)}while(a===b);const c=a+b/2;
 return{q:`Bilet do zoo dla dorosłego kosztuje x zł, a dziecko płaci połowę tej ceny. Które wyrażenie opisuje koszt biletów dla ${a===1?'1 dorosłego':a+' dorosłych'} i ${b} dzieci?`,o:O(`${f(c)}x`,[`${a+b}x`,`${a}x + ${b}`,`${f(a/2+b)}x`,`${f(c)} + x`]),
 e:`Dorośli: ${a} · x = ${a}x. Dzieci: ${b} · ${F(1,2)}x = ${f(b/2)}x. Razem ${a}x + ${f(b/2)}x = ${f(c)}x.`,
 h:['Połowa ceny x to ½ · x, czyli 0,5x. Wyrazy podobne (z tą samą literą) dodajemy, dodając liczby, które przy nich stoją – tak jak 2 jabłka + 3 jabłka = 5 jabłek.',`Zapisz koszt biletów dorosłych (liczba · x), potem dzieci (liczba · 0,5x). Dodaj i uprość.`,`Dzieci: ${b} · 0,5x = ${f(b/2)}x. Dodaj do tego koszt dorosłych.`]}});

X('w-obwod','wyrazenia','abcd',0,()=>{const a=R(2,4),c=R(2,5),b=R(2,9);let d=R(1,8);while(d===b)d=R(1,8);const k=a+1+c,m=b-d;
 return{q:`Boki trójkątnej działki mają długości ${a}x, x + ${b} oraz ${c}x − ${d} (w metrach). Które wyrażenie opisuje obwód działki?`,o:O(lin(k,m),[lin(k,b+d),lin(a+c,m),lin(k,-m),lin(a+c+2,m)]),
 e:`${a}x + x + ${b} + ${c}x − ${d} = (${a} + 1 + ${c})x + (${b} − ${d}) = ${lin(k,m)}.`,
 h:['Obwód to suma długości wszystkich boków. Dodając wyrażenia, łączymy osobno wyrazy z x i osobno same liczby – jak liczymy osobno jabłka i gruszki.','Zapisz sumę wszystkich trzech boków. Pamiętaj, że samo „x” to 1x. Uważaj na znak minus przy liczbie w trzecim boku.',`Wyrazy z x: ${a}x + x + ${c}x = ${k}x. Teraz same liczby: ${b} − ${d}.`]}});

X('w-kwsumy','wyrazenia','tn',0,()=>{const a=R(2,9);
 return{q:`Czy dla każdej liczby x prawdziwa jest równość (x + ${a})<sup>2</sup> = x<sup>2</sup> + ${a*a}?`,a:'N',u:[`(x + ${a})<sup>2</sup> = (x + ${a})(x + ${a}) = x<sup>2</sup> + ${2*a}x + ${a*a}, a wyraz ${2*a}x nie jest zerem np. dla x = 1.`,'dla x = 0 obie strony są równe.','kwadrat sumy jest równy sumie kwadratów.'],
 e:`Sprawdźmy x = 1: (1 + ${a})² = ${(1+a)**2}, a 1 + ${a*a} = ${1+a*a}. Równość nie zachodzi dla każdego x. To, że działa dla x = 0, nie wystarcza.`,
 h:['Kwadrat to mnożenie przez siebie: (x + a)² = (x + a) · (x + a). Każdy wyraz z pierwszego nawiasu mnożymy przez każdy z drugiego. „Kwadrat sumy to suma kwadratów” to bardzo częsty błąd.','Wymnóż (x + a)(x + a) i porównaj z prawą stroną. Możesz też sprawdzić równość dla konkretnej liczby, np. x = 1 – jeden kontrprzykład wystarczy, by zdanie „dla każdego x” było fałszywe.',`Dla x = 1: lewa strona (1 + ${a})² = ${(1+a)**2}. Ile wynosi prawa strona?`]}});

X('w-parzyste','wyrazenia','dob',0,()=>{const v=P([
 {p:['Liczba 2n + 1 (n – liczba naturalna) jest zawsze','Suma dwóch kolejnych liczb parzystych 2n oraz 2n + 2 jest zawsze podzielna przez'],g:[['nieparzysta','parzysta'],['2','4']],e:'2n jest parzyste, więc 2n + 1 – nieparzyste. 2n + 2n + 2 = 4n + 2 = 2(2n + 1) – dzieli się przez 2, ale np. 2 + 4 = 6 nie dzieli się przez 4.'},
 {p:['Iloczyn n(n + 1) dwóch kolejnych liczb naturalnych jest zawsze','Liczba 5n + 10 jest zawsze podzielna przez'],g:[['parzysty','nieparzysty'],['5','10']],e:'Z dwóch kolejnych liczb jedna jest parzysta, więc iloczyn jest parzysty. 5n + 10 = 5(n + 2) dzieli się przez 5, ale dla n = 1 daje 15, które nie dzieli się przez 10.'},
 {p:['Suma n + (n + 1) + (n + 2) trzech kolejnych liczb naturalnych jest zawsze podzielna przez','Liczba 4n + 2 jest zawsze'],g:[['3','6'],['parzysta','podzielna przez 4']],e:'n + n + 1 + n + 2 = 3n + 3 = 3(n + 1) – dzieli się przez 3; dla n = 1 suma to 6, ale dla n = 2 – 9, które nie dzieli się przez 6. 4n + 2 = 2(2n + 1) – parzysta, ale reszta z dzielenia przez 4 to 2.'}]);
 return{q:'n oznacza dowolną liczbę naturalną.',p:v.p,g:v.g,e:v.e,
 h:['W algebrze liczbę parzystą zapisujemy jako 2n (bo dzieli się przez 2), a nieparzystą jako 2n + 1. Żeby pokazać, że wyrażenie dzieli się przez k, wyciągamy k przed nawias: np. 3n + 3 = 3(n + 1).','Uprość każde wyrażenie i spróbuj wyciągnąć wspólny czynnik przed nawias. Potem sprawdź dla kilku liczb (n = 1, 2, 3), czy mocniejsza wersja („podzielna przez 4/6/10”) zawsze działa.','Podstaw n = 1 i n = 2 do każdego wyrażenia. Jeśli choć raz zdanie nie działa, to „zawsze” jest fałszywe.']}});

X('w-dowod','wyrazenia','proof',2,()=>{const k=P([3,5]),s=k*(k-1)/2,wy=k===3?'n + (n + 1) + (n + 2)':'n + (n + 1) + (n + 2) + (n + 3) + (n + 4)';
 return{q:`Uzasadnij, że suma ${k===3?'trzech':'pięciu'} kolejnych liczb naturalnych jest zawsze podzielna przez ${k}.`,
 steps:[`Kolejne liczby naturalne zapisujemy jako ${k===3?'n, n + 1, n + 2':'n, n + 1, n + 2, n + 3, n + 4'}.`,`Suma: ${wy} = ${k}n + ${s} = ${k}(n + ${s/k}).`,`Suma jest iloczynem liczby ${k} i liczby naturalnej n + ${s/k}, więc dzieli się przez ${k}.`],kr:['Zapisanie kolejnych liczb za pomocą jednej zmiennej i zapisanie ich sumy.',`Przekształcenie sumy do postaci ${k}(n + ${s/k}) i sformułowanie wniosku.`],
 h:['Uzasadnienie musi działać dla KAŻDEJ liczby, więc nie wystarczy sprawdzić kilku przykładów. Zapisujemy liczby literą: jeśli pierwsza to n, następna jest o 1 większa, czyli n + 1, itd.',`Zapisz wszystkie ${k} liczby za pomocą n, dodaj je i uprość. Na koniec spróbuj wyciągnąć ${k} przed nawias – liczba postaci ${k} · (coś całkowitego) zawsze dzieli się przez ${k}.`,`Suma to ${k}n + ${s}. Czy ${s} dzieli się przez ${k}? Wyciągnij ${k} przed nawias.`]}});

X('w-prost-pole','wyrazenia','open',3,()=>{const x=R(3,12),d=R(2,6),Ob=2*(2*x+d);
 return{q:`Jeden bok prostokątnej działki jest o ${d} m dłuższy od drugiego. Obwód działki wynosi ${Ob} m. Oblicz pole działki.`,ans:x*(x+d),unit:'m²',
 steps:[`Krótszy bok: x, dłuższy: x + ${d}.`,`Obwód: 2(x + x + ${d}) = ${Ob} → 4x + ${2*d} = ${Ob} → 4x = ${Ob-2*d} → x = ${x}.`,`Boki: ${x} m i ${x+d} m. Pole: ${x} · ${x+d} = ${x*(x+d)} m².`],kr:['Ułożenie równania z obwodem, np. 2(x + x + '+d+') = '+Ob+'.','Obliczenie długości boków działki.'],
 h:['Gdy jeden bok zależy od drugiego, oznaczamy krótszy literą x, a dłuższy opisujemy za jej pomocą. Obwód daje nam równanie, z którego wyliczymy x.',`Plan: 1) boki x i x + ${d}, 2) równanie z obwodem, 3) rozwiąż i wylicz oba boki, 4) pole = bok · bok. Uważaj: pytają o pole, nie o x.`,`2(x + x + ${d}) = ${Ob}, czyli 4x + ${2*d} = ${Ob}. Rozwiąż to równanie.`]}});

X('w-ogrod','wyrazenia','abcd',0,()=>{let a,b;do{a=R(1,5);b=R(1,5)}while(a===b);
 return{q:`Kwadratowy trawnik ma bok długości x m. Jeden bok wydłużono o ${a} m, a drugi o ${b} m. Które wyrażenie opisuje pole nowego, prostokątnego trawnika?`,o:[`x<sup>2</sup> + ${a+b}x + ${a*b}`,`x<sup>2</sup> + ${a*b}`,`x<sup>2</sup> + ${a+b}x`,`x<sup>2</sup> + ${a*b}x + ${a+b}`],
 e:`(x + ${a})(x + ${b}) = x · x + ${b}x + ${a}x + ${a*b} = x<sup>2</sup> + ${a+b}x + ${a*b}.`,
 h:['Pole prostokąta = długość · szerokość. Gdy boki są sumami, mnożymy nawias przez nawias: każdy wyraz z pierwszego przez każdy z drugiego – wychodzą cztery iloczyny.',`Zapisz (x + ${a})(x + ${b}) i wymnóż: x·x, x·${b}, ${a}·x, ${a}·${b}. Potem dodaj wyrazy z x.`,`x · x = x², x · ${b} = ${b}x, ${a} · x = ${a}x. Ostatni iloczyn to ${a} · ${b}.`]}});

/* ================= RÓWNANIA I PROPORCJE ================= */
X('r-zeszyty','rownania','abcd',0,()=>{const n=R(3,6),z=R(2,5)+P([0,.5]),d=R(2,6),S=r2(n*z+d);
 return{q:`Za ${n} jednakowych zeszytów i długopis za ${zl(d)} zapłacono ${zl(S)}. Ile kosztuje jeden zeszyt?`,o:O(z,[r2(S/n),r2((S+d)/n),z+.5],zl),
 e:`${n}x + ${f(d)} = ${f(S)} → ${n}x = ${f(r2(S-d))} → x = ${zl(z)}. Dzielenie ${f(S)} : ${n} pomija cenę długopisu.`,
 h:['Równanie to zapis „waga w równowadze”: lewa strona waży tyle, co prawa. Jeśli z obu stron zabierzesz to samo albo obie podzielisz przez tę samą liczbę, równowaga zostaje.',`Oznacz cenę zeszytu przez x. Wtedy ${n} zeszytów kosztuje ${n}x, a razem z długopisem ${n}x + ${f(d)}. To się równa ${f(S)}.`,`${n}x + ${f(d)} = ${f(S)}. Odejmij ${f(d)} od obu stron.`]}});

X('r-zesz-dl','rownania','abcd',0,()=>{const a=R(2,5),b=R(2,4),x=R(2,6)+P([0,.5]),d=R(1,3),S=r2(a*x+b*(x+d));
 return{q:`Za ${a} zeszyty i ${b} długopisy zapłacono ${zl(S)}. Długopis jest o ${d} zł droższy od zeszytu. Ile kosztuje jeden zeszyt?`.replace(/(\d) zeszyty/,(m,k)=>k>4?`${k} zeszytów`:m),o:O(x,[r2(S/(a+b)),x+d,r2(x+.5)],zl),
 e:`Zeszyt: x, długopis: x + ${d}. ${a}x + ${b}(x + ${d}) = ${f(S)} → ${a+b}x + ${b*d} = ${f(S)} → x = ${zl(x)}. Sprawdzenie: ${a} · ${f(x)} + ${b} · ${f(x+d)} = ${f(S)} ✓`,
 h:['Gdy dwie ceny są ze sobą powiązane („o d zł droższy”), oznaczamy jedną literą, a drugą zapisujemy za jej pomocą. Dzięki temu w równaniu jest tylko jedna niewiadoma.',`Zeszyt kosztuje x, długopis x + ${d}. Zapisz koszt wszystkich zeszytów i wszystkich długopisów, dodaj i przyrównaj do ${f(S)}.`,`${a}x + ${b}(x + ${d}) = ${f(S)}. Wymnóż nawias: ${b}x + ${b*d}.`]}});

X('r-przepis','rownania','tn',0,()=>{const [a,b]=P([[2,3],[3,2],[4,3],[2,5],[3,4]]);const c=R(a+1,a+6),need=c*b/a,k=Number.isInteger(need)?(Math.random()<.5?need:need-1):Math.floor(need),ok=need>k,[it,un]=P([['ciasto naleśnikowe','jajek'],['ciasto drożdżowe','jajek'],['lemoniadę','cytryn']]);const su=un==='cytryn'?' wody':' mąki',dsp=[pl(a,'szklankę','szklanki','szklanek')+su,pl(c,'szklankę','szklanki','szklanek')+su];
 return{q:`Według przepisu na ${it} na ${a} ${dsp[0]} potrzeba ${b} ${un}. Czy na ${c} ${dsp[1]}, przy zachowaniu proporcji, potrzeba więcej niż ${k} ${un}?`,a:ok?'T':'N',u:[`${c} · ${b} : ${a} = ${f(need)}, a ${f(need)} ${ok?'>':'='} ${k}.`,`${c} − ${a} = ${c-a}, więc trzeba o ${c-a} ${un} więcej, czyli ${b+c-a}.`,`${c} + ${a} = ${c+a}.`],
 e:`Ilości są wprost proporcjonalne: ${a} : ${b} = ${c} : x, więc x = ${c} · ${b} : ${a} = ${f(need)}. Dodawanie tej samej różnicy do obu ilości nie zachowuje proporcji.`,
 h:['Wielkości wprost proporcjonalne rosną tyle samo RAZY (nie o tyle samo). Jeśli bierzesz 2 razy więcej mąki, potrzebujesz 2 razy więcej jajek. Dodawanie tej samej liczby do obu ilości psuje proporcje.',`Ułóż proporcję: ${a} szkl. → ${b} ${un}, ${c} szkl. → x. Mnożenie „na krzyż”: ${a} · x = ${c} · ${b}.`,`${a}x = ${c*b}, więc x = ${c*b} : ${a}. Porównaj z ${k}.`]}});

X('r-predkosc','rownania','abcd',0,()=>{let v,t,s;do{v=P([40,60,80,90,100,120]);t=P([1.25,1.5,2.5,3.5,2.25,0.75,1.75]);s=v*t}while(!Number.isInteger(s));const m=Math.round(t*60),wrong=`${Math.floor(t)} h ${Math.round((t%1)*100)} min`;
 return{q:`Samochód jedzie ze stałą prędkością ${v} km/h. Ile czasu zajmie mu przejechanie ${s} km?`,o:O(hm(m),[wrong,hm(m+10),hm(m-15),hm(m+30)]),
 e:`t = s : v = ${s} : ${v} = ${f(t)} h. ${f(t%1)} h to ${f(t%1)} · 60 = ${Math.round((t%1)*60)} min, więc ${hm(m)}. Zapis ${wrong} to błąd: część dziesiętna godziny to nie minuty.`,
 h:['Prędkość mówi, ile kilometrów pokonujemy w ciągu godziny. Czas = droga : prędkość (ile razy „godzinna porcja” drogi mieści się w całej drodze).','Podziel drogę przez prędkość. Jeśli wyjdzie ułamek godziny, zamień go na minuty, mnożąc przez 60 – godzina ma 60 minut, a nie 100.',`${s} : ${v} = ${f(t)} h. Ile minut to ${f(t%1)} h?`]}});

X('r-robotnicy','rownania','abcd',0,()=>{const [kto,co]=P([['robotników','wykonuje pewną pracę'],['malarzy','maluje szkolny korytarz'],['ogrodników','sadzi drzewa w parku']]);let w1,d1,w2,d2;do{w1=R(2,6);d1=R(4,24);w2=R(2,9);d2=w1*d1/w2}while(w1===w2||!Number.isInteger(d2));
 return{q:`${w1} ${kto} ${co} w ${d1} dni. W ile dni tę samą pracę wykona ${w2} ${kto}, pracując w tym samym tempie?`,o:O(d2,[r2(d1*w2/w1),d1-(w2-w1),r2(d1/2)],v=>f(v)+' dni'),
 e:`To wielkości odwrotnie proporcjonalne: ${w1} · ${d1} = ${w1*d1} „dniówek” pracy. ${w1*d1} : ${w2} = ${d2} dni.`,
 h:['Im więcej osób pracuje, tym krócej to trwa – to wielkości odwrotnie proporcjonalne. Ich iloczyn jest stały: liczba pracujących · liczba dni = cała praca (liczona w „dniówkach” jednej osoby).',`Oblicz całą pracę: ${w1} · ${d1}. Potem podziel ją przez nową liczbę pracujących.`,`Cała praca to ${w1} · ${d1} = ${w1*d1} dniówek. Podziel przez ${w2}.`]}});

X('r-skala','rownania','abcd',0,()=>{const S=P([25000,50000,100000,200000]),d=R(2,12)+P([0,.5]),km=r2(d*S/100000);
 return{q:`Na mapie w skali 1 : ${f(S)} odległość między dwiema miejscowościami wynosi ${f(d)} cm. Jaka jest rzeczywista odległość?`,o:O(km,[r2(km*10),r2(km/10),r2(d*S/1000)],v=>f(v)+' km'),
 e:`1 cm na mapie to ${f(S)} cm w terenie = ${f(S/100)} m = ${f(S/100000)} km. ${f(d)} · ${f(S/100000)} = ${f(km)} km.`,
 h:[`Skala 1 : ${f(S)} znaczy, że 1 cm na mapie to ${f(S)} cm w rzeczywistości. Trudność to zamiana jednostek: 100 cm = 1 m, 1000 m = 1 km, więc 1 km = 100 000 cm.`,`Najpierw zamień ${f(S)} cm na kilometry (podziel przez 100 000). Potem pomnóż przez liczbę centymetrów na mapie.`,`1 cm na mapie = ${f(S)} cm = ${f(S/100000)} km. Pomnóż przez ${f(d)}.`]}});

X('r-kino','rownania','open',3,()=>{const x=R(12,25),d=R(4,10),a=R(2,3),b=R(2,4),S=a*(x+d)+b*x;
 return{q:`Bilet do kina dla dorosłego jest o ${d} zł droższy niż bilet dla dziecka. Za ${a} bilety dla dorosłych i ${b} bilety dla dzieci zapłacono ${S} zł. Oblicz cenę biletu dla dziecka.`,ans:x,unit:'zł',
 steps:[`Bilet dziecięcy: x, bilet dla dorosłego: x + ${d}.`,`${a}(x + ${d}) + ${b}x = ${S}`,`${a+b}x + ${a*d} = ${S} → ${a+b}x = ${S-a*d} → x = ${x}`,`Sprawdzenie: ${a} · ${x+d} + ${b} · ${x} = ${S} ✓. Odpowiedź: ${x} zł.`],kr:[`Opisanie cen jedną niewiadomą (x oraz x + ${d}).`,`Ułożenie poprawnego równania, np. ${a}(x + ${d}) + ${b}x = ${S}.`],
 h:['W zadaniach tekstowych najważniejszy jest dobry wybór niewiadomej. Jeśli jedna cena zależy od drugiej („o d zł droższy”), oznacz tańszą przez x – wtedy droższa to x + d.','Plan: 1) oznacz ceny, 2) zapisz koszt biletów dorosłych i dziecięcych, 3) przyrównaj sumę do kwoty, 4) rozwiąż, 5) sprawdź w treści.',`${a}(x + ${d}) + ${b}x = ${S}. Wymnóż nawias: ${a}x + ${a*d}.`]}});

X('r-pieniadze','rownania','open',2,()=>{let k,g,x;do{k=P([2,3,5]);g=R(2,9)*5;x=2*g/(k-1)}while(!Number.isInteger(x));const [A,B]=two();
 return{q:`${A} ma ${k} razy więcej pieniędzy niż ${B}. Jeśli ${A} przekaże ${g} zł drugiej osobie, oboje będą mieli tyle samo. Ile pieniędzy ma teraz ${B}?`,ans:x,unit:'zł',
 steps:[`${B}: x, ${A}: ${k}x.`,`Po przekazaniu: ${k}x − ${g} = x + ${g}.`,`${k-1}x = ${2*g} → x = ${x}.`,`Sprawdzenie: ${A} ${k*x} − ${g} = ${k*x-g}, ${B} ${x} + ${g} = ${x+g} ✓.`],kr:[`Ułożenie poprawnego równania, np. ${k}x − ${g} = x + ${g}.`],
 h:['Przekazanie pieniędzy zmienia kwoty u OBU osób: jednej ubywa, drugiej przybywa tyle samo. Równanie zapisuje sytuację PO przekazaniu.',`Oznacz kwotę mniejszą przez x, większą przez ${k}x. Po przekazaniu: ${A} ma ${k}x − ${g}, a ${B} x + ${g}. Te kwoty są równe.`,`${k}x − ${g} = x + ${g}. Przenieś x na lewą stronę, a liczby na prawą.`]}});

X('r-wiek','rownania','open',3,()=>{let k,a,x;do{k=P([3,4,5]);a=R(2,10);x=(k-2)*a}while(k*x<24||k*x>55||x<3);const ch=P([['córki','córka'],['syna','syn']]);
 return{q:`Mama jest ${k} razy starsza od ${ch[0]}. Za ${a} lat będzie od ${ch[0]} ${k-1} razy starsza. Ile lat ma teraz ${ch[1]}?`,ans:x,unit:'lat',
 steps:[`Teraz: ${ch[1]} x lat, mama ${k}x lat.`,`Za ${a} lat: ${ch[1]} x + ${a}, mama ${k}x + ${a}.`,`${k}x + ${a} = ${k-1}(x + ${a}) → ${k}x + ${a} = ${k-1}x + ${(k-1)*a} → x = ${x}.`,`Sprawdzenie: teraz ${x} i ${k*x}; za ${a} lat ${x+a} i ${k*x+a} = ${k-1} · ${x+a} ✓.`],kr:['Opisanie wieku obu osób teraz i za '+a+' lat za pomocą jednej niewiadomej.','Ułożenie poprawnego równania.'],
 h:['W zadaniach o wieku kluczowe jest to, że za kilka lat KAŻDY jest starszy o tyle samo lat. Najlepiej zrobić tabelkę: „teraz” i „za a lat”.',`Teraz: dziecko x, mama ${k}x. Za ${a} lat dodaj ${a} do obu. Potem zapisz zdanie „mama będzie ${k-1} razy starsza” jako równanie.`,`Za ${a} lat: mama ${k}x + ${a}, dziecko x + ${a}. Równanie: ${k}x + ${a} = ${k-1}(x + ${a}).`]}});

X('r-liczba','rownania','pf',0,()=>{const a=R(2,7),r=R(2,12),b=R(3,15),c=a*r+b,t1=Math.random()<.5,g=t1?r:r+P([1,-1,2]),t=R(2,14);
 return{q:`Pomyślano pewną liczbę. Pomnożono ją przez ${a}, a do wyniku dodano ${b}. Otrzymano ${c}.`,s:[[`Pomyślana liczba to ${g}.`,t1],[`Pomyślana liczba jest większa od ${t}.`,r>t]],
 e:`${a}x + ${b} = ${c} → ${a}x = ${c-b} → x = ${r}.`,
 h:['„Pomyślana liczba” to niewiadoma x. Każde zdanie z treści zamieniamy na działanie na x – i powstaje równanie.',`Zapisz: x · ${a} + ${b} = ${c}. Rozwiązuj od końca: najpierw cofnij dodawanie (odejmij ${b}), potem mnożenie (podziel przez ${a}).`,`Odejmij ${b} od obu stron: ${a}x = ${c} − ${b} = ${c-b}. Teraz podziel przez ${a}.`]}});

X('r-prop','rownania','dob',0,()=>{const L=[['Liczba kupionych jednakowych bułek i ich łączna cena to wielkości',0],['Prędkość jazdy i czas przejazdu tej samej trasy to wielkości',1],['Liczba malarzy i czas malowania tej samej ściany to wielkości',1],['Ilość zużytego paliwa i przejechana droga (przy stałym spalaniu) to wielkości',0],['Długość boku kwadratu i jego obwód to wielkości',0],['Liczba osób dzielących pizzę i wielkość kawałka dla każdej to wielkości',1],['Liczba godzin pracy (przy stałej stawce) i zarobek to wielkości',0],['Liczba pomp i czas opróżniania basenu to wielkości',1]];const a=shufS(L).slice(0,2);const o=['wprost proporcjonalne','odwrotnie proporcjonalne'];
 return{q:'Uzupełnij zdania tak, aby były prawdziwe.',p:a.map(x=>x[0]),g:a.map(x=>[o[x[1]],o[1-x[1]]]),
 e:'Wprost proporcjonalne: gdy jedna rośnie 2 razy, druga też rośnie 2 razy (stały iloraz). Odwrotnie proporcjonalne: gdy jedna rośnie 2 razy, druga maleje 2 razy (stały iloczyn).',
 h:['Wprost proporcjonalne: „więcej jednego = więcej drugiego, tyle samo razy” (2 razy więcej bułek = 2 razy wyższa cena). Odwrotnie proporcjonalne: „więcej jednego = mniej drugiego” (2 razy szybciej = 2 razy krócej).','Przy każdym zdaniu zrób test: wyobraź sobie, że pierwsza wielkość rośnie 2 razy. Co dzieje się z drugą – rośnie 2 razy czy maleje 2 razy?','Przykład testu: 2 razy więcej malarzy → ściana gotowa w połowę czasu. Czas zmalał, więc to odwrotna proporcjonalność.']}});

/* ================= FIGURY PŁASKIE ================= */
X('f-dach','figury','abcd',0,()=>{const b=R(25,42);
 return{fig:figDach(b),q:`Przekrój dachu ma kształt trójkąta równoramiennego (rysunek). Każda połać dachu jest nachylona do poziomu pod kątem ${b}°. Jaką miarę ma kąt przy szczycie dachu?`,o:O(180-2*b,[180-b,2*b,90-b],v=>v+'°'),
 e:`W trójkącie równoramiennym kąty przy podstawie są równe: ${b}° i ${b}°. Kąt przy szczycie: 180° − 2 · ${b}° = ${180-2*b}°.`,
 h:['Suma kątów w każdym trójkącie to 180°. W trójkącie równoramiennym kąty przy podstawie (przy „poziomie”) są równe – to wynika z symetrii.',`Zapisz oba kąty przy podstawie (${b}° i ${b}°), dodaj je i odejmij od 180°.`,`${b}° + ${b}° = ${2*b}°. Ile brakuje do 180°?`]}});

X('f-ogrod','figury','pf',0,()=>{const [a,b,c]=P([[12,5,13],[8,6,10],[15,8,17],[24,7,25],[12,9,15]]),t1=Math.random()<.5,X1=t1?c:c+P([1,2,-1]),per=2*(a+b),lim=per+P([1,-1]);
 return{fig:figRect(a,b),q:`Ogród ma kształt prostokąta o wymiarach ${a} m × ${b} m. Wzdłuż jego przekątnej wytyczono prostą ścieżkę.`,s:[[`Ścieżka ma długość ${X1} m.`,t1],[`Obwód ogrodu jest większy niż ${lim} m.`,per>lim]],
 e:`Przekątna dzieli prostokąt na dwa trójkąty prostokątne: ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}, √${c*c} = ${c} m. Obwód: 2 · (${a} + ${b}) = ${per} m.`,
 h:['Przekątna prostokąta tworzy z dwoma bokami trójkąt prostokątny – przekątna jest w nim najdłuższym bokiem (przeciwprostokątną). Działa więc twierdzenie Pitagorasa: a² + b² = c².','Dla przekątnej: podnieś boki do kwadratu, dodaj i wyciągnij pierwiastek. Dla obwodu: dodaj wszystkie cztery boki.',`${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}. Jaka liczba podniesiona do kwadratu daje ${c*c}?`]}});

X('f-kolo','figury','dob',0,()=>{const d=P([14,28,42,56,70,84]),C=22/7*d,turns=P([100,200,250,500,1000]),dist=C*turns,ds=dist>=100000?f(dist/100000)+' km':f(dist/100)+' m';
 return{q:`Koło roweru ma średnicę ${d} cm. Przyjmij π ≈ ${F(22,7)}.`,p:['Obwód tego koła jest równy około',`Na trasie ${ds} to koło wykona`],g:[[`${C} cm`,`${C/2} cm`],[`${turns} pełnych obrotów`,`${turns/10} pełnych obrotów`]],
 e:`Obwód = π · d ≈ ${F(22,7)} · ${d} = ${C} cm. ${ds} = ${f(dist)} cm, a ${f(dist)} : ${C} = ${turns} obrotów.`,
 h:['Obwód koła to długość jego brzegu: π · średnica (albo 2 · π · promień). Przy jednym pełnym obrocie rower przejeżdża dokładnie tyle, ile wynosi obwód koła.','Najpierw oblicz obwód. Potem zamień długość trasy na centymetry i podziel przez obwód – tyle razy koło się obróci.',`Obwód: ${F(22,7)} · ${d} = 22 · ${d/7} = ${C} cm. Trasę zamień na centymetry: 1 m = 100 cm, 1 km = 100 000 cm.`]}});

X('f-kwadrat','figury','abcd',0,()=>{const s=P([4,6,8,10,12]),A=s*s;
 return{fig:figKw,q:`Kwadrat ABCD ma pole ${A} cm². Punkt E jest środkiem boku AB. Jakie pole ma zaznaczony trójkąt EBC?`,o:O(A/4,[A/2,A/8,s*s/4+s],v=>f(v)+' cm²'),
 e:`Bok: √${A} = ${s} cm, więc EB = ${s/2} cm, BC = ${s} cm. Trójkąt EBC jest prostokątny: ${s/2} · ${s} : 2 = ${A/4} cm².`,
 h:['Pole trójkąta to (podstawa · wysokość) : 2. W trójkącie prostokątnym przyprostokątne są dla siebie podstawą i wysokością – bo są prostopadłe.','Z pola kwadratu oblicz bok. E dzieli bok AB na pół, więc EB to połowa boku. Trójkąt EBC ma kąt prosty przy B.',`Bok kwadratu: √${A} = ${s} cm, więc EB = ${s/2} cm, a BC = ${s} cm.`]}});

X('f-drabina','figury','abcd',0,()=>{const [a,b,c]=P([[1.2,1.6,2],[1.5,2,2.5],[.7,2.4,2.5],[1.8,2.4,3],[1,2.4,2.6],[.9,1.2,1.5]]);
 return{q:`Drabina o długości ${f(c)} m jest oparta o pionową ścianę. Jej dolny koniec stoi ${f(a)} m od ściany. Na jakiej wysokości drabina dotyka ściany?`,o:O(b,[r2(c-a),r2(Math.sqrt(c*c+a*a)),c],v=>f(v)+' m'),
 e:`Ściana, ziemia i drabina tworzą trójkąt prostokątny, drabina jest przeciwprostokątną: h = √(${f(c)}² − ${f(a)}²) = √(${f(r2(c*c))} − ${f(r2(a*a))}) = √${f(r2(b*b))} = ${f(b)} m.`,
 h:['Ściana stoi pionowo, a ziemia jest pozioma – tworzą kąt prosty. Drabina zamyka trójkąt prostokątny i jest jego najdłuższym bokiem (przeciwprostokątną). Działa twierdzenie Pitagorasa.','Gdy znasz przeciwprostokątną c i jedną przyprostokątną a, drugą liczysz tak: b² = c² − a². Odejmujemy, bo przeciwprostokątna jest najdłuższa.',`${f(c)}² = ${f(r2(c*c))}, ${f(a)}² = ${f(r2(a*a))}. Odejmij i wyciągnij pierwiastek.`]}});

X('f-trapez','figury','open',3,()=>{const [dx,h,sl]=P([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[9,12,15],[12,16,20],[12,5,13]]),t=R(8,20),B=t+dx,per=B+t+h+sl;
 return{fig:figTrap(B,t,h),q:`Działka ma kształt trapezu prostokątnego (rysunek). Podstawy mają długość ${B} m i ${t} m, a ramię prostopadłe do podstaw ma ${h} m. Oblicz obwód działki.`,ans:per,unit:'m',
 steps:[`Prowadzimy wysokość z końca krótszej podstawy. Odcina ona trójkąt prostokątny o przyprostokątnych ${h} m oraz ${B} − ${t} = ${dx} m.`,`Ukośne ramię: √(${dx}² + ${h}²) = √(${dx*dx} + ${h*h}) = √${sl*sl} = ${sl} m.`,`Obwód: ${B} + ${t} + ${h} + ${sl} = ${per} m.`],kr:[`Zauważenie trójkąta prostokątnego o przyprostokątnych ${dx} m i ${h} m.`,`Obliczenie długości ukośnego ramienia (${sl} m).`],
 h:['Obwód to suma wszystkich boków – brakuje tylko ukośnego ramienia. Gdy w figurze brakuje długości, szukaj ukrytego trójkąta prostokątnego: wtedy pomoże twierdzenie Pitagorasa.',`Narysuj wysokość z końca krótszej podstawy. Powstanie prostokąt i trójkąt prostokątny. Dolna przyprostokątna trójkąta to różnica podstaw, a pionowa to wysokość trapezu.`,`Przyprostokątne trójkąta: ${B} − ${t} = ${dx} m oraz ${h} m. Policz przeciwprostokątną.`]}});

X('f-katy','figury','open',3,()=>{let r,d,x;do{r=P([2,3]);d=R(1,8)*5;x=(180-d)/(1+2*r)}while(!Number.isInteger(x)||r*x+d>=170);const C=r*x+d;
 return{q:`W trójkącie ABC kąt przy wierzchołku A jest ${r} razy większy od kąta przy wierzchołku B, a kąt przy wierzchołku C jest o ${d}° większy od kąta przy wierzchołku A. Oblicz miarę kąta przy wierzchołku C.`,ans:C,unit:'°',
 steps:[`Kąt B: x, kąt A: ${r}x, kąt C: ${r}x + ${d}°.`,`x + ${r}x + ${r}x + ${d}° = 180°`,`${1+2*r}x = ${180-d}° → x = ${x}°`,`Kąt C: ${r} · ${x}° + ${d}° = ${C}°.`],kr:['Opisanie wszystkich kątów jedną niewiadomą.','Ułożenie równania z sumą kątów 180°.'],
 h:['W każdym trójkącie suma kątów wynosi 180°. Gdy kąty są ze sobą powiązane, opisujemy wszystkie za pomocą jednej niewiadomej i dostajemy równanie.',`Najmniejszy kąt (B) oznacz przez x. Wtedy A = ${r}x, a C = A + ${d}°. Dodaj wszystkie i przyrównaj do 180°. Pamiętaj: pytają o kąt C, nie o x.`,`x + ${r}x + (${r}x + ${d}) = 180, czyli ${1+2*r}x + ${d} = 180.`]}});

X('f-poletrap','figury','abcd',0,()=>{const a=R(10,30),b=R(5,a-2),h=R(4,16),A=(a+b)*h/2;
 return{q:`Działka ma kształt trapezu o podstawach ${a} m i ${b} m. Odległość między podstawami wynosi ${h} m. Ile wynosi pole działki?`,o:O(A,[(a+b)*h,a*b*h/2,(a+b+h)*2],v=>f(v)+' m²'),
 e:`Pole trapezu = (a + b) · h : 2 = (${a} + ${b}) · ${h} : 2 = ${f(A)} m².`,
 h:['Wzór na pole trapezu łatwo zrozumieć: jeśli doklejamy drugi taki sam trapez „do góry nogami”, powstaje równoległobok o podstawie a + b i wysokości h. Trapez to połowa tego równoległoboku – stąd dzielenie przez 2.','Dodaj podstawy, pomnóż przez wysokość (odległość między podstawami) i podziel przez 2.',`${a} + ${b} = ${a+b}. Pomnóż przez ${h} i podziel przez 2.`]}});

X('f-nierown','figury','tn',0,()=>{let a,b,c;do{a=R(2,12);b=R(a,14);c=R(b,a+b+4)}while(c===a+b-0&&false);const ok=a+b>c;
 return{q:`Czy z trzech patyczków o długościach ${a} cm, ${b} cm i ${c} cm można zbudować trójkąt?`,a:ok?'T':'N',u:[`${a} + ${b} = ${a+b}, a to ${ok?'więcej niż':'nie więcej niż'} ${c} – suma dwóch krótszych boków musi być większa od najdłuższego.`,`każdy z patyczków jest krótszy niż ${c+5} cm.`,`${a} + ${b} + ${c} = ${a+b+c} jest liczbą ${(a+b+c)%2?'nieparzystą':'parzystą'}.`],
 e:`Warunek trójkąta: suma dwóch krótszych boków musi być większa od najdłuższego. ${a} + ${b} = ${a+b} ${ok?'>':'≤'} ${c}.`,
 h:['Wyobraź sobie, że kładziesz najdłuższy patyczek, a dwa krótsze próbujesz „spotkać” nad nim. Jeśli razem są za krótkie (albo równe najdłuższemu), położą się płasko i trójkąta nie będzie. To nierówność trójkąta.','Znajdź najdłuższy patyczek. Dodaj długości dwóch pozostałych i porównaj z najdłuższym.',`Dwa krótsze: ${a} + ${b} = ${a+b}. Porównaj z ${c}.`]}});

X('f-pizza','figury','abcd',0,()=>{const k=P([2,3]),d=R(8,15)*2,D=k*d;
 return{q:`Mała pizza ma średnicę ${d} cm, a duża ${D} cm. Ile razy pole dużej pizzy jest większe od pola małej?`,o:O(`${k*k} razy`,[`${k} razy`,`${2*k} razy`,`${k**3} razy`,`${k*k+1} razy`]),
 e:`Pole koła = πr². Promień dużej jest ${k} razy większy, więc pole jest ${k} · ${k} = ${k*k} razy większe: π · ${D/2}² : (π · ${d/2}²) = ${(D/2)**2} : ${(d/2)**2} = ${k*k}.`,
 h:['Pole koła to π · r · r. Gdy promień rośnie k razy, OBA czynniki r rosną k razy, więc pole rośnie k · k razy. To częsta pułapka: średnica 2 razy większa, a pizzy 4 razy więcej!',`Oblicz promienie (połowa średnicy), wstaw do wzoru πr² dla obu pizz i podziel pola przez siebie – π się skróci.`,`Promienie: ${d/2} cm i ${D/2} cm. Kwadraty: ${(d/2)**2} i ${(D/2)**2}.`]}});

X('f-panele','figury','open',3,()=>{let a,b,p,A,need,n;do{a=R(6,12)/2;b=R(6,12)/2;p=P([1.5,2,2.2,2.4]);A=a*b;need=r2(A*1.1);n=Math.ceil(need/p-1e-9)}while(Number.isInteger(r2(need/p)));
 return{q:`Prostokątny pokój ma wymiary ${f(a)} m × ${f(b)} m. Panele podłogowe sprzedaje się w paczkach po ${f(p)} m². Trzeba kupić o 10% więcej paneli, niż wynosi pole podłogi (na docinki). Ile paczek trzeba kupić?`,ans:n,unit:'paczek',
 steps:[`Pole podłogi: ${f(a)} · ${f(b)} = ${f(A)} m².`,`Z zapasem 10%: ${f(A)} · 1,1 = ${f(need)} m².`,`${f(need)} : ${f(p)} ≈ ${f(r2(need/p))}, więc trzeba kupić ${n} paczek (zaokrąglamy w górę – niepełnej paczki nie da się kupić).`],kr:[`Obliczenie pola podłogi (${f(A)} m²).`,`Obliczenie powierzchni paneli z zapasem (${f(need)} m²).`],
 h:['Zadania „ile kupić” mają pułapkę: wynik dzielenia trzeba zaokrąglić W GÓRĘ, bo sklep nie sprzedaje kawałka paczki, a przy zaokrągleniu w dół paneli zabraknie.','Plan: 1) pole podłogi = długość · szerokość, 2) dodaj 10% (pomnóż przez 1,1), 3) podziel przez powierzchnię jednej paczki, 4) zaokrąglij w górę.',`Pole: ${f(a)} · ${f(b)} = ${f(A)} m². Teraz dodaj 10%.`]}});

X('f-wielokat','figury','abcd',0,()=>{const [n,nm]=P([[5,'pięciokąta foremnego'],[6,'sześciokąta foremnego'],[8,'ośmiokąta foremnego']]),S=(n-2)*180,a=S/n;
 return{q:`Altana w parku ma podłogę w kształcie ${nm}. Jaką miarę ma każdy kąt wewnętrzny tej podłogi?`,o:O(a,[360/n,S,180-360/n+10,90],v=>f(v)+'°'),
 e:`Wielokąt o ${n} bokach można podzielić z jednego wierzchołka na ${n-2} trójkąty, więc suma kątów to ${n-2} · 180° = ${S}°. Kąty są równe: ${S}° : ${n} = ${a}°.`,
 h:['Każdy wielokąt da się pociąć przekątnymi z jednego wierzchołka na trójkąty – zawsze o 2 mniej niż liczba boków. Każdy trójkąt ma 180°, więc suma kątów n-kąta to (n − 2) · 180°. „Foremny” znaczy: wszystkie boki i kąty równe.',`Oblicz sumę kątów: (${n} − 2) · 180°. Podziel przez liczbę kątów (${n}).`,`Suma kątów: ${n-2} · 180° = ${S}°.`]}});

/* ================= BRYŁY ================= */
X('b-akw-h','bryly','abcd',0,()=>{const a=R(4,8)*10,b=R(2,4)*10,h=R(2,8)*5,V=a*b*h/1000;
 return{fig:figBox(a,b,'?','cm'),q:`Akwarium ma kształt prostopadłościanu, a jego dno ma wymiary ${a} cm × ${b} cm. Wlano do niego ${f(V)} ${pl(V,'litr','litry','litrów').replace('litry',Number.isInteger(V)?'litry':'litra')} wody. Do jakiej wysokości sięga woda?`,o:O(h,[h*10,r2(h/10),r2(V*1000/(a*b)/2)],v=>f(v)+' cm'),
 e:`${f(V)} l = ${f(V)} dm³ = ${f(V*1000)} cm³. Pole dna: ${a} · ${b} = ${a*b} cm². Wysokość: ${f(V*1000)} : ${a*b} = ${h} cm.`,
 h:['Objętość prostopadłościanu = pole dna · wysokość. Woda w akwarium tworzy prostopadłościan o takim samym dnie, a wysokość to poziom wody. Znając objętość i dno, wysokość dostajemy dzieleniem.','Najpierw zamień litry na cm³ (1 l = 1 dm³ = 1000 cm³), bo wymiary dna są w cm. Potem podziel objętość przez pole dna.',`${f(V)} l = ${f(V*1000)} cm³, a pole dna to ${a*b} cm².`]}});

X('b-akw-l','bryly','abcd',0,()=>{const a=R(4,8)*10,b=R(3,5)*10,h=R(2,4)*10,V=a*b*h/1000;
 return{fig:figBox(a,b,h,'cm'),q:`Akwarium ma dno o wymiarach ${a} cm × ${b} cm. Wlano do niego wodę do wysokości ${h} cm. Ile litrów wody jest w akwarium?`,o:O(V,[V*10,r2(V/10),V*100],v=>f(v)+' l'),
 e:`1 l = 1 dm³. ${a/10} dm · ${b/10} dm · ${h/10} dm = ${f(V)} dm³ = ${f(V)} l.`,
 h:['Litr to objętość sześcianu o krawędzi 1 dm (10 cm). Dlatego najwygodniej zamienić wymiary na decymetry – wtedy wynik w dm³ od razu jest w litrach.','Zamień każdy wymiar z cm na dm (podziel przez 10), a potem pomnóż trzy wymiary.',`${a} cm = ${a/10} dm, ${b} cm = ${b/10} dm, ${h} cm = ${h/10} dm.`]}});

X('b-wyc','bryly','pf',0,()=>{const a=R(4,9),c=R(1,Math.floor(a/2)),V=a**3-c**3,t1=Math.random()<.5,v1=t1?V:a**3-c**2,f2=Math.random()<.5;
 return{q:`Z naroża drewnianego sześcianu o krawędzi ${a} cm wycięto sześcian o krawędzi ${c} cm.`,s:[[`Objętość powstałej bryły jest równa ${v1} cm³.`,t1],f2?['Pole powierzchni powstałej bryły jest mniejsze niż pole powierzchni sześcianu przed wycięciem.',false]:['Pole powierzchni powstałej bryły jest takie samo jak pole powierzchni sześcianu przed wycięciem.',true]],
 e:`Objętość: ${a}³ − ${c}³ = ${a**3} − ${c**3} = ${V} cm³. Pole się nie zmienia: z zewnątrz znikają trzy kwadraty ${c} × ${c}, ale we wnęce pojawiają się trzy takie same ścianki.`,
 h:['Objętość mówi, ile „materiału” jest w bryle – wycięcie zabiera materiał, więc odejmujemy objętość wyciętej kostki. Pole powierzchni to suma pól wszystkich ścian, które widać z zewnątrz – tu trzeba sobie wyobrazić, co się dzieje ze ściankami.',`Objętość: ${a}³ − ${c}³. Pole: narysuj sześcian z wyciętym rogiem. Ile kwadracików ${c} × ${c} znika z zewnątrz, a ile nowych pojawia się we wnęce?`,`${a}³ = ${a**3}, ${c}³ = ${c**3}. Przy polu zauważ: znikają 3 kwadraciki, pojawiają się 3 nowe.`]}});

X('b-sz-w','bryly','tn',0,()=>{let p,q,r,e;do{p=R(3,8);q=R(p+1,10);r=R(q,12);e=R(p-1,p+2)}while(e<2||e**3>=p*q*r);const ok=e<=p;
 return{q:`Czy z prostopadłościanu o wymiarach ${p} cm × ${q} cm × ${r} cm można wyciąć sześcian o objętości ${e**3} cm³?`,a:ok?'T':'N',u:[`krawędź takiego sześcianu ma ${e} cm, a najkrótsza krawędź prostopadłościanu ma ${p} cm${ok?' – sześcian się zmieści':' – sześcian się nie zmieści'}.`,`${e**3} < ${p} · ${q} · ${r} = ${p*q*r}.`,`${e**3} ${e**3%p?'nie dzieli się':'dzieli się'} przez ${p}.`],
 e:`Sześcian o objętości ${e**3} cm³ ma krawędź ${e} cm (${e}³ = ${e**3}). Musi zmieścić się w każdym wymiarze klocka, a najmniejszy wymiar to ${p} cm. Sama większa objętość klocka nie wystarcza.`,
 h:['Mniejsza objętość nie gwarantuje, że coś się zmieści! Długi, cienki klocek może mieć dużą objętość, a nie zmieścić nawet małej kostki. Liczy się, czy sześcian mieści się w KAŻDYM wymiarze.',`Oblicz krawędź sześcianu: jaka liczba do potęgi trzeciej daje ${e**3}? Porównaj ją z najkrótszą krawędzią prostopadłościanu.`,`${e}³ = ${e**3}, więc krawędź ma ${e} cm. Najkrótszy wymiar klocka to ${p} cm.`]}});

X('b-basen','bryly','open',3,()=>{let Lb,W,H,r,pc,V,need,t;do{Lb=P([20,25,50]);W=P([8,10,12,20]);H=P([1.5,2]);r=P([20,25,40,50]);pc=P([80,90]);V=Lb*W*H;need=V*pc/100;t=need/r}while(r2(t)!==t||t>60);
 return{q:`Basen ma kształt prostopadłościanu o wymiarach ${Lb} m × ${W} m × ${f(H)} m. Pompa wlewa do pustego basenu ${r} m³ wody na godzinę. Ile godzin potrzeba, aby napełnić basen do ${pc}% jego wysokości?`,ans:t,unit:'h',
 steps:[`Objętość basenu: ${Lb} · ${W} · ${f(H)} = ${f(V)} m³.`,`${pc}% objętości: ${f(pc/100)} · ${f(V)} = ${f(need)} m³.`,`Czas: ${f(need)} : ${r} = ${f(t)} h.`],kr:[`Obliczenie objętości basenu (${f(V)} m³).`,`Obliczenie objętości wody do wlania (${f(need)} m³) albo czasu napełnienia całego basenu (${f(V/r)} h).`],
 h:['Napełnienie do p% wysokości to p% objętości – bo dno się nie zmienia, a objętość rośnie razem z wysokością wody. Czas napełniania = objętość wody : ile wody wlewa pompa w godzinę.','Plan: 1) objętość całego basenu, 2) ile to p% tej objętości, 3) podziel przez wydajność pompy.',`Objętość: ${Lb} · ${W} · ${f(H)} = ${f(V)} m³. Policz ${pc}% tej liczby.`]}});

X('b-kostki','bryly','abcd',0,()=>{const e=P([2,5]),k=[R(2,6),R(2,6),R(2,6)],d=k.map(x=>x*e),n=k[0]*k[1]*k[2];
 return{fig:figBox(d[0],d[1],d[2],'cm'),q:`Pudełko w kształcie prostopadłościanu ma wymiary ${d[0]} cm × ${d[1]} cm × ${d[2]} cm. Ile sześciennych klocków o krawędzi ${e} cm zmieści się w nim, jeśli wypełnią je całkowicie?`,o:O(n,[n*e,n*e*e,k[0]+k[1]+k[2],d[0]*d[1]*d[2]]),
 e:`Wzdłuż każdej krawędzi mieści się: ${d[0]} : ${e} = ${k[0]}, ${d[1]} : ${e} = ${k[1]}, ${d[2]} : ${e} = ${k[2]} klocków. Razem ${k[0]} · ${k[1]} · ${k[2]} = ${n}. (Albo: ${d[0]*d[1]*d[2]} cm³ : ${e**3} cm³ = ${n}.)`,
 h:['Klocki układamy w warstwy: rzędy w jednym kierunku, kolumny w drugim, piętra w trzecim. Liczba klocków = (ile w rzędzie) · (ile rzędów) · (ile pięter).',`Sprawdź, ile klocków o krawędzi ${e} cm mieści się wzdłuż każdego wymiaru pudełka (dzielenie), i pomnóż te trzy liczby.`,`Wzdłuż pierwszej krawędzi: ${d[0]} : ${e} = ${k[0]} klocków.`]}});

X('b-namiot','bryly','abcd',0,()=>{let a,H,V;do{a=R(2,4);H=P([1.5,2,2.5,3]);V=a*a*H/3}while(r2(V)!==V);
 return{q:`Namiot ma kształt ostrosłupa prawidłowego czworokątnego. Krawędź podstawy ma ${a} m, a wysokość namiotu ${f(H)} m. Ile wynosi objętość namiotu?`,o:O(V,[a*a*H,r2(a*a*H/2),r2(a*H/3)],v=>f(v)+' m³'),
 e:`Podstawa to kwadrat: P<sub>p</sub> = ${a}² = ${a*a} m². V = ${F(1,3)} · ${a*a} · ${f(H)} = ${f(V)} m³.`,
 h:[`Ostrosłup to „spiczasta” bryła: zwęża się ku górze, więc mieści mniej niż graniastosłup o tej samej podstawie i wysokości – dokładnie trzy razy mniej. Stąd ${F(1,3)} we wzorze V = ${F(1,3)} · P<sub>p</sub> · H.`,'Ostrosłup prawidłowy czworokątny ma w podstawie kwadrat. Oblicz pole podstawy, pomnóż przez wysokość i podziel przez 3.',`Pole podstawy: ${a} · ${a} = ${a*a} m².`]}});

X('b-papier','bryly','abcd',0,()=>{const a=R(10,30),b=R(5,20),c=R(3,15),Pp=2*(a*b+b*c+a*c);
 return{fig:figBox(a,b,c,'cm'),q:`Prezent jest zapakowany w pudełko w kształcie prostopadłościanu o wymiarach ${a} cm × ${b} cm × ${c} cm. Ile co najmniej centymetrów kwadratowych papieru potrzeba, aby okleić całe pudełko?`,o:O(Pp,[a*b*c,a*b+b*c+a*c,2*(a+b+c)*c],v=>f(v)+' cm²'),
 e:`Pudełko ma 6 ścian, po dwie takie same: 2 · (${a} · ${b} + ${b} · ${c} + ${a} · ${c}) = 2 · (${a*b} + ${b*c} + ${a*c}) = ${Pp} cm².`,
 h:['Papier pokrywa POWIERZCHNIĘ pudełka, a nie jego wnętrze – liczymy więc pole powierzchni, a nie objętość. Prostopadłościan ma 6 prostokątnych ścian, parami takich samych (góra–dół, przód–tył, lewo–prawo).','Oblicz pola trzech różnych ścian, dodaj je i pomnóż sumę przez 2.',`Ściany: ${a} · ${b} = ${a*b}, ${b} · ${c} = ${b*c}, ${a} · ${c} = ${a*c} (cm²).`]}});

X('b-gran','bryly','dob',0,()=>{const [n,nm]=P([[3,'trójkątny'],[4,'czworokątny'],[5,'pięciokątny'],[6,'sześciokątny'],[8,'ośmiokątny']]),sc=k=>k<5?'ściany':'ścian';
 return{q:`Rozważ graniastosłup ${nm} oraz ostrosłup ${nm}.`,p:[`Graniastosłup ${nm} ma`,`Ostrosłup ${nm} ma`],g:[[`${3*n} krawędzi`,`${2*n} krawędzi`],[`${n+1} ${sc(n+1)}`,`${n+2} ${sc(n+2)}`]],
 e:`Graniastosłup: dwie podstawy po ${n} krawędzi + ${n} krawędzi bocznych = ${3*n}. Ostrosłup: jedna podstawa (${n} ścian bocznych + 1 podstawa = ${n+1} ${sc(n+1)}).`,
 h:['Graniastosłup ma dwie jednakowe podstawy (górną i dolną) połączone ścianami bocznymi. Ostrosłup ma jedną podstawę i ściany boczne zbiegające się w jednym wierzchołku.',`Graniastosłup ${nm}: policz krawędzie dolnej podstawy (${n}), górnej (${n}) i boczne (${n}). Ostrosłup: ściany boczne (tyle, ile boków podstawy) + podstawa.`,`Krawędzie graniastosłupa: ${n} + ${n} + ${n}. Ściany ostrosłupa: ${n} bocznych + 1 podstawa.`]}});

X('b-przel','bryly','open',2,()=>{let a,b,c,h;do{a=P([10,20,30]);b=R(2,8)*5;h=R(4,20);c=a**3/(b*h)}while(!Number.isInteger(c)||c<10||c>80||c===b);
 return{q:`Wodę z pełnego naczynia w kształcie sześcianu o krawędzi ${a} cm przelano do pustego naczynia w kształcie prostopadłościanu o dnie ${b} cm × ${c} cm. Do jakiej wysokości sięga woda w drugim naczyniu?`,ans:h,unit:'cm',
 steps:[`Objętość wody: ${a}³ = ${f(a**3)} cm³.`,`Pole dna drugiego naczynia: ${b} · ${c} = ${b*c} cm².`,`Wysokość: ${f(a**3)} : ${b*c} = ${h} cm.`],kr:[`Obliczenie objętości wody (${f(a**3)} cm³).`],
 h:['Przy przelewaniu kształt wody się zmienia, ale jej objętość – nie. To kluczowa obserwacja: objętość w pierwszym naczyniu = objętość w drugim.','Policz objętość wody w sześcianie. W prostopadłościanie objętość = pole dna · wysokość wody, więc wysokość = objętość : pole dna.',`Objętość: ${a} · ${a} · ${a} = ${f(a**3)} cm³.`]}});

X('b-farba','bryly','open',3,()=>{let a,b,h,w,k,S,n;do{a=R(3,6);b=R(3,5);h=P([2.5,2.6,2.8,3]);w=R(3,6);k=P([8,10,12]);S=r2(2*(a+b)*h-w);n=Math.ceil(S/k-1e-9)}while(Number.isInteger(r2(S/k)));
 return{q:`Pokój ma kształt prostopadłościanu: podłoga ${a} m × ${b} m, wysokość ${f(h)} m. Trzeba pomalować wszystkie ściany (bez sufitu), z wyjątkiem okna i drzwi o łącznej powierzchni ${w} m². Litr farby wystarcza na ${k} m². Farba jest sprzedawana w puszkach po 1 litr. Ile puszek trzeba kupić?`,ans:n,unit:'puszek',
 steps:[`Pole ścian: 2 · (${a} + ${b}) · ${f(h)} = ${f(r2(2*(a+b)*h))} m².`,`Bez okna i drzwi: ${f(r2(2*(a+b)*h))} − ${w} = ${f(S)} m².`,`${f(S)} : ${k} ≈ ${f(r2(S/k))}, więc trzeba kupić ${n} puszek (zaokrąglamy w górę).`],kr:['Obliczenie pola wszystkich ścian.','Odjęcie powierzchni okna i drzwi.'],
 h:['Ściany pokoju to 4 prostokąty o wysokości pokoju. Ich długości to obwód podłogi – więc pole wszystkich ścian = obwód podłogi · wysokość. Na koniec liczbę puszek zaokrąglamy w górę, bo farby nie może zabraknąć.','Plan: 1) obwód podłogi, 2) pomnóż przez wysokość, 3) odejmij okno i drzwi, 4) podziel przez wydajność litra, 5) zaokrąglij w górę.',`Obwód podłogi: 2 · (${a} + ${b}) = ${2*(a+b)} m. Pomnóż przez ${f(h)} m.`]}});

X('b-skala','bryly','abcd',0,()=>{const k=P([2,3]);
 return{q:`Sześcienne pudełko zastąpiono innym sześciennym pudełkiem, którego krawędź jest ${k} razy dłuższa. Ile razy większa jest objętość nowego pudełka?`,o:O(`${k**3} razy`,[`${k} razy`,`${k*k} razy`,`${2*k+1} razy`,`${3*k} razy`]),
 e:`V = a³. Nowa krawędź ${k}a: (${k}a)³ = ${k}³ · a³ = ${k**3}a³. Objętość rośnie ${k**3} razy, pole powierzchni ${k*k} razy, a krawędź tylko ${k} razy.`,
 h:['Objętość sześcianu to a · a · a. Gdy każdy z trzech wymiarów rośnie k razy, objętość rośnie k · k · k razy. Intuicja „k razy dłuższe = k razy większe” działa tylko dla długości.','Weź konkretny przykład: krawędź 1 cm i krawędź '+k+' cm. Oblicz obie objętości i podziel.',`1³ = 1 cm³, a ${k}³ = ${k} · ${k} · ${k}.`]}});

/* ================= STATYSTYKA I PRAWDOPODOBIEŃSTWO ================= */
X('d-ocena','dane','abcd',0,()=>{const x=R(3,6),m=P([3.5,4,4.5]),t=r2((4*m+x)/5),n=P(N);
 return{q:`Średnia ocen ${n==='Kuba'||n==='Bartek'||n==='Igor'||n==='Antek'||n==='Filip'||n==='Staś'||n==='Tymek'?'ucznia o imieniu '+n:'uczennicy o imieniu '+n} z czterech sprawdzianów wynosi ${f(m)}. Jaką ocenę musi dostać z piątego sprawdzianu, aby średnia z pięciu wyniosła ${f(t)}?`,o:O(x,[Math.round(t),x+1,x-1,6,2].filter(v=>v>=1&&v<=6&&v!==x)),
 e:`Suma czterech ocen: 4 · ${f(m)} = ${f(4*m)}. Potrzebna suma pięciu: 5 · ${f(t)} = ${f(r2(5*t))}. Brakuje: ${f(r2(5*t))} − ${f(4*m)} = ${x}.`,
 h:['Średnia = suma ocen : liczba ocen. Odwracając to: suma ocen = średnia · liczba ocen. Dzięki temu, nie znając pojedynczych ocen, znamy ich sumę.','Policz sumę czterech dotychczasowych ocen i sumę, jaką musi mieć pięć ocen, żeby średnia była taka, jak chcemy. Różnica to brakująca ocena.',`Suma czterech ocen: 4 · ${f(m)} = ${f(4*m)}.`]}});

function booksData(){let c,T,S;do{c=[R(1,6),R(3,9),R(3,10),R(1,6)];T=c.reduce((a,b)=>a+b,0);S=c[1]+2*c[2]+3*c[3]}while(r2(S/T)!==S/T||T<15);return{c,T,S}}
X('d-wyk-sr','dane','abcd',0,()=>{const {c,T,S}=booksData(),cl=P(['8a','8b','8c']);
 return{fig:figBars(c,'liczba przeczytanych książek','liczba uczniów'),q:`Na diagramie przedstawiono, ile książek przeczytali w wakacje uczniowie klasy ${cl}. Średnia liczba przeczytanych książek na jednego ucznia jest równa`,o:O(S/T,[1.5,r2(T/4),2,r2(S/4)]),
 e:`Uczniów: ${c.join(' + ')} = ${T}. Książek: 0 · ${c[0]} + 1 · ${c[1]} + 2 · ${c[2]} + 3 · ${c[3]} = ${S}. Średnia: ${S} : ${T} = ${f(S/T)}. Wynik (0 + 1 + 2 + 3) : 4 = 1,5 nie uwzględnia, ilu uczniów przeczytało daną liczbę książek.`,
 h:['Na diagramie słupek pokazuje, ILU uczniów przeczytało daną liczbę książek. Do średniej potrzebujemy sumy wszystkich przeczytanych książek: każdą liczbę książek mnożymy przez liczbę uczniów, którzy tyle przeczytali.','Plan: 1) liczba uczniów = suma wysokości słupków, 2) liczba książek = suma iloczynów (liczba książek · liczba uczniów), 3) średnia = książki : uczniowie.',`Uczniów jest ${T}. Książki: 1 · ${c[1]} + 2 · ${c[2]} + 3 · ${c[3]}.`]}});

X('d-wyk-pf','dane','pf',0,()=>{let d;do{d=booksData()}while(d.T%2);const {c,T}=d,arr=[];c.forEach((v,i)=>{for(let j=0;j<v;j++)arr.push(i)});const med=(arr[T/2-1]+arr[T/2])/2,t1=Math.random()<.5,m1=t1?med:(med===2?1:2),half=c[2]+c[3];
 return{fig:figBars(c,'liczba przeczytanych książek','liczba uczniów'),q:'Na diagramie przedstawiono, ile książek przeczytali w wakacje uczniowie pewnej klasy.',s:[[`Mediana liczby przeczytanych książek jest równa ${f(m1)}.`,t1],['Co najmniej dwie książki przeczytała ponad połowa uczniów.',half>T/2]],
 e:`Uczniów jest ${T}. Po uporządkowaniu wyników mediana to średnia ${T/2}. i ${T/2+1}. wyniku: (${arr[T/2-1]} + ${arr[T/2]}) : 2 = ${f(med)}. Co najmniej 2 książki: ${c[2]} + ${c[3]} = ${half} uczniów z ${T}.`,
 h:['Mediana to wartość „środkowa”: ustawiamy wszystkie wyniki od najmniejszego do największego i bierzemy ten w środku. Przy parzystej liczbie danych są dwa środkowe – mediana to ich średnia.',`Policz uczniów (${T}). Środkowe miejsca to ${T/2}. i ${T/2+1}. Licząc słupki od lewej, sprawdź, do której grupy należą te miejsca.`,`Pierwsze ${c[0]} miejsc to 0 książek, kolejne ${c[1]} to 1 książka (do miejsca ${c[0]+c[1]}). Gdzie wypada miejsce ${T/2}?`]}});

X('d-kule','dane','abcd',0,()=>{let a,b,Nn,r,g;do{a=P([2,3,4,5,6]);b=P([3,4,5,6]);Nn=lcm(a,b)*R(1,3);r=Nn/a;g=Nn/b}while(a===b||r+g>=Nn||Nn>40);const bl=Nn-r-g,[c1,c2,c3]=P([['czerwone','zielone','niebieskie'],['białe','czarne','żółte']]);
 return{q:`W woreczku jest ${Nn} kul: ${c1}, ${c2} i ${c3}. Prawdopodobieństwo wylosowania kuli ${c1.replace(/e$/,'ej')} jest równe ${F(1,a)}, a kuli ${c2.replace(/e$/,'ej')} ${F(1,b)}. Ile kul ${c3.replace(/e$/,'ych')} jest w woreczku?`,o:O(bl,[r,g,Nn-r,Nn-g]),
 e:`${c1}: ${F(1,a)} · ${Nn} = ${r}, ${c2}: ${F(1,b)} · ${Nn} = ${g}. Pozostałe: ${Nn} − ${r} − ${g} = ${bl}.`,
 h:['Prawdopodobieństwo = liczba kul danego koloru : liczba wszystkich kul. Odwracając: liczba kul danego koloru = prawdopodobieństwo · liczba wszystkich kul.',`Oblicz, ile jest kul pierwszego i drugiego koloru, a resztę odejmij od ${Nn}.`,`${F(1,a)} z ${Nn} to ${Nn} : ${a} = ${r}.`]}});

X('d-kostka','dane','dob',0,()=>{const k=R(2,4),v=P([['podzielna przez 3',2],['parzysta',3],['pierwsza (2, 3 lub 5)',3]]);
 return{q:'Rzucamy jeden raz symetryczną sześcienną kostką do gry.',p:[`Prawdopodobieństwo wyrzucenia liczby większej od ${k} jest równe`,`Prawdopodobieństwo, że wypadnie liczba ${v[0]}, jest równe`],g:[[fr(6-k,6),fr(7-k,6)],[fr(v[1],6),fr(v[1]===2?3:2,6)]],
 e:`Wyników jest 6. Większe od ${k}: ${Array.from({length:6-k},(_,i)=>k+1+i).join(', ')} – ${6-k} z 6. Liczba ${v[0].split(' (')[0]}: ${v[1]} z 6.`,
 h:['Prawdopodobieństwo = wyniki sprzyjające : wszystkie wyniki. Kostka ma 6 równie prawdopodobnych wyników: 1, 2, 3, 4, 5, 6.','Przy każdym zdarzeniu wypisz liczby, które je spełniają, i policz je. Potem zapisz ułamek „ile z 6” i skróć.',`Liczby większe od ${k}: ${Array.from({length:6-k},(_,i)=>k+1+i).join(', ')}.`]}});

X('d-kosz','dane','open',2,()=>{let n,m,d,x;do{n=R(4,6);m=R(188,198);d=P([1,2]);x=(n+1)*(m+d)-n*m}while(x<180||x>215);
 return{q:`Średni wzrost ${n} koszykarzy wynosi ${m} cm. Do drużyny dołączył kolejny zawodnik i średni wzrost wszystkich wzrósł do ${m+d} cm. Oblicz wzrost nowego zawodnika.`,ans:x,unit:'cm',
 steps:[`Suma wzrostów ${n} zawodników: ${n} · ${m} = ${n*m} cm.`,`Suma wzrostów ${n+1} zawodników: ${n+1} · ${m+d} = ${(n+1)*(m+d)} cm.`,`Nowy zawodnik: ${(n+1)*(m+d)} − ${n*m} = ${x} cm.`],kr:[`Obliczenie sumy wzrostów przed lub po dołączeniu zawodnika (${n*m} cm lub ${(n+1)*(m+d)} cm).`],
 h:['Ze średniej można odzyskać sumę: suma = średnia · liczba osób. To klucz do zadań, w których ktoś dołącza do grupy albo z niej odchodzi.','Policz sumę wzrostów przed dołączeniem i po dołączeniu. Różnica tych sum to wzrost nowego zawodnika.',`Przed: ${n} · ${m} = ${n*m} cm. Po: ${n+1} · ${m+d}.`]}});

X('d-mediana','dane','abcd',0,()=>{let v,s,med,mean;do{v=[];while(v.length<6){const x=R(52,80);if(!v.includes(x))v.push(x)}s=[...v].sort((a,b)=>a-b);med=(s[2]+s[3])/2;mean=r2(v.reduce((a,b)=>a+b,0)/6)}while(med===mean||(v[2]+v[3])/2===med);
 return{q:`Sześciu uczniów przebiegło 400 m. Ich czasy (w sekundach) to: ${v.join(', ')}. Ile wynosi mediana tych czasów?`,o:O(med,[mean,(v[2]+v[3])/2,s[2],s[3]],x=>f(x)+' s'),
 e:`Po uporządkowaniu: ${s.join(', ')}. Dwie środkowe wartości to ${s[2]} i ${s[3]}, więc mediana = (${s[2]} + ${s[3]}) : 2 = ${f(med)} s.`,
 h:['Mediana to wartość środkowa UPORZĄDKOWANYCH danych. Bez ustawienia wyników od najmniejszego do największego „środek” nic nie znaczy. Mediana to co innego niż średnia.','Uporządkuj czasy rosnąco. Danych jest 6 (parzysta liczba), więc środkowe są dwie: 3. i 4. Mediana to ich średnia.',`Po uporządkowaniu: ${s.join(', ')}. Weź 3. i 4. liczbę.`]}});

X('d-sr-med','dane','tn',0,()=>{let v,mean,med;do{const b=R(20,40);v=[b,b+R(1,5),b+R(5,10),b+R(10,15),b+R(40,90)];mean=v.reduce((a,c)=>a+c,0)/5;med=v[2]}while(!Number.isInteger(mean));const sh=shufS(v);
 return{q:`Pięcioro znajomych dostaje tygodniowo kieszonkowe: ${sh.join(' zł, ')} zł. Czy średnie kieszonkowe jest większe od mediany?`,a:'T',u:[`średnia to ${mean} zł, a mediana ${med} zł – jedna duża kwota podnosi średnią, ale prawie nie wpływa na medianę.`,`średnia i mediana są zawsze równe.`,`największa kwota to ${Math.max(...v)} zł.`],
 e:`Suma: ${v.reduce((a,c)=>a+c,0)}, średnia: ${mean} zł. Po uporządkowaniu (${v.join(', ')}) mediana to ${med} zł.`,
 h:['Średnia „czuje” każdą liczbę – jedna bardzo duża wartość mocno ją podnosi. Mediana patrzy tylko na środek uporządkowanych danych, więc wartości skrajne prawie jej nie zmieniają.','Policz średnią (suma : 5) i medianę (uporządkuj i weź trzecią liczbę). Porównaj.',`Po uporządkowaniu: ${v.join(', ')}. Mediana to środkowa liczba.`]}});

X('d-srodek','dane','abcd',0,()=>{let x1,y1,x2,y2;do{x1=R(-6,8);y1=R(-6,8);x2=R(-6,8);y2=R(-6,8)}while((x1+x2)%2||(y1+y2)%2||x1===x2||y1===y2);const p=(a,b)=>`(${f(a)}, ${f(b)})`,mx=(x1+x2)/2,my=(y1+y2)/2;
 return{q:`Na planie osiedla narysowanym w układzie współrzędnych szkoła jest w punkcie A = ${p(x1,y1)}, a boisko w punkcie B = ${p(x2,y2)}. Plac zabaw leży dokładnie w połowie odcinka AB. Jakie współrzędne ma plac zabaw?`,o:O(p(mx,my),[p(x1+x2,y1+y2),p(my,mx),p((x2-x1)/2,(y2-y1)/2),p(mx+1,my),p(mx,-my),p(-mx,my+1),p(mx-1,my-1)]),
 e:`Środek odcinka: ((${f(x1)} + ${f(x2)}) : 2, (${f(y1)} + ${f(y2)}) : 2) = ${p(mx,my)}.`,
 h:['Środek odcinka leży „pośrodku” zarówno w poziomie, jak i w pionie. Dlatego jego współrzędna x to średnia współrzędnych x końców, a współrzędna y – średnia współrzędnych y.','Dodaj pierwsze współrzędne punktów i podziel przez 2. Zrób to samo z drugimi współrzędnymi. Uważaj na liczby ujemne.',`x środka: (${f(x1)} + ${f(x2)}) : 2.`]}});

X('d-dyzur','dane','abcd',0,()=>{let g,b;do{g=R(8,18);b=R(8,18)}while(g===b);const T=g+b;
 return{q:`W klasie jest ${g} dziewcząt i ${b} chłopców. Wychowawczyni losuje jedną osobę na dyżurnego. Jakie jest prawdopodobieństwo, że będzie to chłopiec?`,o:O(fr(b,T),[fr(b,g),fr(g,T),F(1,b),fr(1,2)]),
 e:`Wszystkich osób: ${g} + ${b} = ${T}. Sprzyjające: ${b}. P = ${F(b,T)}${fr(b,T)!==F(b,T)?' = '+fr(b,T):''}.`,
 h:['Prawdopodobieństwo = liczba wyników sprzyjających : liczba WSZYSTKICH możliwych wyników. W mianowniku są wszyscy uczniowie, nie tylko dziewczęta.','Policz wszystkich uczniów klasy. Zapisz ułamek: chłopcy / wszyscy. Skróć, jeśli się da.',`Wszystkich jest ${g} + ${b} = ${T}.`]}});

X('d-sr-kl','dane','open',3,()=>{let g,b,a,c,m;do{g=R(10,16);b=R(10,16);if(g===b)continue;a=R(30,48)/10;c=R(30,48)/10;m=(g*a+b*c)/(g+b)}while(r2(m)!==r2(m*100)/100||Math.abs(m*100-Math.round(m*100))>1e-6||a===c);
 return{q:`Na sprawdzianie ${g} dziewcząt uzyskało średnią ${f(a)}, a ${b} chłopców – średnią ${f(c)}. Oblicz średnią ocen całej klasy.`,ans:r2(m),unit:'',
 steps:[`Suma ocen dziewcząt: ${g} · ${f(a)} = ${f(r2(g*a))}.`,`Suma ocen chłopców: ${b} · ${f(c)} = ${f(r2(b*c))}.`,`Średnia klasy: (${f(r2(g*a))} + ${f(r2(b*c))}) : ${g+b} = ${f(r2(m))}.`],kr:['Obliczenie sumy ocen jednej z grup.','Obliczenie sumy ocen całej klasy.'],
 h:[`Średniej klasy nie liczy się jako (${f(a)} + ${f(c)}) : 2, bo grupy mają różną liczbę osób – większa grupa powinna „ważyć” więcej. Trzeba wrócić do sum: suma = średnia · liczba osób.`,'Plan: 1) suma ocen dziewcząt, 2) suma ocen chłopców, 3) obie sumy dodaj i podziel przez liczbę wszystkich uczniów.',`Suma ocen dziewcząt: ${g} · ${f(a)} = ${f(r2(g*a))}.`]}});

window.BANK={L,mk(e){for(let i=0;i<60;i++){const x=e.fn();if(x)return{...x,id:e.id,t:e.t,k:e.k,...(e.pts?{pts:e.pts}:{})}}throw new Error('Nie udało się wylosować zadania '+e.id)}};
})();

window.FACTS=[
/* liczby */
['liczby','Znak „=” wymyślił Walijczyk Robert Recorde w 1557 roku. Uznał, że nic nie jest bardziej równe niż dwie równoległe kreski.'],
['liczby','Suma kolejnych liczb nieparzystych zawsze daje kwadrat: 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16.'],
['liczby','Liczba dzieli się przez 9, gdy suma jej cyfr dzieli się przez 9. Przykład: 729 → 7 + 2 + 9 = 18.'],
['liczby','Liczba dzieli się przez 3, gdy suma jej cyfr dzieli się przez 3. Sprawdź: 2 + 4 + 6 = 12, więc 246 dzieli się przez 3.'],
['liczby','Liczba dzieli się przez 4, gdy jej dwie ostatnie cyfry tworzą liczbę podzielną przez 4. Dlatego 1 316 dzieli się przez 4 – bo 16 się dzieli.'],
['liczby','Liczba dzieli się przez 6, gdy dzieli się jednocześnie przez 2 i przez 3.'],
['liczby','Test podzielności przez 11: dodawaj i odejmuj cyfry na zmianę. 918 082 → 9 − 1 + 8 − 0 + 8 − 2 = 22, a 22 dzieli się przez 11.'],
['liczby','Liczba 1 nie jest ani pierwsza, ani złożona. Liczba pierwsza musi mieć dokładnie dwa dzielniki.'],
['liczby','2 to jedyna parzysta liczba pierwsza – każda inna liczba parzysta dzieli się przez 2.'],
['liczby','Już Euklides około 300 lat przed naszą erą udowodnił, że liczb pierwszych jest nieskończenie wiele.'],
['liczby','Cyfry, których używamy, nazywamy arabskimi, choć wymyślono je w Indiach. Do Europy dotarły dzięki uczonym arabskim.'],
['liczby','Rzymianie nie mieli znaku zera. Dlatego w zapisie rzymskim nie da się zapisać liczby 0.'],
['liczby','Mnożenie przez 5 w pamięci: pomnóż przez 10 i podziel przez 2. 48 · 5 = 480 : 2 = 240.'],
['liczby','Mnożenie przez 25 w pamięci: pomnóż przez 100 i podziel przez 4. 36 · 25 = 3600 : 4 = 900.'],
['liczby','Dzielenie przez 0,5 to to samo co mnożenie przez 2: w 3 pizzach mieści się 6 połówek.'],
['liczby','Ułamek ⅓ zapisany dziesiętnie to 0,333… – trójki ciągną się w nieskończoność. Zapisujemy to jako 0,(3).'],
['liczby','0,(9), czyli 0,999…, to dokładnie 1. Skoro ⅓ = 0,(3), to 3 · ⅓ = 0,(9) = 1.'],
['liczby','142 857 · 2 = 285 714, · 3 = 428 571, · 4 = 571 428. Te same cyfry, tylko przesunięte w kółko!'],
['liczby','6 jest liczbą doskonałą: 1 + 2 + 3 = 6 (suma dzielników mniejszych od niej). Następna taka liczba to 28.'],
['liczby','1729 to najmniejsza liczba, którą można zapisać jako sumę dwóch sześcianów na dwa sposoby: 1³ + 12³ = 9³ + 10³.'],
['liczby','Kwadrat liczby kończącej się na 5: 35² → 3 · 4 = 12, dopisz 25 → 1225. Działa też dla 65² = 4225.'],
['liczby','111 111 111² = 12 345 678 987 654 321.'],
['liczby','Szukanie wspólnego mianownika to szukanie najmniejszej wspólnej wielokrotności mianowników.'],
['liczby','W starożytnych Chinach liczono pałeczkami: czerwone oznaczały liczby dodatnie, a czarne ujemne.'],
['liczby','Rok jest przestępny, gdy dzieli się przez 4 – ale lata podzielne przez 100 nie są, chyba że dzielą się przez 400. Dlatego 2000 był przestępny, a 1900 nie.'],
['liczby','−40°C to dokładnie −40°F. To jedyna temperatura, która w obu skalach ma tę samą liczbę.'],
['liczby','Mnożenie przez 99 w pamięci: pomnóż przez 100 i odejmij liczbę raz. 99 · 7 = 700 − 7 = 693.'],
['liczby','14 marca (zapisywany po angielsku jako 3.14) obchodzi się Dzień Liczby π.'],
['liczby','Najmniejsza trzycyfrowa liczba pierwsza to 101.'],
['liczby','Sito Eratostenesa to sposób na znajdowanie liczb pierwszych: wykreślasz wielokrotności 2, potem 3, potem 5… Co zostaje, jest pierwsze.'],
['liczby','Mila to około 1,6 km. Gdy na znaku stoi „60 mil na godzinę”, to około 96 km/h.'],
['liczby','Liczby, które czyta się tak samo od przodu i od tyłu, to palindromy, np. 12 321.'],
['liczby','Dzielenie przez ułamek to mnożenie przez jego odwrotność. Pytanie „ile ćwiartek mieści się w 2?” to 2 : ¼ = 2 · 4 = 8.'],
['liczby','Kolejność działań ma znaczenie: 2 + 3 · 4 = 14, a (2 + 3) · 4 = 20.'],
['liczby','Iloczyn liczby parzystej przez dowolną liczbę całkowitą zawsze jest parzysty.'],
/* potęgi */
['potegi','2¹⁰ = 1024 – dlatego kilobajt bywa liczony jako 1024 bajty, a nie 1000.'],
['potegi','Googol to 10¹⁰⁰ – jedynka i sto zer. Od tej liczby wzięła się nazwa Google.'],
['potegi','Legenda o szachownicy: 1 ziarenko na pierwszym polu, 2 na drugim, 4 na trzecim… Razem wyszłoby 2⁶⁴ − 1 ziaren, czyli około 1,8 · 10¹⁹ – liczba z 20 cyframi.'],
['potegi','Kartka o grubości 0,1 mm złożona na pół 42 razy miałaby grubość około 440 000 km – więcej niż odległość z Ziemi do Księżyca.'],
['potegi','Dlaczego a⁰ = 1? Bo 2³ : 2³ = 2⁰, a każda liczba (różna od zera) podzielona przez siebie daje 1.'],
['potegi','Liczba ujemna podniesiona do potęgi parzystej daje wynik dodatni: (−3)² = 9. Do nieparzystej – ujemny: (−3)³ = −27.'],
['potegi','Legenda głosi, że pitagorejczyk Hippasos, który odkrył, że √2 nie jest ułamkiem, został za to wyrzucony za burtę.'],
['potegi','Kwadrat liczby naturalnej może kończyć się tylko cyfrą 0, 1, 4, 5, 6 lub 9. Liczba 2 457 na pewno nie jest kwadratem.'],
['potegi','Światło w próżni pokonuje około 3 · 10⁸ m na sekundę – czyli 300 000 km w sekundę.'],
['potegi','Ziemia jest oddalona od Słońca średnio o około 1,5 · 10⁸ km.'],
['potegi','Na Ziemi żyje ponad 8 · 10⁹ ludzi – osiem miliardów.'],
['potegi','1 nanometr to 10⁻⁹ m, czyli miliardowa część metra.'],
['potegi','1³ + 2³ + 3³ = 36 = (1 + 2 + 3)². To działa dla dowolnej liczby kolejnych sześcianów od 1!'],
['potegi','3² + 4² = 5², a także 3³ + 4³ + 5³ = 6³ (27 + 64 + 125 = 216).'],
['potegi','√2 ≈ 1,414, a √3 ≈ 1,732. Te dwie liczby pojawiają się w przekątnej kwadratu i wysokości trójkąta równobocznego.'],
['potegi','Kartka A4 ma boki w stosunku około √2 : 1. Dzięki temu po złożeniu na pół (A5) ma dokładnie ten sam kształt.'],
['potegi','Arkusz papieru A0 ma pole 1 m². A1 to jego połowa, A2 – ćwiartka, a A4 to 1/16 m².'],
['potegi','Przedrostki w fizyce to potęgi 10: kilo = 10³, mega = 10⁶, giga = 10⁹, a mili = 10⁻³.'],
['potegi','Bakterie E. coli w dobrych warunkach mogą dzielić się mniej więcej co 20 minut – to przykład wzrostu wykładniczego.'],
['potegi','W notacji wykładniczej liczba przed potęgą 10 zawsze jest od 1 do 10: piszemy 3,2 · 10⁵, a nie 32 · 10⁴.'],
['potegi','√(a · b) = √a · √b, ale √(a + b) ≠ √a + √b. Sprawdź: √(9 + 16) = 5, a √9 + √16 = 7.'],
['potegi','Mnożąc potęgi, dodajesz wykładniki, bo zliczasz czynniki: 2³ · 2² to pięć dwójek pomnożonych przez siebie.'],
['potegi','Liczba 2¹⁰⁰ ma 31 cyfr.'],
['potegi','Kostka Rubika ma ponad 43 tryliony możliwych ustawień – to liczba z 20 cyframi.'],
/* procenty */
['procenty','Słowo „procent” pochodzi z łacińskiego per centum – „na sto”.'],
['procenty','Promil (‰) to jedna tysięczna, czyli 0,1%.'],
['procenty','50% to połowa, 25% – ćwiartka, 20% – piąta część, a 10% – dziesiąta część.'],
['procenty','Sztuczka: a% z b to tyle samo co b% z a. 8% z 25 jest trudne, ale 25% z 8 = 2!'],
['procenty','Obniżka o 50%, a potem podwyżka o 50% nie przywraca ceny: 100 → 50 → 75.'],
['procenty','Po spadku o 20% trzeba wzrostu aż o 25%, żeby wrócić do punktu wyjścia: 100 → 80 → 100.'],
['procenty','Gdy oprocentowanie rośnie z 4% do 5%, to wzrost o 1 punkt procentowy, ale o 25% w stosunku do poprzedniej wartości.'],
['procenty','Podstawowa stawka podatku VAT w Polsce to 23%.'],
['procenty','Od odsetek z lokat bankowych w Polsce płaci się 19% podatku.'],
['procenty','Reguła 72: podziel 72 przez roczne oprocentowanie, a dowiesz się, po ilu latach mniej więcej podwoją się oszczędności przy procencie składanym.'],
['procenty','Około 71% powierzchni Ziemi pokrywa woda.'],
['procenty','Ciało dorosłego człowieka w około 60% składa się z wody.'],
['procenty','Wzrost o 100% to podwojenie, a wzrost o 200% – potrojenie.'],
['procenty','10% z 10% to 1%. Procent z procentu szybko robi się bardzo mały.'],
['procenty','Dwóch rabatów nie dodaje się: rabat 20% i dodatkowe 10% to razem 28%, a nie 30%.'],
['procenty','W diagramie kołowym 1% to 3,6°, bo cały okrąg ma 360°.'],
['procenty','Żeby zamienić ułamek na procent, pomnóż go przez 100%: ⅜ = 0,375 = 37,5%.'],
['procenty','10% liczby obliczysz w pamięci, przesuwając przecinek o jedno miejsce w lewo. 10% z 470 = 47.'],
['procenty','5% to połowa z 10%, a 15% to 10% + 5%. Tak szybko policzysz napiwek albo rabat.'],
['procenty','Cena brutto to cena z podatkiem, a netto – bez podatku.'],
['procenty','Znak % powstał prawdopodobnie ze skrótu włoskiego zapisu „per cento”, który z czasem przybrał formę kreski z dwoma kółkami.'],
['procenty','Gdy wiesz, że 30% to 12, to 10% to 4, a 100% to 40. Zawsze możesz przejść przez 1% lub 10%.'],
['procenty','Inflacja na poziomie 5% oznacza, że za te same zakupy płacimy średnio o 5% więcej niż rok wcześniej.'],
['procenty','Prawdopodobieństwo też można podać w procentach: rzut monetą to 50% szans na orła.'],
/* wyrażenia */
['wyrazenia','Szybkie mnożenie przez 11: 23 · 11 = 253 – między cyfry wstaw ich sumę.'],
['wyrazenia','(a + b)² = a² + 2ab + b². Sprawdź: 11² = (10 + 1)² = 100 + 20 + 1 = 121.'],
['wyrazenia','a² − b² = (a − b)(a + b). Dlatego 21 · 19 = 20² − 1² = 399.'],
['wyrazenia','Literę x jako oznaczenie niewiadomej spopularyzował w XVII wieku Kartezjusz.'],
['wyrazenia','Mały Gauss podobno w kilka chwil dodał liczby od 1 do 100: 50 par po 101 daje 5050.'],
['wyrazenia','Sztuczka: pomyśl liczbę, dodaj 5, pomnóż przez 2, odejmij 10 i podziel przez 2. Zawsze wraca pomyślana liczba – sprawdź algebrą: (2(x + 5) − 10) : 2 = x.'],
['wyrazenia','Liczbę parzystą zapisujemy jako 2n, a nieparzystą jako 2n + 1. To klucz do wielu uzasadnień.'],
['wyrazenia','Iloczyn dwóch kolejnych liczb naturalnych jest zawsze parzysty – jedna z nich musi być parzysta.'],
['wyrazenia','Kwadrat każdej liczby nieparzystej daje resztę 1 przy dzieleniu przez 8: 3² = 9, 5² = 25, 7² = 49.'],
['wyrazenia','Wyrazy podobne to jak jabłka i gruszki: 3 jabłka + 2 jabłka = 5 jabłek, ale 3 jabłek i 2 gruszek nie połączysz w jedno.'],
['wyrazenia','Kolejne kwadraty różnią się o kolejne liczby nieparzyste: 1, 4, 9, 16, 25 – różnice 3, 5, 7, 9.'],
['wyrazenia','Liczby trójkątne (1, 3, 6, 10, 15…) to n(n + 1) : 2 – tyle kul ułożysz w trójkąt.'],
['wyrazenia','W ciągu Fibonacciego każda liczba to suma dwóch poprzednich: 1, 1, 2, 3, 5, 8, 13, 21… Liczby spiral w słoneczniku to często kolejne liczby tego ciągu.'],
['wyrazenia','Stosunek kolejnych liczb Fibonacciego zbliża się do złotej liczby ≈ 1,618.'],
['wyrazenia','Minus przed nawiasem zmienia znaki wszystkich wyrazów: −(a − b + c) = −a + b − c.'],
['wyrazenia','Gdy sprawdzasz, czy wyrażenia są równe, podstaw prostą liczbę, np. x = 1 albo x = 2. Jeśli wyniki się różnią, wyrażenia nie są równe.'],
['wyrazenia','(x + 3)² to nie x² + 9! Brakuje środkowego wyrazu 6x. To jeden z najczęstszych błędów na egzaminach.'],
['wyrazenia','Pole prostokąta o bokach (x + 2) i (x + 3) to x² + 5x + 6 – możesz to narysować jako 4 mniejsze prostokąty.'],
['wyrazenia','Wzór na obwód prostokąta 2(a + b) to wyrażenie algebraiczne – używasz algebry od dawna!'],
['wyrazenia','Suma trzech kolejnych liczb zawsze dzieli się przez 3: n + (n + 1) + (n + 2) = 3(n + 1).'],
/* równania */
['rownania','Słowo „algebra” pochodzi z arabskiego al-dżabr – z tytułu dzieła al-Chwarizmiego z IX wieku.'],
['rownania','Od nazwiska al-Chwarizmiego pochodzi też słowo „algorytm”.'],
['rownania','Równanie działa jak waga szalkowa: co robisz z jedną stroną, musisz zrobić z drugą, żeby utrzymać równowagę.'],
['rownania','Diofantosa z Aleksandrii nazywa się często „ojcem algebry”.'],
['rownania','Jedziesz 60 km/h tam i 40 km/h z powrotem tą samą trasą. Średnia prędkość to 48 km/h, a nie 50 – dłużej jedziesz wolniej.'],
['rownania','Skala 1 : 100 000 oznacza, że 1 cm na mapie to 1 km w terenie.'],
['rownania','Po błysku pioruna licz sekundy do grzmotu. 3 sekundy to około 1 km – dźwięk biegnie w powietrzu około 340 m/s.'],
['rownania','Prędkość w km/h zamienisz na m/s, dzieląc przez 3,6. 36 km/h = 10 m/s.'],
['rownania','Każde rozwiązanie równania warto sprawdzić, podstawiając je do treści zadania – to zajmuje pół minuty, a ratuje punkty.'],
['rownania','Równanie x + 1 = x + 2 nie ma rozwiązań, a x + 1 = 1 + x jest spełnione przez każdą liczbę.'],
['rownania','Wskazówki zegara pokrywają się 22 razy na dobę, a nie 24.'],
['rownania','Kij i piłka kosztują razem 1,10 zł, kij jest o 1 zł droższy. Piłka kosztuje 5 gr, a nie 10 gr – sprawdź równaniem!'],
['rownania','Wielkości wprost proporcjonalne mają stały iloraz (cena : liczba bułek), a odwrotnie proporcjonalne – stały iloczyn (prędkość · czas).'],
['rownania','Proporcja „na krzyż”: jeśli a/b = c/d, to a · d = b · c.'],
['rownania','W zadaniach o wieku pamiętaj: za 5 lat każdy będzie starszy o 5 lat, więc różnica wieku się nie zmienia.'],
['rownania','Równania kwadratowe umieli rozwiązywać już Babilończycy, prawie 4000 lat temu.'],
['rownania','Gdy w zadaniu jest „o 3 więcej” – dodajesz, „3 razy więcej” – mnożysz. To najczęstsze tłumaczenie słów na algebrę.'],
['rownania','W przepisie na 4 osoby z 200 g mąki dla 6 osób potrzeba 300 g – to proporcja wprost.'],
/* figury */
['figury','Liczba π jest niewymierna – jej rozwinięcie dziesiętne nigdy się nie kończy i nie powtarza.'],
['figury','Babilończycy znali trójki pitagorejskie ponad tysiąc lat przed Pitagorasem.'],
['figury','Archimedes oszacował, że π leży między 3 10/71 a 3 1/7.'],
['figury','Pszczoły budują plastry z sześciokątów: tak można wypełnić płaszczyznę bez dziur, zużywając najmniej wosku.'],
['figury','Suma kątów trójkąta to 180°: poprowadź przez wierzchołek prostą równoległą do podstawy, a trzy kąty ułożą się w kąt półpełny.'],
['figury','Cieśle sprawdzają kąt prosty miarką: odmierzają 60 cm i 80 cm – jeśli przekątna ma 100 cm, kąt jest prosty (trójka 3-4-5).'],
['figury','Ze wszystkich figur o tym samym obwodzie największe pole ma koło.'],
['figury','Dla każdego koła obwód podzielony przez średnicę daje π. Nieważne, czy to moneta, czy koło roweru.'],
['figury','Ludolph van Ceulen obliczył 35 cyfr π. Dlatego liczbę π nazywano dawniej ludolfiną.'],
['figury','Komputery obliczyły już ponad sto bilionów cyfr liczby π.'],
['figury','Tylko trzy wielokąty foremne pokrywają płaszczyznę bez dziur: trójkąt, kwadrat i sześciokąt.'],
['figury','Pizza o dwa razy większej średnicy ma cztery razy większe pole.'],
['figury','Przekątną ekranu podaje się w calach. 1 cal to 2,54 cm, więc ekran 15-calowy ma przekątną około 38 cm.'],
['figury','Elisha Loomis zebrał w książce 367 różnych dowodów twierdzenia Pitagorasa.'],
['figury','Jeden z dowodów twierdzenia Pitagorasa wymyślił James Garfield, późniejszy prezydent USA.'],
['figury','Trójkąt to jedyny wielokąt, który jest sztywny – dlatego mosty i dźwigi buduje się z trójkątów.'],
['figury','Znak STOP ma kształt ośmiokąta foremnego.'],
['figury','Wielokąt o n bokach ma n(n − 3) : 2 przekątnych. Sześciokąt ma ich 9.'],
['figury','Suma kątów wewnętrznych n-kąta to (n − 2) · 180°, bo da się go pociąć na n − 2 trójkąty.'],
['figury','Przekątna kwadratu o boku a ma długość a√2 – zawsze około 1,41 raza dłuższa niż bok.'],
['figury','Wysokość trójkąta równobocznego o boku a to a√3 : 2.'],
['figury','Kąt pełny ma 360°. Jedna z hipotez mówi, że Babilończycy wybrali 360, bo rok ma około 360 dni, a 360 dzieli się przez bardzo wiele liczb.'],
['figury','Pole trapezu to średnia podstaw razy wysokość – trapez można przerobić na prostokąt o boku (a + b) : 2.'],
['figury','Trójkąt o bokach 5, 12, 13 jest prostokątny, bo 25 + 144 = 169.'],
['figury','Z odcinków 2, 3 i 6 nie zbudujesz trójkąta: 2 + 3 < 6. Krótsze boki muszą razem być dłuższe niż najdłuższy.'],
/* bryły */
['bryly','Każdy wielościan wypukły spełnia wzór Eulera: wierzchołki − krawędzie + ściany = 2. Sześcian: 8 − 12 + 6 = 2.'],
['bryly','Istnieje tylko pięć wielościanów foremnych: czworościan, sześcian, ośmiościan, dwunastościan i dwudziestościan.'],
['bryly','Kula ma najmniejsze pole powierzchni ze wszystkich brył o tej samej objętości – dlatego krople wody są okrągłe.'],
['bryly','Klasyczna piłka nożna jest zszyta z 12 pięciokątów i 20 sześciokątów.'],
['bryly','Na kostce do gry suma liczb na przeciwległych ścianach zawsze wynosi 7.'],
['bryly','1 litr to 1 dm³, czyli sześcian o krawędzi 10 cm. 1 m³ to 1000 litrów.'],
['bryly','1 ml to 1 cm³ – kostka o krawędzi 1 cm.'],
['bryly','Litr wody waży około 1 kg.'],
['bryly','Piramida Cheopsa to ostrosłup prawidłowy czworokątny. Pierwotnie miała około 146 m wysokości.'],
['bryly','Ostrosłup mieści dokładnie ⅓ tego, co graniastosłup o tej samej podstawie i wysokości – można to sprawdzić, przelewając wodę.'],
['bryly','Sześcian o dwa razy dłuższej krawędzi ma 4 razy większe pole powierzchni i 8 razy większą objętość.'],
['bryly','Graniastosłup n-kątny ma 3n krawędzi, n + 2 ścian i 2n wierzchołków.'],
['bryly','Ostrosłup n-kątny ma 2n krawędzi, n + 1 ścian i n + 1 wierzchołków.'],
['bryly','Siatek sześcianu (sposobów rozłożenia go na płasko) jest dokładnie 11.'],
['bryly','Basen olimpijski ma 50 m długości i 25 m szerokości. Przy głębokości 2 m mieści 2500 m³, czyli 2,5 miliona litrów wody.'],
['bryly','Kryształki soli kuchennej mają kształt sześcianów – zobacz pod lupą.'],
['bryly','Objętość mówi, ile się zmieści w środku, a pole powierzchni – ile materiału potrzeba na zewnątrz.'],
['bryly','Pudełko na pizzę jest graniastosłupem czworokątnym, a namiot harcerski – często graniastosłupem trójkątnym.'],
['bryly','Sześcian ma 12 krawędzi, 8 wierzchołków i 6 ścian.'],
['bryly','Przelewając wodę z naczynia do naczynia, zmieniasz kształt, ale nie objętość – to klucz do wielu zadań.'],
/* dane */
['dane','Szansa na dwie szóstki przy rzucie dwiema kostkami to 1/36.'],
['dane','Gdy do 9 osób zarabiających po 4000 zł dołączy milioner, średnia poszybuje w górę, a mediana się nie zmieni. Dlatego mediana bywa uczciwsza.'],
['dane','Układ współrzędnych nazywamy kartezjańskim od René Descartes’a, po łacinie Cartesius.'],
['dane','Paradoks urodzin: w grupie 23 osób szansa, że dwie mają urodziny tego samego dnia, przekracza 50%.'],
['dane','Rzucając dwiema kostkami, najczęściej wypada suma 7 – można ją uzyskać na 6 sposobów z 36.'],
['dane','Szansa na trafienie „szóstki” w Lotto to 1 do 13 983 816.'],
['dane','Dominanta to wartość, która występuje najczęściej. W zbiorze 2, 3, 3, 5 dominanta to 3.'],
['dane','Florence Nightingale, słynna pielęgniarka, tworzyła diagramy, które przekonały rząd do poprawy warunków w szpitalach.'],
['dane','Wykres słupkowy i kołowy wymyślił William Playfair pod koniec XVIII wieku.'],
['dane','Moneta „nie pamięta” poprzednich rzutów. Po pięciu orłach szansa na orła dalej wynosi ½.'],
['dane','Prawdopodobieństwo zawsze jest liczbą od 0 (zdarzenie niemożliwe) do 1 (zdarzenie pewne).'],
['dane','W talii 52 kart są 4 asy, więc szansa na wylosowanie asa to 4/52 = 1/13.'],
['dane','Legenda mówi, że Kartezjusz wymyślił układ współrzędnych, obserwując muchę na suficie i opisując jej położenie dwiema liczbami.'],
['dane','Szerokość i długość geograficzna to współrzędne na kuli ziemskiej – działają jak układ współrzędnych.'],
['dane','Pola szachownicy mają współrzędne: litera to kolumna, cyfra to rząd, np. e4.'],
['dane','Gra w statki to ćwiczenie z układu współrzędnych: „B5 – trafiony!”.'],
['dane','Mediana dzieli uporządkowane dane na pół: połowa wyników jest nie większa, a połowa nie mniejsza od niej.'],
['dane','Średnią z dwóch grup liczy się z sum, a nie ze średnich – chyba że grupy są równej wielkości.'],
['dane','Rzucając monetą wiele razy, częstość orłów zbliża się do ½ – to prawo wielkich liczb.'],
['dane','Środek odcinka to średnia współrzędnych jego końców – osobno dla x i dla y.'],
['dane','Sondaż pyta tylko część ludzi (próbę), ale przy dobrym doborze próby można z niego wnioskować o całości.'],
['dane','Na diagramie zawsze najpierw czytaj opisy osi – połowa błędów bierze się z ich pominięcia.']
];

{
const U = [ // en, hr, cs
{ sub:'Component locations from the owner’s manual', q:'Search components', none:'No component matches. Try a shorter word.', lay:'Layers', st:['hidden','transparent','shown'], v:{p:'3D',t:'Top',l:'Port',r:'Starboard',s:'Stern'}, ex:'Separate layers', menu:'Menu', close:'Back to the 3D model', h0:'Choose a component', h1:'The red dot shows where it is. Click the dot for the picture.', open:'Click for the picture', nopic:'Click for details', loc:'Location', src:'Manual', fig:'fig.', page:'p.', kind:'Picture', k:{f:'Photo from the manual',p:'Product picture from the manual',d:'Drawing or plan from the manual'}, pos:'Dot position', posq:{d:'From the plan in the manual',t:'Approximate, from the manual’s text',b:'From the board layout in the wiring diagrams',m:'Same place as the component in the model',a:'Only the area is known, the exact place is not in the document',u:'Side confirmed on the boat, cabin from page 138 of the manual, spot on the hull is approximate',c:'Confirmed on the boat, exact spot is approximate'}, note:'Note', det:'Detail', all:'Whole figure', pv:'Previous', nx:'Next', x:'Close', nop:'The manual has no picture of this component. Its position comes from the text of the manual.', n:'on the picture: no.', wd:'Wiring diagram', wo:'Click for the diagram', doc:'Document', sh:'sheet', wb:'Wiring sheets', inm:'In the model', load:'Loading the sheet…', fail:'The sheet did not load. Close it and try again.', wn:'Wiring diagrams AZ66_011, 9 Sep 2015', noloc:'This sheet has no place on the boat.', kw:'Wiring sheet', zi:'Zoom in', zo:'Zoom out', z0:'Fit', locs:n=>n+' locations', noGL:'The 3D view needs WebGL, which is off in this browser. The menu and the pictures still work.',
 L:{fly:'Flybridge and hardtop',sup:'Cabin and windows',main:'Main deck',hull:'Hull',low:'Lower deck',eng:'Machinery and pumps',tank:'Tanks',under:'Underwater gear',ele:'Electrical boards'} },
{ sub:'Lokacije komponenti iz priručnika za vlasnika', q:'Traži komponentu', none:'Nema takve komponente. Pokušajte s kraćom riječi.', lay:'Slojevi', st:['skriveno','prozirno','vidljivo'], v:{p:'3D',t:'Odozgo',l:'Lijevi bok',r:'Desni bok',s:'Krma'}, ex:'Razdvoji slojeve', menu:'Izbornik', close:'Natrag na 3D model', h0:'Odaberite komponentu', h1:'Crvena točka pokazuje gdje se nalazi. Kliknite točku za sliku.', open:'Kliknite za sliku', nopic:'Kliknite za detalje', loc:'Lokacija', src:'Priručnik', fig:'sl.', page:'str.', kind:'Slika', k:{f:'Fotografija iz priručnika',p:'Slika proizvoda iz priručnika',d:'Crtež ili nacrt iz priručnika'}, pos:'Položaj točke', posq:{d:'Prema nacrtu u priručniku',t:'Približan, prema tekstu priručnika',b:'Prema tlocrtu ploča u elektro shemama',m:'Isto mjesto kao komponenta u modelu',a:'Poznat je samo prostor, točno mjesto nije u dokumentu',u:'Strana potvrđena na brodu, kabina prema str. 138 priručnika, mjesto na trupu je približno',c:'Potvrđeno na brodu, točno mjesto je približno'}, note:'Napomena', det:'Detalj', all:'Cijela slika', pv:'Prethodna', nx:'Sljedeća', x:'Zatvori', nop:'Priručnik nema sliku ove komponente. Položaj je određen prema tekstu priručnika.', n:'na slici: br.', wd:'Shema', wo:'Kliknite za shemu', doc:'Dokument', sh:'list', wb:'Listovi sheme', inm:'U modelu', load:'Učitavanje lista…', fail:'List se nije učitao. Zatvorite ga i pokušajte ponovno.', wn:'Elektro sheme AZ66_011, 9. 9. 2015.', noloc:'Ovaj list nema mjesto na brodu.', kw:'List elektro sheme', zi:'Povećaj', zo:'Smanji', z0:'Cijeli prikaz', locs:n=>'lokacija: '+n, noGL:'3D prikaz treba WebGL, koji je u ovom pregledniku isključen. Izbornik i slike i dalje rade.',
 L:{fly:'Flybridge i hardtop',sup:'Nadgrađe i prozori',main:'Glavna paluba',hull:'Trup',low:'Donja paluba',eng:'Strojevi i pumpe',tank:'Spremnici',under:'Podvodni dio',ele:'Električne ploče'} },
{ sub:'Umístění součástí podle příručky majitele', q:'Hledat součást', none:'Žádná součást neodpovídá. Zkuste kratší slovo.', lay:'Vrstvy', st:['skryto','průhledné','viditelné'], v:{p:'3D',t:'Shora',l:'Levobok',r:'Pravobok',s:'Záď'}, ex:'Oddělit vrstvy', menu:'Nabídka', close:'Zpět na 3D model', h0:'Vyberte součást', h1:'Červený bod ukazuje, kde se nachází. Kliknutím na bod zobrazíte obrázek.', open:'Klikněte pro obrázek', nopic:'Klikněte pro podrobnosti', loc:'Umístění', src:'Příručka', fig:'obr.', page:'str.', kind:'Obrázek', k:{f:'Fotografie z příručky',p:'Obrázek výrobku z příručky',d:'Nákres nebo plán z příručky'}, pos:'Poloha bodu', posq:{d:'Podle plánu v příručce',t:'Přibližná, podle textu příručky',b:'Podle rozmístění rozvaděčů v elektrických schématech',m:'Stejné místo jako součást v modelu',a:'Je znám jen prostor, přesné místo v dokumentu není',u:'Strana potvrzena na lodi, kajuta podle str. 138 příručky, místo na trupu je přibližné',c:'Potvrzeno na lodi, přesné místo je přibližné'}, note:'Poznámka', det:'Detail', all:'Celý obrázek', pv:'Předchozí', nx:'Další', x:'Zavřít', nop:'Příručka nemá obrázek této součásti. Poloha je určena podle textu příručky.', n:'na obrázku: č.', wd:'Schéma', wo:'Klikněte pro schéma', doc:'Dokument', sh:'list', wb:'Listy schématu', inm:'V modelu', load:'Načítání listu…', fail:'List se nenačetl. Zavřete jej a zkuste to znovu.', wn:'Elektrická schémata AZ66_011, 9. 9. 2015', noloc:'Tento list nemá místo na lodi.', kw:'List elektrického schématu', zi:'Zvětšit', zo:'Zmenšit', z0:'Celý pohled', locs:n=>'počet míst: '+n, noGL:'3D zobrazení potřebuje WebGL, který je v tomto prohlížeči vypnutý. Nabídka a obrázky dál fungují.',
 L:{fly:'Flybridge a hardtop',sup:'Nástavba a okna',main:'Hlavní paluba',hull:'Trup',low:'Spodní paluba',eng:'Stroje a čerpadla',tank:'Nádrže',under:'Podvodní část',ele:'Elektrické rozvaděče'} }];
[{cb:'Cables (schematic)',q:'Name, wire number or breaker',br:'Breaker or fuse',brs:'Fuse, relay or channel',sig:'Signal',wi:'Wire',pa:'Path',vo:'Voltage',ci:'Circuit',sch:'Lines show what feeds what. They are not the real cable route.',scl:'Schematic line, not the real route',ns:'not shown on the diagram',shs:'Wiring sheets',co:'Click for the circuit',wsh:'Whole sheet',cut:'Circuit on sheet'},{cb:'Vodovi (shematski)',q:'Naziv, broj vodiča ili osigurač',br:'Prekidač ili osigurač',brs:'Osigurač, relej ili kanal',sig:'Signal',wi:'Vodič',pa:'Put',vo:'Napon',ci:'Strujni krug',sch:'Linije pokazuju što se odakle napaja. To nije stvarna trasa kabela.',scl:'Shematska linija, ne stvarna trasa',ns:'nije naveden na shemi',shs:'Listovi sheme',co:'Kliknite za strujni krug',wsh:'Cijeli list',cut:'Krug na listu'},{cb:'Vedení (schematicky)',q:'Název, číslo vodiče nebo jistič',br:'Jistič nebo pojistka',brs:'Pojistka, relé nebo kanál',sig:'Signál',wi:'Vodič',pa:'Cesta',vo:'Napětí',ci:'Elektrický obvod',sch:'Čáry ukazují, co se odkud napájí. Není to skutečná trasa kabelu.',scl:'Schematická čára, ne skutečná trasa',ns:'ve schématu neuveden',shs:'Listy schématu',co:'Klikněte pro obvod',wsh:'Celý list',cut:'Obvod na listu'}].forEach((x, n) => { U[n].L.cab = x.cb; Object.assign(U[n], x); });
[{tabs:{m:'Components',k:'Circuits',f:'Fault',o:'Switch off'},ft:"Find a fault",fi:"Mark what does not work. Also mark similar things that do work: they rule causes out.",fq:"What does not work?",bad:"Not working",ok:"Working",dk:"Do not know",nxt:"Try next: does this work?",sus:"Check in this order",one1:"One place explains it all",cl:"Ruled out",res:"Start again",none0:"One single cause does not explain these answers. There may be two faults, or one answer is wrong. These places explain the most:",cov:"explains",of:"of",cmd:"The command could also be the cause",warn:"Switch the supply off and check that it is off before you touch a conductor. Leave 230 V to a qualified person.",alt:"has a second supply",sch2:"Orange: suspect. Green: ruled out.",c_p:"Check the fuse or breaker. Voltage must also be present after it, on wire",c_p0:"Check the fuse or breaker.",c_r:"Check that the relay pulls in.",c_c:"Check this channel in the Raymarine monitoring.",c_w:"Check this wire and its terminals",c_s:"Check that the switch is on.",c_a:"Check that a source is connected and selected.",c_l:"Check the connectors, the negative and the device itself.",lnm:"The device and its connection",ot:"What if I switch it off?",oi:"Tap a switch, fuse or breaker. The list shows what loses power.",msw:"main switch",osl:"Coloured: still live.",oall:"Switch all main battery switches off",lo:"Without power",li:"Still live",nolost:"Nothing loses power with this choice.",ob:"Main switches",o230:"230 V does not depend on the battery switches. It stays live while shore power or the genset is on.",none1:"These loads share no line. Check each one on its own:",own:"The line up to the point you switch off stays live. This follows the diagram only. Always measure before you work.",offc:"OFF",osch:"Grey: without power.",fbtn:"Find the fault",sheet:"Sheet",more:"Show all",fs:"Fuse or breaker",pic:"Click for the sheet",nr:"Mark the first thing that does not work.",srch:"Name or wire number",par:"Battery parallel is taken as off."},
{tabs:{m:'Komponente',k:'Krugovi',f:'Kvar',o:'Isključi'},ft:"Traženje kvara",fi:"Označite što ne radi. Označite i slične stvari koje rade: tako se isključuju uzroci.",fq:"Što ne radi?",bad:"Ne radi",ok:"Radi",dk:"Ne znam",nxt:"Sljedeće provjerite radi li ovo:",sus:"Provjerite ovim redom",one1:"Jedno mjesto objašnjava sve",cl:"Isključeno kao uzrok",res:"Ispočetka",none0:"Jedan uzrok ne objašnjava ove odgovore. Možda su dva kvara ili je jedan odgovor pogrešan. Najviše objašnjavaju ova mjesta:",cov:"objašnjava",of:"od",cmd:"Uzrok može biti i u komandi",warn:"Prije dodirivanja vodiča isključite napajanje i provjerite da napona nema. 230 V prepustite stručnoj osobi.",alt:"ima drugo napajanje",sch2:"Narančasto: sumnjivo. Zeleno: isključeno kao uzrok.",c_p:"Provjerite osigurač ili prekidač. Napon mora biti i iza njega, na vodiču",c_p0:"Provjerite osigurač ili prekidač.",c_r:"Provjerite uključuje li relej.",c_c:"Provjerite ovaj kanal u nadzoru Raymarine.",c_w:"Provjerite ovaj vodič i njegove stezaljke",c_s:"Provjerite je li sklopka uključena.",c_a:"Provjerite je li izvor priključen i odabran.",c_l:"Provjerite spojeve, minus i sam uređaj.",lnm:"Uređaj i njegov priključak",ot:"Što ako ovo isključim?",oi:"Dodirnite sklopku, osigurač ili prekidač. Popis pokazuje što ostaje bez napona.",msw:"glavna sklopka",osl:"U boji: pod naponom.",oall:"Isključi sve glavne sklopke akumulatora",lo:"Bez napona",li:"Pod naponom",nolost:"S ovim odabirom ništa ne ostaje bez napona.",ob:"Glavne sklopke",o230:"230 V ne ovisi o sklopkama akumulatora. Ostaje pod naponom dok je priključeno kopno ili radi generator.",none1:"Ova trošila nemaju zajednički vod. Provjerite svako posebno:",own:"Vod do isključenog mjesta ostaje pod naponom. Prikaz slijedi samo shemu. Prije rada uvijek izmjerite napon.",offc:"ISKLJ.",osch:"Sivo: bez napona.",fbtn:"Traži kvar",sheet:"List",more:"Prikaži sve",fs:"Osigurač ili prekidač",pic:"Kliknite za list",nr:"Označite prvu stvar koja ne radi.",srch:"Naziv ili broj vodiča",par:"Paralelni spoj akumulatora uzet je kao isključen."},
{tabs:{m:'Součásti',k:'Obvody',f:'Porucha',o:'Vypnout'},ft:"Hledání poruchy",fi:"Označte, co nefunguje. Označte i podobné věci, které fungují: tím se příčiny vylučují.",fq:"Co nefunguje?",bad:"Nefunguje",ok:"Funguje",dk:"Nevím",nxt:"Dále vyzkoušejte, zda funguje:",sus:"Kontrolujte v tomto pořadí",one1:"Jedno místo vysvětluje vše",cl:"Vyloučeno",res:"Znovu",none0:"Jedna příčina tyto odpovědi nevysvětluje. Mohou být dvě poruchy nebo je jedna odpověď chybná. Nejvíce vysvětlují tato místa:",cov:"vysvětluje",of:"z",cmd:"Příčina může být i v ovládání",warn:"Než se dotknete vodiče, vypněte napájení a ověřte, že napětí není. 230 V přenechte kvalifikované osobě.",alt:"má druhé napájení",sch2:"Oranžová: podezřelé. Zelená: vyloučeno.",c_p:"Zkontrolujte pojistku nebo jistič. Napětí musí být i za ním, na vodiči",c_p0:"Zkontrolujte pojistku nebo jistič.",c_r:"Zkontrolujte, zda relé sepne.",c_c:"Zkontrolujte tento kanál v monitoringu Raymarine.",c_w:"Zkontrolujte tento vodič a jeho svorky",c_s:"Zkontrolujte, zda je odpojovač zapnutý.",c_a:"Zkontrolujte, zda je zdroj připojen a zvolen.",c_l:"Zkontrolujte spoje, minus a samotné zařízení.",lnm:"Zařízení a jeho připojení",ot:"Co když to vypnu?",oi:"Klepněte na odpojovač, pojistku nebo jistič. Seznam ukáže, co zůstane bez napětí.",msw:"hlavní odpojovač",osl:"Barevně: pod napětím.",oall:"Vypnout všechny hlavní odpojovače baterií",lo:"Bez napětí",li:"Pod napětím",nolost:"Při této volbě nic nezůstane bez napětí.",ob:"Hlavní odpojovače",o230:"230 V nezávisí na odpojovačích baterií. Zůstává pod napětím, dokud je připojen břeh nebo běží generátor.",none1:"Tyto spotřebiče nemají společné vedení. Zkontrolujte každý zvlášť:",own:"Vedení k vypnutému místu zůstává pod napětím. Zobrazení vychází jen ze schématu. Před prací vždy změřte napětí.",offc:"VYP.",osch:"Šedá: bez napětí.",fbtn:"Hledat poruchu",sheet:"List",more:"Zobrazit vše",fs:"Pojistka nebo jistič",pic:"Klikněte pro list",nr:"Označte první věc, která nefunguje.",srch:"Název nebo číslo vodiče",par:"Paralelní spojení baterií se bere jako vypnuté."}].forEach((x, n) => Object.assign(U[n], x));
[{tabs:{m:'Components',k:'Circuits',p:'Pipes',f:'Fault',o:'Switch off',s:'Service'},M:{fu:'Fuel',fw:'Fresh water',hw:'Hot water',gw:'Gray water',bw:'Black water',bi:'Bilge',se:'Sea water',cw:'Chilled water'},cabn:"Cables and pipes",schP:"Lines show the direction of flow from the manual. They are not the real pipe route.",med:"Medium",nopath:"The manual does not state the route.",pip:"Pipes",mai:"Maintenance",qs:"Search tasks",mst:"Maintenance",S0:"Regular",S1:"Trips",S2:"Winter",S3:"Spring",si:"Tap a task to see where it is. Tick it when it is done.",sm:"The ticks are kept only in this browser.",dn:"Done",due:"Due",clr:"Clear the ticks on this list",sure:"Tap again to clear",src2:"From the owner’s manual. The makers’ manuals for each device come first.",nopl:"The manual does not give a place for this task.",dal:"Mark as done",cp:"Click for the picture",nxd:"Next"},
{tabs:{m:'Komponente',k:'Krugovi',p:'Cijevi',f:'Kvar',o:'Isključi',s:'Održavanje'},M:{fu:'Gorivo',fw:'Slatka voda',hw:'Topla voda',gw:'Sive vode',bw:'Crne vode',bi:'Kaljuža',se:'Morska voda',cw:'Hlađena voda'},cabn:"Vodovi i cijevi",schP:"Linije pokazuju smjer toka prema priručniku. To nije stvarna trasa cijevi.",med:"Medij",nopath:"Priručnik ne navodi put.",pip:"Cijevi",mai:"Održavanje",qs:"Traži zadatak",mst:"Održavanje",S0:"Redovno",S1:"Plovidba",S2:"Zima",S3:"Proljeće",si:"Dodirnite zadatak da vidite gdje se nalazi. Označite ga kad je gotov.",sm:"Oznake se pamte samo u ovom pregledniku.",dn:"Obavljeno",due:"Dospjelo",clr:"Poništi oznake na ovom popisu",sure:"Dodirnite još jednom za poništavanje",src2:"Iz priručnika za vlasnika. Priručnici proizvođača pojedinih uređaja imaju prednost.",nopl:"Priručnik za ovaj zadatak ne navodi mjesto.",dal:"Označi kao obavljeno",cp:"Kliknite za sliku",nxd:"Sljedeće"},
{tabs:{m:'Součásti',k:'Obvody',p:'Potrubí',f:'Porucha',o:'Vypnout',s:'Údržba'},M:{fu:'Palivo',fw:'Sladká voda',hw:'Teplá voda',gw:'Šedá voda',bw:'Černá voda',bi:'Drenáž',se:'Mořská voda',cw:'Chlazená voda'},cabn:"Vedení a potrubí",schP:"Čáry ukazují směr toku podle příručky. Není to skutečná trasa potrubí.",med:"Médium",nopath:"Příručka trasu neuvádí.",pip:"Potrubí",mai:"Údržba",qs:"Hledat úkol",mst:"Údržba",S0:"Pravidelně",S1:"Plavba",S2:"Zima",S3:"Jaro",si:"Klepněte na úkol a uvidíte, kde se nachází. Hotový úkol označte.",sm:"Označení se ukládá jen v tomto prohlížeči.",dn:"Hotovo",due:"K provedení",clr:"Zrušit označení v tomto seznamu",sure:"Klepněte znovu pro zrušení",src2:"Z příručky majitele. Příručky výrobců jednotlivých zařízení mají přednost.",nopl:"Příručka u tohoto úkolu neuvádí místo.",dal:"Označit jako hotové",cp:"Klikněte pro obrázek",nxd:"Další"}].forEach((x, n) => { Object.assign(U[n], x); U[n].L.cab = x.cabn; });
Object.assign(U[0], { phk: 'Photo from this boat', man: 'Manual', sk: '3D sketch', skk: 'Sketch from the 3D model, not a photo' }); Object.assign(U[0].posq, { s: 'Read from the photo, confirm the side on the boat', n: 'The cabinet is not confirmed yet, so there is no dot' });
Object.assign(U[1], { phk: 'Fotografija s ovog broda', man: 'Priručnik', sk: '3D skica', skk: 'Skica iz 3D modela, nije fotografija' }); Object.assign(U[1].posq, { s: 'Prema fotografiji, stranu potvrdite na brodu', n: 'Ormarić još nije potvrđen, zato nema točke' });
Object.assign(U[2], { phk: 'Fotografie z této lodi', man: 'Příručka', sk: '3D skica', skk: 'Skica z 3D modelu, není to fotografie' }); Object.assign(U[2].posq, { s: 'Podle fotografie, stranu ověřte na lodi', n: 'Skříňka zatím není potvrzena, proto chybí bod' });
['Drawing: wiring sheet','Crtež: list elektro sheme','Výkres: list elektrického schématu'].forEach((x, n) => { U[n].sb = x; });
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const store = { get(k) { try { return localStorage.getItem('az66-' + k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('az66-' + k, v); } catch (e) {} } };
const img = k => (window.IMG && window.IMG[k]) || 'img/' + k + '.jpg';
const D = window.DATA, items = [], byId = {};
D.S.forEach((s, a) => s.c.forEach((h, b) => h.s.forEach((u, c) => u.i.forEach(i => { i.path = [a, b, c]; items.push(i); byId[i.id] = i; }))));
const byPage = {}, linked = {}; items.forEach(i => { if (i.e) byPage[i.e] = i; (i.w || []).forEach(p => (linked[p] = linked[p] || []).push(i)); });
let lg = store.get('lang'); lg = lg === '0' || lg === '2' ? +lg : 1;
let sel = null, group = null, openS = new Set(['3']), openC = '3-0', shown = items, whole = false;
const t = () => U[lg];

// ---------- menu
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const VC = { 24: '#ffc53d', 230: '#c7a2ff', 12: '#6fe0a0', S: '#ffffff', sus: '#ff9a1f', clr: '#63d69a', off: '#a9b6ba', fu: '#f2a23a', fw: '#5ec8ff', hw: '#ffb199', gw: '#c3ced1', bw: '#c79a66', bi: '#8fe0b0', se: '#3fd9c8', cw: '#b9a5ff' }, tl = v => Array.isArray(v) ? v[lg] : v, isC = i => !!(i && i.x);
const wires = i => [...new Set(i.ow.map(w => w.replace(/^(\d{4})[LNG].*/, '$1')))].reduce((s, w, n, a) => n > 5 ? (n === 6 ? s + ' …' : s) : s + (n ? ', ' : '') + w, '');
const row = i => i.pp ? `<button class="it cc" data-i="${i.id}" aria-current="${sel === i}"><em style="--v:${VC[i.v]}"></em><span>${esc(i.t[lg])}<small>${esc(i.rf)} · ${t().page} ${i.pg}</small></span></button>` : i.x ? `<button class="it cc" data-i="${i.id}" aria-current="${sel === i}"><em style="--v:${VC[i.v]}"></em><span>${esc(i.t[lg])}<small>${esc([i.b, wires(i)].filter(Boolean).join(' · '))}</small></span></button>` : `<button class="it" data-i="${i.id}" aria-current="${sel === i}"><em>${esc(i.n)}</em><span>${esc(i.t[lg])}<small>${i.e ? esc(i.c0) + (i.l[lg] ? ' · ' : '') : ''}${esc(i.l[lg])}</small></span></button>`;
let mode = 'm', foc = null, oTab = 0; const bad = [], good = [], skip = new Set(), off = new Set(), E = D.E, CI = items.filter(i => i.el && !i.h);
const iS = D.S.findIndex(s => s.k === 'S'), iP = D.S.findIndex(s => s.k === 'P'), tabOf = k => 'SW'.includes(D.S[k].k) ? 'k' : D.S[k].k === 'P' ? 'p' : 'm', tool = () => mode === 'f' || mode === 'o' || mode === 's';
const eName = (k, i) => k === 'L' ? (i ? i.t[lg] + ': ' : '') + t().lnm.toLowerCase() : E[k].t ? E[k].t[lg] : [E[k].b, E[k].w.length > 34 ? E[k].w.split(', ').slice(0, 3).join(', ') + ' …' : E[k].w].filter(Boolean).join(' · ');
const eNode = k => E[k].n === 'L' ? '' : D.N[E[k].n].t[lg];
// ---------- fault finder: one cause must lie on every path that failed and on no path that works
function fault() {
  const clr = new Set(good.flatMap(i => i.el.filter(k => k !== 'L'))); if (!bad.length) return { sus: [], clr, any: [], single: true };
  const all = bad[0].el.filter(k => bad.every(b => k === 'L' ? bad.length === 1 : b.el.includes(k))), sus = all.filter(k => !clr.has(k)); let any = [];
  if (!sus.length) { const n = {}; bad.forEach(b => b.el.forEach(k => { if (k !== 'L' && !clr.has(k)) (n[k] = n[k] || []).push(b); })); any = Object.entries(n).filter(x => x[1].length > 1).sort((a, b) => b[1].length - a[1].length).slice(0, 6); bad.forEach(b => { if (!any.some(a => a[1].includes(b))) b.el.filter(k => k === 'L' || !clr.has(k)).forEach(k => any.push([k, [b]])); }); }
  const S = new Set(sus); let nx = null, best = 1e9;
  if (sus.length > 1) CI.forEach(c => { if (!c.z || skip.has(c) || bad.includes(c) || good.includes(c)) return; const k = c.el.filter(x => x !== 'L' && S.has(x)).length; if (!k || k === sus.length) return; const v = Math.max(sus.length - k, k) + (c.v !== bad[0].v ? .3 : 0) + c.el.length * .001; if (v < best) { best = v; nx = c; } });
  return { sus, clr, any, nx, single: sus.length > 0 };
}
const lostE = k => off.has(k) || (k !== 'L' && !!E[k].a && E[k].a.every(a => a.some(lostE))), lost = i => i.el.some(k => k !== 'L' && lostE(k));
const howto = k => { const u = t(); if (k === 'L') return u.c_l; const e = E[k], o = []; if (e.k === 'sw') return u.c_s; if (e.k === 'src') return u.c_a; if (/FU|QF/.test(e.b)) o.push(e.w ? u.c_p + ' ' + e.w.split(', ')[0] + '.' : u.c_p0); if (/K[AL]\d/.test(e.b)) o.push(u.c_r); if (/CCM/.test(e.b)) o.push(u.c_c); return o.join(' ') || u.c_w + '.'; };
const act = (i, a) => `<button class="mk ${a}" data-${a}="${i.id}" aria-label="${esc(t()[a === 'b' ? 'bad' : 'ok'] + ': ' + i.t[lg])}">${esc(t()[a === 'b' ? 'bad' : 'ok'])}</button>`;
const crow = (i, x) => `<div class="cr"><button class="nm" data-i="${i.id}">${esc(i.t[lg])}<small>${esc([i.b, wires(i)].filter(Boolean).join(' · '))}</small></button>${x}</div>`;
const chIdx = i => D.S[i.path[0]].c[i.path[1]];
const byCh = (L, f) => { let last = '', h = ''; L.forEach(i => { const c = chIdx(i); if (c !== last) { last = c; h += `<h4>${esc(c.t[lg])}</h4>`; } h += f(i); }); return h; };
const erow = (k, n, extra, i) => { const e = k === 'L' ? null : E[k]; return `<li class="${foc === k ? 'on' : ''}"><button data-e="${k}"><b>${n}</b><span>${esc(eName(k, i))}<small>${e ? esc(eNode(k)) : ''}${extra ? (e && eNode(k) ? ' · ' : '') + esc(extra) : ''}</small><em>${esc(howto(k))}</em></span></button><button class="sh" data-sheet="${e ? e.g : (i || bad[0]).c[0]}">${esc(byPage[e ? e.g : (i || bad[0]).c[0]].c0)}</button></li>`; };
function toolF(q) {
  const u = t(), R = fault(); let h = `<section class="tl"><h3>${u.ft}</h3>`;
  if (q || !bad.length) { h += `<p>${q ? '' : u.fi}</p>`; }
  if (q) { const f = CI.filter(i => q.split(/\s+/).every(w => norm(i.t.join(' ') + ' ' + i.b + ' ' + i.ow.join(' ') + ' ' + chIdx(i).t.join(' ')).includes(w))); return h + (byCh(f, i => crow(i, act(i, 'b') + act(i, 'g'))) || `<p>${u.none}</p>`) + '</section>'; }
  if (bad.length || good.length) h += `<div class="ans">${[...bad.map(i => [i, 'b']), ...good.map(i => [i, 'g'])].map(([i, a]) => `<button class="tag ${a}" data-rm="${i.id}"><span>${a === 'b' ? u.bad : u.ok}</span>${esc(i.t[lg])} ×</button>`).join('')}<button class="lnk" data-res="1">${u.res}</button></div>`;
  if (!bad.length) { const g = CI.filter(i => i.v !== 'S' || i.q !== 'b'); return h + `<p><b>${u.nr}</b></p>` + byCh(CI, i => crow(i, act(i, 'b'))) + '</section>'; }
  if (R.single && R.nx) h += `<div class="nx"><p>${u.nxt}</p><b>${esc(R.nx.t[lg])}</b><small>${esc(chIdx(R.nx).t[lg])}</small><div><button class="mk g" data-g="${R.nx.id}">${u.ok}</button><button class="mk b" data-b="${R.nx.id}">${u.bad}</button><button class="mk" data-skip="${R.nx.id}">${u.dk}</button></div></div>`;
  if (R.single) { const one = R.sus.length === 1; h += `<h4>${one ? u.one1 : u.sus}</h4><ol class="el">${R.sus.map((k, n) => erow(k, n + 1, '', bad[0])).join('')}</ol>`; }
  else if (R.any.every(a => a[1].length === 1)) h += `<p class="w">${u.none1}</p>` + bad.map(b => `<h4>${esc(b.t[lg])}</h4><ol class="el">${b.el.filter(k => k === 'L' || !R.clr.has(k)).map((k, n) => erow(k, n + 1, '', b)).join('')}</ol>`).join('');
  else h += `<p class="w">${u.none0}</p><ol class="el">${R.any.map(([k, b], n) => erow(k, n + 1, `${u.cov} ${b.length} ${u.of} ${bad.length}`, b[0])).join('')}</ol>`;
  const rc = [...new Set(bad.flatMap(i => i.rc || []))].map(k => byId[k]); if (rc.length) h += `<h4>${u.cmd}</h4>` + rc.map(i => crow(i, act(i, 'b') + act(i, 'g'))).join('');
  bad.concat(good).forEach(i => { if (i.al) h += `<p class="w">${esc(i.t[lg])}: ${u.alt}. ${esc(i.al.map(k => byId[k].t[lg]).join('; '))}</p>`; });
  h += `<p class="w">${u.warn}</p>`; const C = bad.flatMap(b => b.el).filter((k, n, a) => R.clr.has(k) && a.indexOf(k) === n); if (C.length) h += `<details><summary>${u.cl} (${C.length})</summary><ul>${C.map(k => `<li>${esc(eName(k))}</li>`).join('')}</ul></details>`;
  return h + '</section>';
}
const PROT = Object.keys(E).filter(k => E[k].k === 'e' && /^(FU|QF)/.test(E[k].b)), SWS = Object.keys(E).filter(k => E[k].k === 'sw');
const ORD = ['BH', 'BS', 'DC1', 'DC2', 'DC3', 'DC4', 'DC4T', 'DC5', 'QLIT', 'QGEN', 'BB', 'QSHO', 'DIF', 'AC1', 'AC2'];
let openB = null;
const useOf = {}; CI.forEach(i => i.el.forEach(k => { if (k !== 'L') (useOf[k] = useOf[k] || []).push(i); }));
const orow = k => { const L = useOf[k] || [], e = E[k]; return `<button class="ow" data-off="${k}" aria-pressed="${off.has(k)}"><i></i><span>${esc(e.t ? e.t[lg] : e.b)}<small>${esc(e.t ? eNode(k) : L.length === 1 ? L[0].t[lg] : (e.w.split(', ').slice(0, 3).join(', ') + (L.length ? ' · ' + L.length : '')))}</small></span></button>`; };
function toolO(q) {
  const u = t(); let h = `<section class="tl"><h3>${u.ot}</h3>`, P = PROT.filter(k => ORD.includes(E[k].n));
  if (q) { const f = [...SWS, ...P].filter(k => q.split(/\s+/).every(w => norm(eName(k) + ' ' + (E[k].t || []).join(' ') + ' ' + eNode(k) + ' ' + (useOf[k] || []).slice(0, 3).map(i => i.t.join(' ')).join(' ')).includes(w))); return h + (f.map(orow).join('') || `<p>${u.none}</p>`) + '</section>'; }
  if (!off.size) h += `<p>${u.oi}</p>`;
  else {
    const V = CI.filter(i => !i.u), A = V.filter(lost), Z = V.filter(i => !lost(i)), Zd = Z.filter(i => i.v !== 230), L = oTab ? Zd : A;
    h += `<div class="ans">${[...off].map(k => `<button class="tag o" data-off="${k}"><span>${u.offc}</span>${esc(E[k].t ? E[k].t[lg] : E[k].b + ' · ' + E[k].w.split(', ')[0])} ×</button>`).join('')}<button class="lnk" data-res="1">${u.res}</button></div><div class="tb" role="group"><button data-ot="0" aria-pressed="${!oTab}">${u.lo} <b>${A.length}</b></button><button data-ot="1" aria-pressed="${!!oTab}">${u.li} <b>${Z.length}</b></button></div>`;
    h += `<p class="w">${u.own} ${u.par}</p>`; if (oTab) h += `<p class="w">${Z.some(i => i.v === 230) ? u.o230 : ''}</p>`;
    h += byCh(L, i => crow(i, (!oTab && i.al && i.al.some(k => !lost(byId[k])) ? `<small class="al">${u.alt}</small>` : ''))) || `<p>${u.nolost}</p>`;
    h += '<hr>';
  }
  h += `<h4>${u.ob}</h4>` + (SWS.every(k => off.has(k)) ? '' : `<button class="mk all" data-all="1">${u.oall}</button>`) + SWS.map(orow).join('');
  ORD.forEach(n => { const L = P.filter(k => E[k].n === n); if (!L.length) return; const o = openB === n; h += `<button class="ch" data-bd="${n}" aria-expanded="${o}"><div>${esc(D.N[n].t[lg])}<small>${u.fs}</small></div><i>${L.length}</i></button>` + (o ? L.map(orow).join('') : ''); });
  return h + '</section>';
}
let sTab = 0, sure = false, done = {}; try { done = JSON.parse(store.get('done') || '{}') || {}; } catch (e) { done = {}; }
const TK = D.M.t, GR = D.M.g, tById = {}; TK.forEach(x => { tById[x.id] = x; x.k.forEach(k => (byId[k].mt = byId[k].mt || []).push(x)); });
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), dfmt = s => new Date(s + 'T12:00').toLocaleDateString(['en-GB', 'hr-HR', 'cs-CZ'][lg], { day: 'numeric', month: 'numeric', year: 'numeric' });
const nextD = x => { const v = GR[x.g].i, d = done[x.id]; if (!v || !d) return ''; const e = new Date(d + 'T12:00'), n = parseInt(v); if (v.endsWith('m')) { const day = e.getDate(); e.setMonth(e.getMonth() + n); if (e.getDate() !== day) e.setDate(0); } else e.setDate(e.getDate() + n); return iso(e); };
// ---------- shared service log, kept in Supabase. The key below is the public one: what it may do is set by the access rules in the database
const SB = { url: 'https://kvcflzkhbzyzsjnnzhjv.supabase.co', key: 'sb_publishable_QNskMiMnCru38JLxGNg79g_yutaxvfW', here: !/claude/.test(location.hostname), web: 'https://kiki5100.github.io/maison/' };
const SU = [
 { log: 'Service log', log1: 'Log', add: 'Add an entry', none: 'No entries yet.', inn: 'Sign in', out: 'Sign out', need: 'Sign in to see and add service entries.', as: 'Signed in', date: 'Date', type: 'Type', ty: ['Check', 'Service', 'Replacement', 'Repair'], comp: 'Component', hrs: 'Engine hours', hrs0: 'optional, for example 512', part: 'Part or number', part0: 'optional, for example 2020', txt: 'What was done', ph: 'Add a photo', ph2: 'Change the photo', save: 'Save', can: 'Cancel', del: 'Delete', sure: 'Tap again to delete', miss: 'Write what was done.', future: 'The date cannot be in the future.', saved: 'Saved', gone: 'Deleted', roles: [['Owner', 'Sees, adds and deletes everything'], ['Mechanic', 'Adds services and repairs, deletes own entries'], ['Boat keeper', 'Adds checks and ticks tasks, deletes own entries']], fc: 'Search, for example filter or pump', fj: 'Search the log', nf: 'No component matches. Try a shorter word.', res: n => `${n} components`, chg: 'Change', nj: 'No entry matches.', all: 'All entries', h: 'h', by: 'by', open: 'Show on the model', pick: 'Choose a component', big: 'The photo could not be read.' },
 { log: 'Dnevnik servisa', log1: 'Dnevnik', add: 'Upiši servis', none: 'Još nema upisa.', inn: 'Prijava', out: 'Odjava', need: 'Prijavite se da vidite i upišete servise.', as: 'Prijavljeni ste', date: 'Datum', type: 'Vrsta', ty: ['Pregled', 'Servis', 'Zamjena', 'Popravak'], comp: 'Komponenta', hrs: 'Radni sati', hrs0: 'po želji, npr. 512', part: 'Dio ili broj', part0: 'po želji, npr. 2020', txt: 'Što je napravljeno', ph: 'Dodaj fotografiju', ph2: 'Promijeni fotografiju', save: 'Spremi', can: 'Odustani', del: 'Izbriši', sure: 'Dodirnite još jednom', miss: 'Upišite što je napravljeno.', future: 'Datum ne može biti u budućnosti.', saved: 'Spremljeno', gone: 'Izbrisano', roles: [['Vlasnik', 'Vidi, upisuje i briše sve'], ['Mehaničar', 'Upisuje servise i popravke, briše svoje upise'], ['Čuvar broda', 'Upisuje preglede i označava zadatke, briše svoje upise']], fc: 'Traži, npr. filtar ili pumpa', fj: 'Traži u dnevniku', nf: 'Nema takve komponente. Pokušajte s kraćom riječi.', res: n => `Komponente: ${n}`, chg: 'Promijeni', nj: 'Nema takvog upisa.', all: 'Svi upisi', h: 'h', by: 'upisao', open: 'Prikaži na modelu', pick: 'Odaberite komponentu', big: 'Fotografija se ne može učitati.' },
 { log: 'Servisní deník', log1: 'Deník', add: 'Zapsat servis', none: 'Zatím žádné zápisy.', inn: 'Přihlásit', out: 'Odhlásit', need: 'Přihlaste se, abyste viděli a zapisovali servisy.', as: 'Přihlášen', date: 'Datum', type: 'Typ', ty: ['Kontrola', 'Servis', 'Výměna', 'Oprava'], comp: 'Součást', hrs: 'Provozní hodiny', hrs0: 'volitelné, např. 512', part: 'Díl nebo číslo', part0: 'volitelné, např. 2020', txt: 'Co bylo provedeno', ph: 'Přidat fotografii', ph2: 'Změnit fotografii', save: 'Uložit', can: 'Zrušit', del: 'Smazat', sure: 'Klepněte znovu', miss: 'Napište, co bylo provedeno.', future: 'Datum nemůže být v budoucnosti.', saved: 'Uloženo', gone: 'Smazáno', roles: [['Majitel', 'Vidí, zapisuje a maže vše'], ['Mechanik', 'Zapisuje servisy a opravy, maže své zápisy'], ['Správce lodi', 'Zapisuje kontroly a označuje úkoly, maže své zápisy']], fc: 'Hledat, např. filtr nebo čerpadlo', fj: 'Hledat v deníku', nf: 'Žádná součást neodpovídá. Zkuste kratší slovo.', res: n => `Součásti: ${n}`, chg: 'Změnit', nj: 'Žádný zápis neodpovídá.', all: 'Všechny zápisy', h: 'h', by: 'zapsal', open: 'Ukázat na modelu', pick: 'Vyberte součást', big: 'Fotografii nelze načíst.' }];
[{"w": "Sign in", "mail": "Email", "pw": "Password", "bad": "The email address or password is wrong.", "net": "No connection to the database. Check the internet. If that is fine, the database may be paused.", "setup": "The database is not set up yet.", "norole": "This account has no role yet. Ask the boat owner.", "many": "Too many attempts. Wait a few minutes.", "err": "It did not work. Try again.", "wait": "Please wait…", "fg": "Forgotten password: ask the boat owner.", "np": "Change password", "np1": "New password, at least 10 characters", "np2": "The new password needs at least 10 characters.", "npk": "Password changed.", "retry": "Try again", "ex": "former member", "smd": "Everyone with an account sees the ticks.", "web": "The service log works on the public page:"},
{"w": "Prijava", "mail": "E-mail", "pw": "Lozinka", "bad": "E-mail ili lozinka nisu točni.", "net": "Nema veze s bazom. Provjerite internet. Ako radi, baza je možda pauzirana.", "setup": "Baza još nije postavljena.", "norole": "Ovaj račun još nema ulogu. Javite se vlasniku broda.", "many": "Previše pokušaja. Pričekajte nekoliko minuta.", "err": "Nije uspjelo. Pokušajte ponovno.", "wait": "Pričekajte…", "fg": "Zaboravljena lozinka: javite se vlasniku broda.", "np": "Promijeni lozinku", "np1": "Nova lozinka, najmanje 10 znakova", "np2": "Nova lozinka mora imati najmanje 10 znakova.", "npk": "Lozinka je promijenjena.", "retry": "Pokušaj ponovno", "ex": "bivši član", "smd": "Oznake vide svi koji imaju račun.", "web": "Dnevnik servisa radi na javnoj stranici:"},
{"w": "Přihlášení", "mail": "E-mail", "pw": "Heslo", "bad": "E-mail nebo heslo není správné.", "net": "Není spojení s databází. Zkontrolujte internet. Pokud funguje, databáze může být pozastavena.", "setup": "Databáze ještě není nastavena.", "norole": "Tento účet zatím nemá roli. Obraťte se na majitele lodi.", "many": "Příliš mnoho pokusů. Počkejte několik minut.", "err": "Nepodařilo se. Zkuste to znovu.", "wait": "Počkejte…", "fg": "Zapomenuté heslo: obraťte se na majitele lodi.", "np": "Změnit heslo", "np1": "Nové heslo, alespoň 10 znaků", "np2": "Nové heslo musí mít alespoň 10 znaků.", "npk": "Heslo bylo změněno.", "retry": "Zkusit znovu", "ex": "bývalý člen", "smd": "Označení vidí všichni, kdo mají účet.", "web": "Servisní deník funguje na veřejné stránce:"}].forEach((x, n) => Object.assign(SU[n], x));
const su = () => SU[lg];
let local = done, last = {};
const DB = { st: SB.here && window.supabase ? 'load' : 'none', me: null, L: [], T: {}, M: {}, at: 0, sb: null,
  get ok() { return this.st === 'in'; }, list(k) { return this.L.filter(e => !k || e.k === k); }, can(e) { return this.ok && (this.me.role === 0 || e.by === this.me.id); },
  why(e) { const c = e && (e.code || ''), m = e && (e.message || ''); if (/fetch|network|load failed/i.test(m) || (e && (e.status === 0 || e.status >= 500))) return 'net'; if (/PGRST205|PGRST202|42P01|42501/.test(c)) return 'setup'; if (/invalid_credentials/.test(c) || /invalid login/i.test(m)) return 'bad'; if (e && e.status === 429) return 'many'; return 'err'; },
  async load() {
    try {
      this.sb = this.sb || window.supabase.createClient(SB.url, SB.key, { auth: { storageKey: 'maison-auth', detectSessionInUrl: false } });
      const { data: { session }, error } = await this.sb.auth.getSession(); if (error) throw error; if (!session) { this.set('out'); return; }
      const [m, e, d] = await Promise.all([this.sb.from('members').select('user_id,role,name'), this.sb.from('entries').select('*').order('done_on', { ascending: false }).order('created_at', { ascending: false }).limit(1000), this.sb.from('task_done').select('task,done_on,done_by')]); for (const x of [m, e, d]) if (x.error) throw Object.assign(x.error, { status: x.status });
      this.M = {}; m.data.forEach(x => this.M[x.user_id] = { name: x.name, role: ['vlasnik', 'mehanicar', 'cuvar'].indexOf(x.role) }); const me = this.M[session.user.id]; if (!me) { this.me = { id: session.user.id, name: session.user.email }; this.set('norole'); return; }
      this.me = { id: session.user.id, ...me }; this.L = e.data.filter(x => byId[x.component]).map(x => ({ id: x.id, k: x.component, d: x.done_on, ty: x.kind, h: x.hours, part: x.part, x: x.note, by: x.created_by, path: x.photo })); this.T = {}; d.data.forEach(x => this.T[x.task] = { d: x.done_on, by: x.done_by }); this.at = Date.now();
      const P = this.L.filter(x => x.path); if (P.length) { const u = await this.sb.storage.from('photos').createSignedUrls(P.map(x => x.path), 3600); (u.data || []).forEach((x, n) => { P[n].ph = x.signedUrl || ''; }); }
      this.set('in');
    } catch (e) { this.msg = this.why(e); if (this.msg === 'bad') this.msg = 'err'; this.set('err'); }
  },
  set(st) { this.st = st; done = st === 'in' ? Object.fromEntries(Object.entries(this.T).map(([k, v]) => [k, v.d])) : local; last = { ...done }; svRefresh(); },
  async login(email, password) { const { error } = await this.sb.auth.signInWithPassword({ email, password }); if (error) return this.why(error); this.st = 'load'; svRefresh(); await this.load(); },
  async logout() { try { await this.sb.auth.signOut({ scope: 'local' }); } catch (e) {} this.me = null; this.L = []; this.T = {}; this.M = {}; this.set('out'); },
  async add(e, blob) {
    let path = null; const F = this.sb.storage.from('photos'); try {
      if (blob) { path = `${this.me.id}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.jpg`; const { error } = await F.upload(path, blob, { contentType: 'image/jpeg' }); if (error) { path = null; throw error; } }
      const { error, status } = await this.sb.from('entries').insert({ component: e.k, done_on: e.d, kind: e.ty, hours: e.h, part: e.part, note: e.x, photo: path }); if (error) throw Object.assign(error, { status }); await this.load();
    } catch (x) { if (path) F.remove([path]).catch(() => {}); return this.why(x); }
  },
  async remove(id) { const e = this.L.find(x => x.id === id); try { const { data, error, status } = await this.sb.from('entries').delete().eq('id', id).select('id'); if (error) throw Object.assign(error, { status }); if (!data.length) return 'err'; if (e && e.path) await this.sb.storage.from('photos').remove([e.path]); await this.load(); } catch (x) { return this.why(x); } }
};
// ticks: with an account they go to the database, without one they stay in this browser
async function saveDone() {
  if (!DB.ok) { local = done; store.set('done', JSON.stringify(done)); return; }
  const up = Object.keys(done).filter(k => done[k] !== last[k]), del = Object.keys(last).filter(k => !done[k]); last = { ...done }; up.forEach(k => DB.T[k] = { d: done[k], by: DB.me.id }); del.forEach(k => delete DB.T[k]);
  try { for (const q of [up.length && DB.sb.from('task_done').upsert(up.map(k => ({ task: k, done_on: done[k], done_by: DB.me.id }))), del.length && DB.sb.from('task_done').delete().in('task', del)]) if (q) { const { error, status } = await q; if (error) throw Object.assign(error, { status }); } } catch (e) { svErr = DB.why(e); await DB.load(); }
}
const doneBy = id => DB.ok && DB.T[id] ? ` (${esc(svWho(DB.T[id].by))})` : '', svWho = id => DB.M[id] ? DB.M[id].name : su().ex;
let svErr = '';
let svDel = null, svSay = '';
const svCard = (e, c) => { const s = su(), i = byId[e.k]; return `<article class="se"><p><b>${esc(s.ty[e.ty])}</b> · ${dfmt(e.d)}${e.h ? ` · ${esc(e.h)} ${s.h}` : ''}</p>${c && i ? `<button class="lnk" data-sv="comp" data-k="${e.k}">${esc(i.t[lg])}</button>` : ''}<p>${esc(e.x)}</p>${e.part ? `<p class="so">${s.part}: ${esc(e.part)}</p>` : ''}${e.ph ? `<a href="${esc(e.ph)}" target="_blank" rel="noopener"><img src="${esc(e.ph)}" alt="" loading="lazy"></a>` : ''}<p class="so">${esc(svWho(e.by))}${DB.M[e.by] ? ' · ' + s.roles[DB.M[e.by].role][0] : ''}${DB.can(e) ? ` <button class="lnk" data-sv="del" data-id="${e.id}">${svDel === e.id ? s.sure : s.del}</button>` : ''}</p></article>`; };
const svState = () => { const s = su(); return DB.st === 'none' ? `<p>${s.web} <a href="${SB.web}" target="_blank" rel="noopener">${SB.web.replace('https://', '')}</a></p>` : DB.st === 'load' ? `<p>${s.wait}</p>` : DB.st === 'err' ? `<p class="pz">${s[DB.msg]}</p><button class="pri" data-sv="retry">${s.retry}</button>` : DB.st === 'norole' ? `<p class="pz">${s.norole}</p><p class="su"><span>${esc(DB.me.name)}</span><button class="lnk" data-sv="out">${s.out}</button></p>` : DB.st === 'out' ? `<p>${s.need}</p><button class="pri" data-sv="in">${s.inn}</button>` : ''; };
const svHead = () => { const s = su(); return `<p class="su"><span>${s.as}: <b>${esc(DB.me.name)}</b> · ${s.roles[DB.me.role][0]}</span><button class="lnk" data-sv="out">${s.out}</button></p>`; };
const svMsg = () => svErr ? `<p class="er" role="alert">${su()[svErr]}</p>` : svSay ? `<p class="ok" role="status">${svSay}</p>` : '';
function svJournal(q = '') {
  const s = su(); if (!DB.ok) return svMsg() + svState(); let h = svHead() + svMsg() + `<button class="pri" data-sv="new">${s.add}</button>`; const A = DB.list(), L = A.filter(e => q.split(/\s+/).every(w => norm([byId[e.k].t.join(' '), byId[e.k].l[lg], s.ty[e.ty], e.x, e.part, e.h, dfmt(e.d), svWho(e.by)].join(' ')).includes(w))); h += `<h4>${s.all} (${L.length}${q ? '/' + A.length : ''})</h4>` + (L.length ? L.map(e => svCard(e, 1)).join('') : `<p>${A.length ? s.nj : s.none}</p>`);
  return h + `<p class="su"><button class="lnk" data-sv="pw">${s.np}</button></p>`;
}
function svBox(i) { const s = su(), el = $('sv'); if (!/^k/.test(i.id)) { el.innerHTML = ''; return; } let h = `<h3>${s.log}</h3>`; if (!DB.ok) h += svState(); else { const L = DB.list(i.id); h += svMsg() + `<button class="pri" data-sv="new" data-k="${i.id}">${s.add}</button>` + (L.length ? L.map(e => svCard(e)).join('') : `<p>${s.none}</p>`); } el.innerHTML = h; }
function svRefresh() { if ($('dlg').open) svBox(cur); if (mode === 's') toolUp(); svSay = svErr = ''; }
let svPhoto = null;
function svAsk(pw) {
  const s = su(); $('svd').innerHTML = `<form class="sf" novalidate><h2 id="svh">${pw ? s.np : s.w}</h2>${pw ? '' : `<label>${s.mail}<input name="e" type="email" autocomplete="username" inputmode="email" autocapitalize="none" spellcheck="false"></label>`}<label>${pw ? s.np1 : s.pw}<input name="p" type="password" autocomplete="${pw ? 'new-password' : 'current-password'}"></label><p class="er" role="alert"></p><div class="s2"><button type="button" class="sec2" data-sv="close">${s.can}</button><button class="pri">${pw ? s.save : s.inn}</button></div>${pw ? '' : `<p class="so">${s.fg}</p>`}</form>`;
  const f = $('svd').firstElementChild, er = f.querySelector('.er'), b = f.querySelector('button.pri');
  f.onsubmit = async e => { e.preventDefault(); if (b.disabled) return; const p = f.elements.p.value; er.textContent = ''; if (pw ? p.length < 10 : !p || !f.elements.e.value.trim()) { er.textContent = pw ? s.np2 : s.bad; return; } b.disabled = true; b.textContent = s.wait; let x; try { if (pw) { const { error } = await DB.sb.auth.updateUser({ password: p }); x = error && DB.why(error); } else x = await DB.login(f.elements.e.value.trim(), p); } catch (y) { x = DB.why(y); } if (x) { b.disabled = false; b.textContent = pw ? s.save : s.inn; er.textContent = s[x]; return; } $('svd').close(); if (pw) { svSay = s.npk; svRefresh(); } };
  $('svd').showModal();
}
function svForm(k) {
  const s = su(), now = iso(new Date()); svPhoto = null; const used = new Set(DB.list().map(e => e.k)), K = items.filter(i => /^k/.test(i.id)).sort((a, b) => used.has(b.id) - used.has(a.id) || a.t[lg].localeCompare(b.t[lg], ['en', 'hr', 'cs'][lg])); let pick = k || '';
  $('svd').innerHTML = `<form class="sf" novalidate><h2 id="svh">${s.add}</h2>${k ? `<p><b>${esc(byId[k].t[lg])}</b></p>` : `<div class="cb"><label for="svq">${s.comp}</label><input id="svq" type="text" role="combobox" aria-expanded="false" aria-controls="svl" aria-autocomplete="list" autocomplete="off" placeholder="${s.fc}"><div id="svl" role="listbox" hidden></div><p class="so" id="svc" role="status"></p></div>`}<fieldset><legend>${s.type}</legend>${s.ty.map((x, n) => `<label><input type="radio" name="ty" value="${n}"${n === 1 ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset><div class="s2"><label>${s.date}<input type="date" name="d" value="${now}" max="${now}"></label><label>${s.hrs}<input name="h" inputmode="numeric" maxlength="7" placeholder="${s.hrs0}"></label></div><label>${s.txt}<textarea name="x" rows="3" maxlength="600"></textarea></label><label>${s.part}<input name="part" maxlength="80" placeholder="${s.part0}"></label><label class="fi"><input type="file" accept="image/*"><span>${s.ph}</span></label><div id="svp"></div><p class="er" role="alert"></p><div class="s2"><button type="button" class="sec2" data-sv="close">${s.can}</button><button class="pri">${s.save}</button></div></form>`;
  const f = $('svd').firstElementChild, er = m => f.querySelector('.er').textContent = m;
  f.querySelector('[type=file]').onchange = e => { const q = e.target.files[0]; if (!q) return; const im = new Image(), url = URL.createObjectURL(q); im.onload = () => { const z = Math.min(1, 1300 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * z; c.height = im.height * z; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(o => { svPhoto = o; }, 'image/jpeg', .8); URL.revokeObjectURL(url); c.style.cssText = 'display:block;max-width:100%;max-height:220px;border-radius:8px'; $('svp').replaceChildren(c); f.querySelector('.fi span').textContent = s.ph2; er(''); }; im.onerror = () => { URL.revokeObjectURL(url); er(s.big); }; im.src = url; };
  if (!k) {
    const Q = $('svq'), B = $('svl'), n0 = $('svc'); let R = [], at = -1;
    const shut = () => { B.hidden = true; Q.setAttribute('aria-expanded', false); Q.removeAttribute('aria-activedescendant'); at = -1; n0.textContent = ''; }, choose = i => { pick = i.id; Q.value = i.t[lg]; Q.dataset.t = Q.value; shut(); n0.textContent = i.l[lg]; er(''); };
    const mark = n => { at = n; [...B.children].forEach((b, m) => b.setAttribute('aria-selected', m === n)); if (n > -1 && B.children[n]) { B.children[n].scrollIntoView({ block: 'nearest' }); Q.setAttribute('aria-activedescendant', 'svo' + n); } };
    const list = () => { const w = pick ? [] : norm(Q.value.trim()).split(/\s+/).filter(Boolean); R = K.filter(i => { const x = norm(i.t.join(' ') + ' ' + i.l.join(' ')); return w.every(y => x.includes(y)); }); const T = w.length ? x => w.every(y => norm(x.t[lg]).includes(y)) : null; if (T) R.sort((a, b) => T(b) - T(a)); B.innerHTML = R.map((i, n) => `<button type="button" role="option" tabindex="-1" id="svo${n}" data-o="${n}" aria-selected="false"><b>${esc(i.t[lg])}</b><small>${esc(i.l[lg])}</small></button>`).join(''); B.hidden = !R.length; B.scrollTop = 0; Q.setAttribute('aria-expanded', !!R.length); n0.textContent = R.length ? s.res(R.length) : s.nf; mark(w.length && R.length ? 0 : -1); };
    Q.oninput = () => { pick = ''; list(); }; Q.onfocus = () => { if (pick) Q.select(); }; Q.onclick = () => { if (B.hidden) list(); };
    Q.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (B.hidden) list(); else if (R.length) mark((at + (e.key === 'ArrowDown' ? 1 : -1) + R.length) % R.length); } else if (e.key === 'Enter' && !B.hidden) { e.preventDefault(); if (at > -1) choose(R[at]); } else if (e.key === 'Escape' && !B.hidden) { e.preventDefault(); e.stopPropagation(); shut(); } };
    B.onpointerdown = e => { if (e.pointerType === 'mouse') e.preventDefault(); }; B.onclick = e => { const b = e.target.closest('[data-o]'); if (b) choose(R[+b.dataset.o]); };
    f.addEventListener('focusin', e => { if (!e.target.closest('.cb')) shut2(); }); const shut2 = () => { if (!B.hidden) { const l = pick && byId[pick].l[lg]; shut(); n0.textContent = l || ''; } };
  }
  f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('button.pri'); if (b.disabled) return; const d = new FormData(f), kk = pick, x = d.get('x').trim(), dd = d.get('d'); if (!kk) { er(s.pick + '.'); $('svq').focus(); return; } if (!dd || dd > now) { er(s.future); f.elements.d.focus(); return; } if (!x) { er(s.miss); f.elements.x.focus(); return; } er(''); b.disabled = true; b.textContent = s.wait; svSay = s.saved; const z = await DB.add({ k: kk, d: dd, ty: +d.get('ty'), h: d.get('h').trim(), part: d.get('part').trim(), x }, svPhoto); if (z) { svSay = ''; b.disabled = false; b.textContent = s.save; er(s[z]); return; } $('svd').close(); };
  $('svd').showModal();
}
function svClick(d) {
  if (d.sv !== 'del') svDel = null;
  if (d.sv === 'in') svAsk(); else if (d.sv === 'pw') svAsk(true); else if (d.sv === 'out') DB.logout(); else if (d.sv === 'retry') { DB.st = 'load'; svRefresh(); DB.load(); } else if (d.sv === 'close') $('svd').close(); else if (d.sv === 'new') svForm(d.k); else if (d.sv === 'comp') open(byId[d.k]);
  else if (d.sv === 'del') { if (svDel === d.id) { svDel = null; svSay = su().gone; DB.remove(d.id).then(x => { if (x) { svSay = ''; svErr = x; svRefresh(); } }); } else { svDel = d.id; svRefresh(); } }
}
$('sv').onclick = $('svd').onclick = e => { const b = e.target.closest('[data-sv]'); if (b) svClick(b.dataset); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && DB.ok && Date.now() - DB.at > 3e5 && !$('svd').open) DB.load(); });
function toolS(q) {
  const u = t(), now = iso(new Date()); let h = `<section class="tl ms"><h3>${u.mst}</h3>`, L = TK;
  if (sTab === 4 && q) return `<section class="tl ms"><div class="tb" role="group">${[0, 1, 2, 3, 4].map(n => `<button data-st="${n}" aria-pressed="${n === 4}">${n === 4 ? su().log1 : u['S' + n]}</button>`).join('')}</div>` + svJournal(q) + '</section>';
  if (q) L = TK.filter(x => q.split(/\s+/).every(w => norm(x.t.join(' ') + ' ' + x.d[lg] + ' ' + x.k.map(k => byId[k].t[lg]).join(' ')).includes(w)));
  else { L = TK.filter(x => GR[x.g].a === sTab); h += `<div class="tb" role="group">${[0, 1, 2, 3, 4].map(n => `<button data-st="${n}" aria-pressed="${n === sTab}">${n === 4 ? su().log1 : u['S' + n]}</button>`).join('')}</div>`; if (sTab === 4) return h + svJournal() + '</section>'; h += `<p>${u.si}</p>`; }
  let g = -1; L.forEach(x => { if (x.g !== g) { g = x.g; h += `<h4>${esc(GR[g].t[lg])}</h4>`; } const d = done[x.id], n = nextD(x), late = n && n <= now, on = d && !late;
    h += `<div class="tk${foc === x.id ? ' on' : ''}"><button class="ck" data-dn="${x.id}" aria-pressed="${!!on}" aria-label="${esc(u.dal + ': ' + x.t[lg])}">${on ? '✓' : ''}</button><button class="tt" data-tk="${x.id}"><b>${esc(x.t[lg])}</b><span>${esc(x.d[lg])}</span><small>${u.page} ${x.p}${d ? ` · ${u.dn} ${dfmt(d)}${doneBy(x.id)}` : ''}${n ? ` · <em class="${late ? 'late' : ''}">${late ? u.due : u.nxd} ${dfmt(n)}</em>` : ''}</small></button></div>`; });
  if (!L.length) h += `<p>${u.none}</p>`; if (!q) h += `<p class="w">${u.src2} ${DB.ok ? su().smd : u.sm}</p>` + (L.some(x => done[x.id]) ? `<button class="lnk" data-clr="1">${sure ? u.sure : u.clr}</button>` : ''); return h + '</section>';
}
const tkL = () => foc && tById[foc] ? tById[foc].k.map(k => byId[k]).filter(i => i.p.length) : [];
function goTask(x) { $('dlg').close(); setMode('s', true); sTab = GR[x.g].a; foc = x.id; toolUp(true); const e = $('tree').querySelector('.tk.on'); if (e) e.scrollIntoView({ block: 'center' }); }
function viewK(L) { const ex0 = ex; ex = exT; preset([...new Set(L.map(lay))]); const Q = L.flatMap(i => i.p.map(p => world(i, p))), b = new T3.Box3().setFromPoints(Q), c = b.getCenter(new T3.Vector3()), hull = L.every(i => i.y === 'hull' || i.y === 'under'), sg = c.z < -.3 ? -1 : 1, dr = hull ? new T3.Vector3(-.35, L[0].y === 'under' ? -.15 : .16, sg) : new T3.Vector3(-.45, .9, .8 * sg), [tg, ds] = frame3(new T3.Vector3(c.x * .8, c.y * .7, c.z * .4), dr, 20, Q, Q.length > 1); fly(tg, dr, Math.max(hull ? 22 : 17, ds)); ex = ex0; }
function toolUp(cam3) { if (mode === 's') { const sc = $('tree').scrollTop; sel = null; group = null; tree(); $('tree').scrollTop = sc; hint(); if (boat && cam3) { const L = tkL(); if (L.length) viewK(L); else { preset([]); view('p'); } } pins(); return; }
  const sc = $('tree').scrollTop; sel = null; group = null; tree(); $('tree').scrollTop = sc; hint(); pins(); if (boat) { const L = tL(); if (L.length) { presetC(L); if (cam3) viewC(L); } else if (cam3) { preset([]); view('p'); } } }
const tL = () => mode === 's' ? tkL() : mode === 'f' ? bad : mode === 'o' && off.size ? CI.filter(i => !i.u && (oTab ? i.v !== 230 && !lost(i) : lost(i))) : [];
function setMode(m, quiet) { if (mode === m) return; mode = m; foc = null; $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); $('q').value = ''; if (!quiet && !tool() && group == null && !sel) { state.cab = 0; } if (!quiet && (tool() || !sel)) { sel = null; group = null; } if (m === 'k') openS.add('' + iS); if (m === 'p') openS.add('' + iP); texts1(); if (!quiet) { if (tool()) toolUp(true); else if (m === 'p' && !sel) { openC = iP + '-0'; showGroup(openC); } else { if (!sel) { cables(); preset([]); } tree(); hint(); pins(); } $('tree').scrollTop = 0; } }
const texts1 = () => { const u = t(); $('tabs').querySelectorAll('button').forEach(b => { b.textContent = u.tabs[b.dataset.m]; b.setAttribute('aria-pressed', b.dataset.m === mode); }); const p = mode === 'f' ? u.fq : mode === 'o' ? u.srch : mode === 's' ? (sTab === 4 ? su().fj : u.qs) : u.q; $('q').placeholder = p; $('q').setAttribute('aria-label', p); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
function mark(i, a) { [bad, good].forEach(L => { const n = L.indexOf(i); if (n > -1) L.splice(n, 1); }); if (a) (a === 'b' ? bad : good).push(i); foc = null; $('q').value = ''; }
function toolClick(d) {
  if (d.sv) { svClick(d); return; }
  if (d.dn) { const x = tById[d.dn], n = nextD(x), now = iso(new Date()); if (done[d.dn] && !(n && n <= now)) delete done[d.dn]; else done[d.dn] = now; saveDone(); sure = false; toolUp(); return; }
  if (d.tk) { foc = foc === d.tk ? null : d.tk; toolUp(true); if (innerWidth < 820 && tkL().length) document.body.classList.remove('nav'); return; }
  if (d.st) { if ((sTab === 4) !== (+d.st === 4)) $('q').value = ''; sTab = +d.st; texts1(); foc = null; sure = false; toolUp(true); $('tree').scrollTop = 0; return; }
  if (d.clr) { if (!sure) sure = true; else { TK.forEach(x => { if (GR[x.g].a === sTab) delete done[x.id]; }); saveDone(); sure = false; } toolUp(); return; }
  if (d.b || d.g) { mark(byId[d.b || d.g], d.b ? 'b' : 'g'); toolUp(true); $('tree').scrollTop = 0; }
  else if (d.rm) { mark(byId[d.rm]); toolUp(true); }
  else if (d.skip) { skip.add(byId[d.skip]); toolUp(); }
  else if (d.res) { bad.length = good.length = 0; skip.clear(); off.clear(); oTab = 0; foc = null; if (boat) preset([]); toolUp(); $('tree').scrollTop = 0; }
  else if (d.sheet) open(byPage[d.sheet]);
  else if (d.e) { foc = foc === d.e ? null : d.e; toolUp(innerWidth < 820); if (innerWidth < 820) document.body.classList.remove('nav'); }
  else if (d.off) { off.has(d.off) ? off.delete(d.off) : off.add(d.off); $('q').value = ''; toolUp(true); }
  else if (d.all) { SWS.every(k => off.has(k)) ? SWS.forEach(k => off.delete(k)) : SWS.forEach(k => off.add(k)); oTab = off.size ? 1 : 0; toolUp(true); $('tree').scrollTop = 0; }
  else if (d.ot) { oTab = +d.ot; toolUp(true); }
  else if (d.bd) { openB = openB === d.bd ? null : d.bd; toolUp(); }
  else if (d.i) open(byId[d.i]);
}
function tree() {
  const q = norm($('q').value.trim()); let h = ''; if (tool()) { $('tree').innerHTML = mode === 'f' ? toolF(q) : mode === 's' ? toolS(q) : toolO(q); return; }
  if (q) {
    const f = items.filter(i => q.split(/\s+/).every(w => norm(i.t.join(' ') + ' ' + (i.x ? i.b + ' ' + i.ow.join(' ') + ' ' + i.ow.join(' ').replace(/O/g, '0') + ' ' + D.S[i.path[0]].c[i.path[1]].b : '') + i.l[lg] + ' ' + (i.e ? i.c0 + ' ' + i.s : '')).includes(w)));
    f.sort((a, b) => isC(b) - isC(a)); let last = ''; f.forEach(i => { const c = D.S[i.path[0]].c[i.path[1]], k = i.path[0] + '-' + i.path[1]; if (k !== last) { last = k; h += `<div class="sub"><span>${D.S[i.path[0]].k} ${esc(c.n || '')}</span>${esc(c.t[lg])}</div>`; } h += row(i); });
    $('tree').innerHTML = h || `<div id="none">${t().none}</div>`; return;
  }
  const kO = D.S.map((s, a) => a).filter(a => tabOf(a) === mode); if (mode === 'k') kO.reverse(); kO.forEach(a => { const s = D.S[a];
    const o = openS.has('' + a), n = s.c.reduce((m, c) => m + c.s.reduce((k, u) => k + u.i.length, 0), 0);
    h += `<button class="sec" data-s="${a}" aria-expanded="${o}"><b>${s.k}</b>${esc(s.t[lg])}<i>${n}</i></button>`;
    if (o) s.c.forEach((c, b) => {
      const k = a + '-' + b, oc = openC === k;
      h += `<button class="ch" data-c="${k}" aria-expanded="${oc}">${c.b ? '' : `<span>${esc(c.n)}</span>`}<div>${esc(c.t[lg])}${c.b ? '<small>' + esc(c.b) + '</small>' : ''}</div><i>${c.s.reduce((m, u) => m + u.i.length, 0)}</i></button>`;
      if (oc) c.s.forEach((u, d) => { if (c.s.length > 1) h += `<button class="sub" data-u="${k}-${d}" aria-pressed="${group === k + '-' + d}"><span>${esc(u.n)}</span>${esc(u.t[lg])}</button>`; h += u.i.map(row).join(''); });
    });
  });
  $('tree').innerHTML = h;
}
$('tree').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (tool()) { toolClick(d); return; }
  if (d.i) { const i = byId[d.i]; select(i); if (!i.p.length) open(i); document.body.classList.remove('nav'); return; }
  const top = b.offsetTop - $('tree').scrollTop;
  if (d.s) { openS.has(d.s) ? openS.delete(d.s) : openS.add(d.s); tree(); }
  if (d.c) { if (openC === d.c) { openC = null; tree(); } else { openC = d.c; showGroup(d.c); } }
  if (d.u) { showGroup(d.u); document.body.classList.remove('nav'); }
  const n = $('tree').querySelector(d.s ? `[data-s="${d.s}"]` : d.c ? `[data-c="${d.c}"]` : `[data-u="${d.u}"]`); if (n) { $('tree').scrollTop = n.offsetTop - top; n.focus({ preventScroll: true }); }
};
$('q').oninput = tree;
const fitTabs = () => { const T = $('tabs'); T.classList.remove('two'); if (innerWidth <= 820 && T.clientWidth && [T, ...T.children].some(e => e.scrollWidth > e.clientWidth + 1)) T.classList.add('two'); };
addEventListener('resize', fitTabs); if (document.fonts) document.fonts.ready.then(fitTabs);
$('menu').onclick = () => { document.body.classList.add('nav'); fitTabs(); const c = $('tree').querySelector('[aria-current=true]'); if (c) c.scrollIntoView({ block: 'center' }); };
{ const b = document.createElement('button'); b.id = 'close'; b.onclick = () => document.body.classList.remove('nav'); $('head').append(b); }
$('lang').onclick = e => { const b = e.target.closest('button'); if (b) { lg = +b.dataset.l; store.set('lang', lg); texts(); } };
function texts() {
  const u = t(); document.documentElement.lang = ['en', 'hr', 'cs'][lg];
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === lg));
  $('sub').textContent = u.sub; texts1(); $('b3').textContent = u.fbtn; $('lt').textContent = u.lay; $('exl').textContent = u.ex; $('menu').textContent = u.menu; $('close').textContent = u.close; $('close').setAttribute('aria-label', u.close); fitTabs();
  document.querySelectorAll('[data-v]').forEach(b => b.textContent = u.v[b.dataset.v]);
  $('pv').textContent = u.pv; $('nx').textContent = u.nx; $('x').setAttribute('aria-label', u.x);
  tree(); layerRows(); hint(); pins(); if ($('dlg').open) detail();
}
function hint() {
  const u = t(), H = $('hint'); if (mode === 's') { const x = foc && tById[foc]; H.innerHTML = x ? `<b>${esc(x.t[lg])}</b><small>${esc(x.d[lg])}${x.k.length ? '' : ' ' + u.nopl}</small>` : `<b>${u.mst}</b>${u.si}`; return; } if (tool() && !sel) { const n = mode === 'o' && off.size ? tL().length : 0; H.innerHTML = foc && foc !== 'L' ? `<b>${esc(eName(foc))}</b>${esc(eNode(foc))}<br><small>${esc(mode === 'f' ? howto(foc) : '')}</small>` : `<b>${mode === 'f' ? u.ft : u.ot}</b>` + (mode === 'f' ? (bad.length ? `<small>${u.sch2} ${u.scl}.</small>` : u.nr) : off.size ? `${oTab ? u.li + ' (24 V, 12 V)' : u.lo}: ${n}<br><small>${oTab ? u.osl : u.osch} ${u.scl}.</small>` : u.oi); return; } if (sel) { H.innerHTML = sel.pp ? `<b>${esc(sel.t[lg])}</b>${u.M[sel.v]}<br><small>${sel.x.length ? u.schP : u.nopath}</small>` : sel.x ? `<b>${esc(sel.t[lg])}</b>${esc([sel.b, wires(sel)].filter(Boolean).join(' · '))}<br><small>${u.sch}</small>` : `<b>${esc(sel.t[lg])}</b>${esc(sel.l[lg])}`; return; }
  if (group) { const p = group.split('-'), c = D.S[p[0]].c[p[1]], g = p[2] ? c.s[p[2]] : c; H.innerHTML = `<b>${esc(g.t[lg])}</b>${D.S[p[0]].k === 'S' ? u.sch : D.S[p[0]].k === 'P' ? u.schP : u.h1}`; return; }
  H.innerHTML = `<b>${u.h0}</b>${u.h1}`;
}

// ---------- 3D
const stage = $('stage'), T3 = window.THREE; let boat = null, ren, scene, cam, ctl, need = true, ex = 0, exT = 0, anim = null, W = 1, H = 1;
const state = { fly: 2, sup: 2, main: 2, hull: 2, low: 2, eng: 2, tank: 2, under: 2, ele: 2, cab: 0 }, OP = [0, .13, 1], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
window.dirty = () => need = true;
try {
  ren = new T3.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.outputEncoding = T3.sRGBEncoding; stage.prepend(ren.domElement);
  scene = new T3.Scene(); cam = new T3.PerspectiveCamera(34, 1, .1, 200);
  scene.add(new T3.HemisphereLight(0xffffff, 0x3b5a61, .62)); const sun = new T3.DirectionalLight(0xfff6e6, .5); sun.position.set(6, 22, 14); scene.add(sun); const s2 = new T3.DirectionalLight(0xcfe6ff, .2); s2.position.set(-14, 6, -16); scene.add(s2);
  boat = buildBoat(T3, img); boat.root.position.x = -10.2; scene.add(boat.root);
  ctl = new T3.OrbitControls(cam, ren.domElement); ctl.enableDamping = !calm; ctl.dampingFactor = .12; ctl.minDistance = 2.5; ctl.maxDistance = 70; ctl.addEventListener('change', () => need = true); ctl.addEventListener('start', () => anim = null);
} catch (e) { console.error(e); boat = null; }
const VIEW = { p: [-.62, .5, .78], t: [-.0001, 1, .0001], l: [0, .12, -1], r: [0, .12, 1], s: [-1, .22, .0001] };
const fit = () => Math.max(1, 1.42 / (W / H));
function fly(target, dir, dist) {
  const d = dir.clone().normalize(), p = target.clone().addScaledVector(d, dist);
  if (calm || !cam.userData.on) { cam.position.copy(p); ctl.target.copy(target); cam.userData.on = 1; ctl.update(); need = true; return; }
  const s0 = new T3.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), s1 = new T3.Spherical().setFromVector3(d.multiplyScalar(dist)); let dt = s1.theta - s0.theta; while (dt > Math.PI) dt -= 2 * Math.PI; while (dt < -Math.PI) dt += 2 * Math.PI;
  anim = { t: 0, s0, s1, dt, a: ctl.target.clone(), b: target.clone() };
}
function view(k) { if (!boat) return; const v = VIEW[k]; fly(new T3.Vector3(0, .9 + exT * 1.6, 0), new T3.Vector3(...v), ({ p: 33, t: 34, l: 34, r: 34, s: 24 }[k] + exT * 14) * (k === 's' ? Math.max(1, .8 / (W / H)) : fit())); }
function layerRows() { $('lys').innerHTML = ['fly', 'sup', 'main', 'hull', 'low', 'eng', 'tank', 'under', 'ele', 'cab'].map(k => `<button class="ly" data-k="${k}" data-s="${state[k]}"><span>${t().L[k]}</span><s>${t().st[state[k]]}</s></button>`).join(''); need = true; }
$('lys').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; state[k] = (state[k] + 2) % 3; if (k === 'cab') cables(); layerRows(); $('lys').querySelector(`[data-k=${k}]`).focus(); };
$('layh').onclick = () => { const o = $('lys').hidden; $('lys').hidden = !o; $('layh').setAttribute('aria-expanded', o); };
$('ex').oninput = e => { exT = e.target.value / 100; need = true; };
$('bar').onclick = e => { const v = e.target.dataset.v; if (v) view(v); };
// which layers must step back so that the dot's layer is in sight
const PRE = { fly: {}, sup: {}, hull: {}, main: { fly: 0, sup: 1 }, low: { fly: 0, sup: 0, main: 0, hull: 1 }, eng: { fly: 0, sup: 0, main: 0, hull: 1, low: 1 }, tank: { fly: 0, sup: 0, main: 0, hull: 1, low: 1 }, under: {}, emain: { fly: 0, sup: 0, main: 1, hull: 1 } };
function preset(ls) { const st = { fly: 2, sup: 2, main: 2, hull: 2, low: 2, eng: 2, tank: 2, under: 2, ele: 2, cab: 0 }; ls.forEach(l => { for (const k in PRE[l]) if (!ls.includes(k)) st[k] = Math.min(st[k], PRE[l][k]); }); if ((ls.includes('main') || ls.includes('emain')) && ls.some(l => PRE[l].main === 0)) st.main = 1; if (ls.includes('sup') && st.sup < 2) st.sup = 1; if (ls.includes('fly')) st.fly = 2; Object.assign(state, st); layerRows(); }
const world = (i, p) => { const q = boat ? boat.resolve(p) : p; return new T3.Vector3(q[0] - 10.2, q[1] + (boat ? boat.layers[i.y].userData.lift * ex : 0), q[2]); };
// ---------- circuits: lines from source to load, over the boards
const cab = boat && new T3.Group(); if (cab) { cab.renderOrder = 20; scene.add(cab); }
const main0 = () => D.S.find(s => s.k === 'S').c[0].s[0].i, LOW = 1.02;
const place = (i, k) => (k === 'L' ? i.p.map(p => [p, i.y]) : [[D.N[k].p, D.N[k].y]]).map(([p, y]) => [boat.resolve(p), y]);
const circuits = () => mode === 's' ? [] : tool() && !sel ? tL() : sel ? (sel.x ? [sel] : []) : group && 'SP'.includes(D.S[group.split('-')[0]].k) ? groupItems() : state.cab ? (mode === 'p' ? items.filter(i => i.pp) : main0()) : [];
let cabM = {};
function cables() {
  if (!cab) return; cab.clear ? cab.clear() : cab.remove(...cab.children); const seen = {}; let n = 0; const G = cables.g = cables.g || new T3.CylinderGeometry(1, 1, 1, 8);
  const F = tool() && !sel ? (mode === 'f' ? fault() : 0) : null, SS = F && new Set(F.single ? F.sus : F.any.map(a => a[0])), colr = (i, j) => { if (F === null) return i.v; const k = i.xe[j]; if (F === 0 && oTab) return i.v; if (F === 0) return lostE(k) || i.el.slice(0, i.el.indexOf(k) + 1).some(lostE) ? 'off' : 'up'; return SS.has(k) || (j === i.x.length - 1 && SS.has('L')) ? 'sus' : 'clr'; };
  circuits().forEach(i => i.x.forEach((x, j) => { const cv = colr(i, j); if (cv === 'up') return; place(i, x[0]).forEach(([a, ya]) => place(i, x[1]).forEach(([b, yb], m) => {
    const key = [a, b, x[3], cv].join(); if (seen[key] || (a[0] === b[0] && a[2] === b[2])) return; seen[key] = 1;
    const q = n++ % 10, y = i.pp ? -.5 + q * .03 : LOW + q * .03, z = Math.max(-1, Math.min(1, a[2])) + (q % 5) * .05, la = boat.layers[ya].userData.lift, lb = boat.layers[yb].userData.lift;
    const pts = [[a, la], [[a[0], y, a[2]], 0], [[a[0], y, z], 0], [[b[0], y, z], 0], [[b[0], y, b[2]], 0], [b, lb]], mt = cabM[cv] = cabM[cv] || new T3.MeshBasicMaterial({ color: VC[cv], depthTest: false, transparent: true });
    for (let k = 1; k < pts.length; k++) { const o = new T3.Mesh(G, mt); o.renderOrder = 20; o.userData = { a: pts[k - 1], b: pts[k], r: i.pp ? .036 : /95|50|35/.test((x[3].split('×')[1] || '')) ? .04 : .024 }; cab.add(o); }
  })); })); cab.userData.ex = null; need = true;
}
const V0 = T3 && new T3.Vector3(), V1 = T3 && new T3.Vector3(), UP = T3 && new T3.Vector3(0, 1, 0);
function drawCab() {
  cab.visible = state.cab > 0; for (const k in cabM) cabM[k].opacity = state.cab === 1 ? .35 : 1; if (cab.userData.ex === ex) return; cab.userData.ex = ex;
  cab.children.forEach(o => { const { a, b, r } = o.userData; V0.set(a[0][0] - 10.2, a[0][1] + a[1] * ex, a[0][2]); V1.set(b[0][0] - 10.2, b[0][1] + b[1] * ex, b[0][2]); o.position.copy(V0).add(V1).multiplyScalar(.5); V1.sub(V0); const l = V1.length(); o.visible = l > 1e-3; if (!o.visible) return; o.scale.set(r, l + r, r); o.quaternion.setFromUnitVectors(UP, V1.multiplyScalar(1 / l)); });
}
// the boat steps back to outlines so that the lines are in sight
function presetC(L) {
  const ys = new Set(L.flatMap(i => [i.p.length ? i.y : '', ...i.x.flatMap(x => [x[0], x[1]]).filter(k => k !== 'L').map(k => D.N[k].y)])), hi = ys.has('fly') || ys.has('sup');
  Object.assign(state, { fly: ys.has('fly') ? 1 : 0, sup: hi ? 1 : 0, main: hi || ys.has('main') ? 1 : 0, hull: 1, low: 1, eng: 1, tank: ys.has('tank') ? (L[0].pp ? 2 : 1) : 0, under: 0, ele: L[0].pp ? 0 : 2, cab: 2 }); layerRows();
}
function viewC(L) {
  const Q = L.flatMap(i => [...i.p.map(p => world(i, p)), ...i.x.flatMap(x => [x[0], x[1]]).filter(k => k !== 'L').map(k => world(D.N[k], D.N[k].p))]), b = new T3.Box3().setFromPoints(Q), c = b.getCenter(new T3.Vector3()), d = b.getSize(new T3.Vector3());
  const dr = new T3.Vector3(-.42, .85, .85), [tg, ds] = frame3(new T3.Vector3(c.x, c.y * .7, c.z * .4), dr, Math.min(38, Math.max(13, d.length() * 1.75)) * Math.min(1.9, fit()), Q, true); fly(tg, dr, ds);
}
const lay = i => i.e ? ({ main: 'emain', low: 'eng' }[i.y] || i.y) : i.y;
function select(i, quiet) {
  if (tabOf(i.path[0]) !== mode) { const q = $('q').value; setMode(tabOf(i.path[0]), true); $('q').value = q; }
  sel = i; group = null; openS.add('' + i.path[0]); openC = i.path[0] + '-' + i.path[1]; store.set('sel', i.id);
  if (boat && i.x) { const e0 = ex; ex = exT; presetC([i]); viewC([i]); ex = e0; }
  else if (boat && i.p.length) {
    const ex0 = ex; ex = exT; preset([lay(i)]);
    const P = i.p.map(p => world(i, p)), c = P.reduce((a, p) => a.add(p), new T3.Vector3()).multiplyScalar(1 / P.length), sp = Math.max(...P.map(p => p.distanceTo(c)));
    const s = P.length > 1 && Math.abs(c.z) < .3 ? 1 : Math.abs(c.z) > .25 ? Math.sign(c.z) : 1; let d;
    if (i.y === 'hull') d = Math.abs(c.z) < .1 || i.p[0][0] < 1.3 ? [-1, .25, .45 * s] : [-.25, .16, s]; else if (i.y === 'under') d = [-.75, -.12, .7 * s]; else if (i.y === 'sup') d = [.45, .4, .8 * s]; else d = [-.5, .95, .75 * s];
    if (/^k/.test(i.id) && i.y === 'main' && c.x < -8) d = [-.8, .7, .5 * s];
    const dr = new T3.Vector3(...d), [tg, ds] = frame3(new T3.Vector3(c.x * .72, c.y * .7, c.z * .4), dr, Math.max(i.y === 'hull' ? 24 : 19, sp * 4) * Math.min(1.7, fit()), P, false); fly(tg, dr, ds); ex = ex0;
  }
  tree(); hint(); pins(); if (!quiet) { const c = $('tree').querySelector('[aria-current=true]'); if (c) c.scrollIntoView({ block: 'nearest' }); }
}
function showGroup(k) {
  sel = null; group = k; if ('SP'.includes(D.S[k.split('-')[0]].k)) { if (boat) { presetC(groupItems()); viewC(groupItems()); } tree(); hint(); pins(); return; }
  const L = [...new Set(groupItems().filter(i => i.p.length).map(lay))]; if (boat && L.length) { preset(L); view(L.every(l => l === 'hull' || l === 'under') ? (groupItems().every(i => i.p[0][2] < 0) ? 'l' : 'r') : 'p'); } tree(); hint(); pins();
}
const groupItems = () => { if (!group) return []; const p = group.split('-').map(Number), c = D.S[p[0]].c[p[1]]; return (p.length > 2 ? [c.s[p[2]]] : c.s).flatMap(u => u.i); };
let P = []; const one1 = e => e.classList.contains('one');
// board names on the lines; with one circuit also the breaker that feeds the next step
function chips(L) {
  if (mode === 's') return ''; if (tool() && !sel) { const m = new Map(), R = mode === 'f' ? fault() : null, K = R ? (R.single ? R.sus : R.any.map(a => a[0])) : [...off]; K.filter(k => k !== 'L' && D.N[E[k].n] && !(foc && foc !== 'L' && E[foc].n === E[k].n)).forEach(k => { const o = m.get(E[k].n) || []; o.push(k); m.set(E[k].n, o); });
    let h = [...m].map(([n, ks]) => { const N = D.N[n]; P.push([N, N.p]); const g = ks.map(k => E[k].k === 'sw' ? t().msw : E[k].t ? '230 V' : E[k].b || E[k].w.split(', ')[0]); return `<button class="nd ${R ? 'su' : 'of'}" data-g="${E[ks[0]].g}">${esc(N.t[lg])}<u>${esc((R ? '' : t().offc + ' ') + g.slice(0, 2).join(', ') + (g.length > 2 ? ' +' + (g.length - 2) : ''))}</u></button>`; }).join('');
    if (foc && foc !== 'L' && D.N[E[foc].n]) { const N = D.N[E[foc].n]; P.push([N, N.p]); h += `<button class="pin one" data-g="${E[foc].g}" aria-label="${esc(eName(foc))}"><span>${esc(eName(foc))}<u>${t().pic}</u></span></button>`; } return h; }
  if (!L.length || !L[0].x) return ''; if (L[0].pp) { if (!sel) return ''; const S = new Set(sel.x.flatMap(x => [x[0], x[1]])), at = new Set(sel.p.map(p => p.join())); return [...S].filter(k => !at.has(D.N[k].p.join())).map(k => { const N = D.N[k]; P.push([N, N.p]); return `<button class="nd" ${N.k ? `data-k="${N.k}"` : 'disabled'}>${esc(N.t[lg])}</button>`; }).join(''); } const m = new Map(); L.forEach(i => i.x.forEach(x => { [0, 1].forEach(n => { if (x[n] !== 'L' && !m.has(x[n])) m.set(x[n], { pg: x[4], b: [] }); }); if (sel && x[2] && x[0] !== 'L') { const at = x[5] || x[0]; if (!m.has(at)) m.set(at, { pg: x[4], b: [] }); const o = m.get(at); if (!o.b.includes(x[2])) o.b.push(x[2]); } }));
  const hide = sel && sel.p.length === 1 ? sel.p[0].join() : ''; return [...m].filter(([k]) => D.N[k].p.join() !== hide || m.get(k).b.length).map(([k, o]) => { const N = D.N[k]; P.push([N, N.p]); return `<button class="nd" data-g="${o.pg}">${esc(N.t[lg])}${o.b.length ? `<u>${esc(o.b.join(', '))}</u>` : ''}</button>`; }).join('');
}
function pins() {
  cables(); const u = t(), L = sel ? [sel] : mode === 's' ? tkL() : tool() ? (foc && foc !== 'L' ? [] : tL()) : groupItems(), one = sel || ('fs'.includes(mode) && L.length === 1); P = [];
  const seen = {}, G = group && !sel ? D.S[group.split('-')[0]].c[group.split('-')[1]] : null, TS = tool() && !sel; $('pins').innerHTML = L.flatMap(i => i.p.map((p, n) => { if ((i.e && G) || (TS && mode === 'o')) { const k = p.join(); if (seen[k]) return ''; seen[k] = 1; } P.push([i, p]); const lab = one ? (n ? '' : `<span>${esc(i.t[lg])}<u>${i.pp ? u.open : i.x ? u.co : i.e ? u.wo : u.open}</u></span>`) : `<span>${i.e && G ? esc(G.b + ' · ' + G.t[lg]) : esc(i.t[lg])}</span>`; return `<button class="pin ${one ? 'one' : 'many'}" data-i="${i.id}" aria-label="${esc(i.t[lg])}. ${i.pp ? u.open : i.x ? u.co : i.e ? u.wo : u.open}">${lab}</button>`; })).join('') + chips(L);
  document.body.classList.toggle('few', L.length > 25); document.body.classList.toggle('gry', mode === 'o' && !sel && !oTab && !foc);
  need = true;
}
$('pins').onclick = e => { const kk = e.target.closest('[data-k]'); if (kk) { open(byId[kk.dataset.k]); return; } const n = e.target.closest('[data-g]'); if (n) { open(byPage[n.dataset.g]); return; } const b = e.target.closest('.pin'); if (!b) return; const i = byId[b.dataset.i]; if (tool()) { open(i); return; } if (sel !== i) { sel = i; openS.add('' + i.path[0]); const g = group; group = null; tree(); hint(); group = g; sel = null; open(i); } else open(i); };
function size() { W = stage.clientWidth || 1; H = stage.clientHeight || 1; if (boat) { ren.setSize(W, H); cam.aspect = W / H; if (W > 760) cam.setViewOffset(W, H, 96, 24, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); need = true; } }
new ResizeObserver(size).observe(stage); size();
let lastT = 0;
function frame(now) {
  requestAnimationFrame(frame); if (!boat) return; const dt = Math.min(.05, (now - lastT) / 1000 || .016); lastT = now;
  if (anim) { anim.t = Math.min(1, anim.t + dt / .8); const e = 1 - Math.pow(1 - anim.t, 3), s = new T3.Spherical(anim.s0.radius + (anim.s1.radius - anim.s0.radius) * e, anim.s0.phi + (anim.s1.phi - anim.s0.phi) * e, anim.s0.theta + anim.dt * e); ctl.target.lerpVectors(anim.a, anim.b, e); cam.position.setFromSpherical(s).add(ctl.target); if (anim.t >= 1) anim = null; need = true; }
  ctl.update();
  if (Math.abs(exT - ex) > 1e-3) { ex += (exT - ex) * (calm ? 1 : .2); need = true; }
  for (const k of boat.order) { const g = boat.layers[k], d = g.userData, to = state[k] === 1 && (k === 'low' || k === 'main') ? (k === 'low' ? .34 : .24) : OP[state[k]]; if (Math.abs(d.op - to) > .004) { d.op += (to - d.op) * (calm ? 1 : .22); need = true; } else d.op = to; }
  if (need) { need = false; draw(); }
}
// the panels over the view, as [left, top, right, bottom]; the layer panel first
const box = el => { const a = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return [a.left - s.left - 10, a.top - s.top - 12, a.right - s.left, a.bottom - s.top]; };
const free = () => ['lay', 'hint', 'bar'].map(k => box($(k)));
function frame3(target, dir, dist, Q, fitIt) {
  const [l, h, b] = free(), wide = W > 760, x0 = 60, x1 = wide ? l[0] - 40 : W - 60, y0 = wide ? 120 : Math.max(l[3], h[3]) + 60, y1 = b[1] - 50, c = cam.clone(), d = dir.clone().normalize(), v = new T3.Vector3(), tg = target.clone(); if (y1 - y0 < 120 || x1 - x0 < 120) return [tg, dist];
  for (let n = 0; n < 7; n++) {
    c.position.copy(tg).addScaledVector(d, dist); c.lookAt(tg); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert ? c.matrixWorldInverse.copy(c.matrixWorld).invert() : c.matrixWorldInverse.getInverse(c.matrixWorld); let a = [1e9, 1e9, -1e9, -1e9];
    Q.forEach(p => { v.copy(p).project(c); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)]; });
    const over = Math.max((a[2] - a[0]) / (x1 - x0), (a[3] - a[1]) / (y1 - y0)); if (fitIt) dist = Math.min(60, Math.max(13, dist * Math.min(1.6, Math.max(.6, over * 1.04)))); else if (over > 1) dist *= Math.min(1.4, over);
    let dx = 0, dy = 0; if (fitIt) { dx = (a[0] + a[2]) / 2 - (x0 + x1) / 2; dy = (a[1] + a[3]) / 2 - (y0 + y1) / 2; } else { dx = a[0] < x0 ? a[0] - x0 : a[2] > x1 ? a[2] - x1 : 0; dy = a[1] < y0 ? a[1] - y0 : a[3] > y1 ? a[3] - y1 : 0; }
    const k = 2 * dist * Math.tan(cam.fov * Math.PI / 360) / H, R = new T3.Vector3(), Up = new T3.Vector3(), Z = new T3.Vector3(); c.matrixWorld.extractBasis(R, Up, Z); tg.addScaledVector(R, dx * k * .9).addScaledVector(Up, -dy * k * .9);
  }
  return [tg, dist];
}
function draw() {
  for (const k of boat.order) { const g = boat.layers[k], d = g.userData; g.position.y = d.lift * ex; if (k === 'ele') g.children.forEach(c => c.position.y = c.userData.lift * ex); g.visible = d.op > .02 && !((k === 'low' || k === 'eng' || k === 'tank' || k === 'ele') && ex < .02 && boat.layers.hull.userData.op > .9 && boat.layers.main.userData.op > .9); if (d.last !== d.op) { d.last = d.op; d.mats.forEach(m => { m.opacity = m.userData.base * d.op; const tr = m.opacity < .99; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.depthWrite = d.op > .5; }); g.renderOrder = d.op < .5 ? 2 : 0; } }
  drawCab(); ren.render(scene, cam);
  const el = $('pins').children, v = new T3.Vector3(), B = free(); P.forEach(([i, p], n) => { v.copy(world(i, p)).project(cam); let x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; if (!i.id && !one1(el[n])) { const w = el[n].w = el[n].w || el[n].offsetWidth, h = el[n].h = el[n].h || el[n].offsetHeight; x = Math.max(0, Math.min(W - w - 14, x)); y = Math.max(0, y); { const o = B[0]; if (x + w + 10 > o[0] && y + 12 < o[3]) x = Math.max(0, o[0] - w - 18); } for (let k = 0, o; k < 24 && (o = B.find(q => x < q[2] && x + w > q[0] && y < q[3] && y + h > q[1])); k++) y = o[1] > H * .7 ? o[1] - h - 14 : o[3] + 3; B.push([x, y, x + w, y + h]); } el[n].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; el[n].style.visibility = v.z < 1 ? '' : 'hidden'; if (i.id ? one1(el[n]) : el[n].classList.contains('one')) { const s = el[n].firstElementChild; if (s) { const h = (s.hw = s.hw || s.offsetWidth / 2) + 6; s.style.marginLeft = Math.round(Math.max(h - x, Math.min(W - h - x, 0))) + 'px'; } } });
}
window.azDraw = draw;

// ---------- picture
let cur = null;
let shot = 0;
function showP(L, lab) { const [id, ...c] = L[shot] || L[0], g = D.PH[id]; show(img(id), g[0], g[1], !whole && c.length ? c : [0, 0, g[0], g[1]], lab); return c.length > 0; }
function open(i) { cur = i; whole = false; shot = 0; detail(); if (!$('dlg').open) $('dlg').showModal(); }
const SW = 2400, SH = 1654;
let vb = null, base = null;
function show(href, w, h, r, label) {
  const x0 = Math.max(0, r[0]), y0 = Math.max(0, r[1]), x1 = Math.min(w, r[2]), y1 = Math.min(h, r[3]); base = [x0, y0, x1 - x0, y1 - y0]; vb = base.slice(); const b = base.join(' ');
  $('pic').innerHTML = `<svg viewBox="${b}" role="img" aria-label="${esc(label)}"><svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" viewBox="${b}"><image href="${href}" width="${w}" height="${h}" preserveAspectRatio="none"/></svg></svg>`; $('zm').hidden = false;
}
const setVb = () => $('pic').firstElementChild.setAttribute('viewBox', vb.join(' '));
function zoom(f, cx, cy) { // cx, cy: the point that stays put, as fractions of the shown area
  if (!vb) return; cx = cx == null ? .5 : cx; cy = cy == null ? .5 : cy; const w = Math.min(base[2], Math.max(base[2] / 14, vb[2] / f)), k = w / vb[2], h = vb[3] * k; vb = [vb[0] + (vb[2] - w) * cx, vb[1] + (vb[3] - h) * cy, w, h]; clamp();
}
function clamp() { vb[0] = Math.min(base[0] + base[2] - vb[2], Math.max(base[0], vb[0])); vb[1] = Math.min(base[1] + base[3] - vb[3], Math.max(base[1], vb[1])); setVb(); }
const at = (x, y) => { const s = $('pic').firstElementChild.getBoundingClientRect(), k = Math.min(s.width / vb[2], s.height / vb[3]), w = vb[2] * k, h = vb[3] * k; return { k, fx: (x - s.left - (s.width - w) / 2) / w, fy: (y - s.top - (s.height - h) / 2) / h }; };
{ const P = new Map(), el = $('pic'); let d0 = 0;
  el.addEventListener('wheel', e => { if (!vb) return; e.preventDefault(); const p = at(e.clientX, e.clientY); zoom(Math.exp(-e.deltaY * .0016), p.fx, p.fy); }, { passive: false });
  el.onpointerdown = e => { if (!vb) return; P.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); d0 = 0; };
  el.onpointermove = e => { const o = P.get(e.pointerId); if (!o || !vb) return; const n = [e.clientX, e.clientY]; P.set(e.pointerId, n);
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), p = at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if (d0) zoom(d / d0, p.fx, p.fy); d0 = d; }
    else if (P.size === 1) { const k = at(0, 0).k; vb[0] -= (n[0] - o[0]) / k; vb[1] -= (n[1] - o[1]) / k; clamp(); } };
  el.onpointerup = el.onpointercancel = e => { P.delete(e.pointerId); d0 = 0; };
  el.ondblclick = e => { if (vb) { const p = at(e.clientX, e.clientY); zoom(vb[2] < base[2] * .5 ? .01 : 3, p.fx, p.fy); } };
}
$('zi').onclick = () => zoom(1.6); $('zo').onclick = () => zoom(1 / 1.6); $('z0').onclick = () => { if (vb) { vb = base.slice(); setVb(); } };
// ---------- own pictures: a coloured sketch of the place, drawn from the 3D model
const SK = { w: 1200, h: 780, c: {}, e: null }, PUBV = true;
function edges() {
  if (SK.e) return SK.e; SK.e = []; const mt = new T3.LineBasicMaterial({ color: 0x1c2f36 }), geo = new Map();
  for (const k of boat.order) { const L = []; boat.layers[k].traverse(o => { if (o.isMesh) L.push(o); }); L.forEach(o => { let g = geo.get(o.geometry); if (!g) geo.set(o.geometry, g = new T3.EdgesGeometry(o.geometry, 32)); const l = new T3.LineSegments(g, mt); l.visible = false; o.add(l); SK.e.push([k, l]); }); }
  return SK.e;
}
function snap(i) {
  if (SK.c[i.id]) return SK.c[i.id];
  const y = i.y, out = y === 'hull' || y === 'under' || y === 'sup', op = { fly: 0, sup: 0, main: 0, hull: .12, low: 1, eng: 1, tank: 1, under: 0, ele: 1 };
  if (out) Object.assign(op, { fly: 1, sup: 1, main: 1, hull: 1, under: 1, low: 0, eng: 0, tank: 0, ele: 0 }); else if (y === 'fly') Object.assign(op, { fly: 1, sup: 1, main: 1, hull: 1, low: 0, eng: 0, tank: 0, ele: 0 }); else if (y === 'main') Object.assign(op, { main: 1, sup: .12, hull: 1, low: 0, eng: 0, tank: 0 });
  const E = edges(), Q = i.p.map(p => { const q = boat.resolve(p); return new T3.Vector3(q[0] - 10.2, q[1], q[2]); }), c = Q.reduce((a, p) => a.add(p), new T3.Vector3()).multiplyScalar(1 / Q.length), sp = Math.max(...Q.map(p => p.distanceTo(c))), s = Math.abs(c.z) > .25 ? Math.sign(c.z) : 1;
  const d = y === 'hull' ? (Math.abs(c.z) < .1 || i.p[0][0] < 1.3 ? [-1, .3, .5 * s] : [-.3, .22, s]) : y === 'under' ? [-.8, -.3, .75 * s] : y === 'main' || y === 'fly' || y === 'sup' ? [-.75, .8, .55 * s] : [i.p[0][0] > 4 && i.p[0][0] < 8.2 ? .6 : -.55, 1, .5 * s];
  const cm = new T3.PerspectiveCamera(34, SK.w / SK.h, .1, 200); cm.position.copy(c).addScaledVector(new T3.Vector3(...d).normalize(), Math.max(out ? 9.5 : 7.6, sp * 3.4 + 3)); cm.lookAt(c); cm.updateMatrixWorld();
  const vis = {}, cv0 = cab.visible, pr = ren.getPixelRatio(), cw = []; cab.visible = false;
  for (const k of boat.order) { const g = boat.layers[k]; vis[k] = g.visible; g.visible = op[k] > 0; g.position.y = 0; if (k === 'ele') g.children.forEach(x => x.position.y = 0); g.renderOrder = op[k] < .5 ? 2 : 0; g.userData.mats.forEach(m => { m.opacity = m.userData.base * op[k]; const tr = m.opacity < .99; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.depthWrite = op[k] > .5; }); g.userData.last = null; }
  ren.setPixelRatio(1); ren.setSize(SK.w, SK.h, false);
  const cv = document.createElement('canvas'); cv.width = SK.w; cv.height = SK.h; const x = cv.getContext('2d'); x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, SK.w, SK.h);
  ren.render(scene, cm); x.globalAlpha = .82; x.drawImage(ren.domElement, 0, 0, SK.w, SK.h); x.globalAlpha = 1;
  // pencil lines: hidden lines are left out, and each line is drawn twice a little apart
  E.forEach(([k, l]) => { l.visible = op[k] === 1; }); boat.order.forEach(k => { if (op[k] < 1) boat.layers[k].visible = false; boat.layers[k].userData.mats.forEach(m => { m.colorWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = 1.5; m.polygonOffsetUnits = 2; cw.push(m); }); });
  ren.render(scene, cm); x.globalAlpha = .85; x.drawImage(ren.domElement, 0, 0, SK.w, SK.h); x.save(); x.globalAlpha = .4; x.translate(1.6, 1.1); x.rotate(.0012); x.drawImage(ren.domElement, 0, 0, SK.w, SK.h); x.restore(); x.globalAlpha = 1;
  cw.forEach(m => { m.colorWrite = true; m.polygonOffset = false; }); E.forEach(([, l]) => { l.visible = false; }); for (const k in vis) boat.layers[k].visible = vis[k]; cab.visible = cv0; ren.setPixelRatio(pr); size(); draw();
  const dot = (a, b, r) => { x.beginPath(); x.arc(a, b, r + 3, 0, 7); x.fillStyle = '#fff'; x.fill(); x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = '#e5141f'; x.fill(); };
  Q.forEach(q => { const v = q.clone().project(cm); dot((v.x + 1) / 2 * SK.w, (1 - v.y) / 2 * SK.h, 13); });
  // small plan of the boat with the same dots; the bow points right
  const mw = 270, k = mw / 21, ox = SK.w - mw - 24, oy = 74, hb = a => boat.half(a, boat.hs(a)); x.fillStyle = '#fffdf8'; x.strokeStyle = '#1c2f36'; x.lineWidth = 2; x.beginPath(); x.rect(ox - 12, oy - 52, mw + 24, 104); x.fill(); x.stroke();
  x.beginPath(); for (let a = 1.27; a <= 20.3; a += .3) x.lineTo(ox + a * k, oy + hb(a) * k); for (let a = 20.3; a >= 1.27; a -= .3) x.lineTo(ox + a * k, oy - hb(a) * k); x.closePath(); x.fillStyle = '#d9e9ec'; x.fill(); x.stroke();
  i.p.forEach(p => { const q = boat.resolve(p); dot(ox + q[0] * k, oy + q[2] * k, 5); });
  return SK.c[i.id] = cv.toDataURL('image/jpeg', .86);
}
const showS = i => show(snap(i), SK.w, SK.h, [0, 0, SK.w, SK.h], i.t[lg]);
function detail() {
  const i = cur, u = t(), f = i.f && D.F[i.f], [a, b, c] = i.path; $('dh').textContent = i.e ? i.c0 + ' · ' + i.t[lg] : i.t[lg];  $('dlg').classList.toggle('nop', !i.ph && !(boat && i.p.length)); $('pa').innerHTML = ''; $('ps').innerHTML = ''; $('b3').hidden = !(i.el && !i.h) && !(i.ci || []).some(k => !byId[k].h); $('b1').textContent = i.x && !i.pp ? u.cut : u.det; $('b2').textContent = i.x && !i.pp ? u.wsh : u.all;
  svBox(i); $('zi').setAttribute('aria-label', u.zi); $('zo').setAttribute('aria-label', u.zo); $('z0').textContent = u.z0;
  if (i.e) {
    vb = null; $('zm').hidden = true; $('pic').innerHTML = `<p>${u.sb} ${i.e} · ${esc(i.c0)}</p>`; if (boat && i.p.length) showS(i);
    const R = [[u.doc, u.wn + ', ' + u.sh + ' ' + i.e + ' / 158']]; if (i.p.length) R.unshift([u.loc, i.l[lg]]); R.push([u.pos, i.p.length ? u.posq[i.q] : u.noloc]); rows(R);
    links([[linked[i.e] || [], u.inm, x => x.t[lg]]]); $('b1').hidden = $('b2').hidden = true; return;
  }
  if (i.pp) {
    const c = i.fc && byId[i.fc], g = c && D.F[c.f]; if (c && c.ph) { shot = 0; showP(c.ph, c.t[lg]); } else if (boat && i.p.length) showS(i); else { vb = null; $('zm').hidden = true; $('pic').innerHTML = `<p>${i.pp || 'cu'.includes(i.q) ? u.nop.split('. ')[0] + '.' : u.nop}</p>`; }
    const R = [[u.med, u.M[i.v]], [u.src, `${i.rf}, ${u.page} ${i.pg}`]]; R.push([u.kind, c && c.ph ? c.t[lg] : u.skk]); if (i.o) R.push([u.note, i.o[lg]]); R.push([u.pos, u.posq[i.q]]); rows(R);
    $('pa').innerHTML = `<b>${u.pa}</b> <small>${i.x.length ? u.schP : u.nopath}</small>` + (i.x.length ? `<ol style="--v:${VC[i.v]}">` + i.x.map(x => { const k = D.N[x[1]].k || D.N[x[0]].k; return `<li><button ${k ? `data-i="${k}"` : 'disabled'}><span>${esc(D.N[x[0]].t[lg])} → ${esc(D.N[x[1]].t[lg])}</span><small>${esc(tl(x[2]))}</small></button></li>`; }).join('') + '</ol>' : '');
    links([[i.m.map(k => byId[k]), u.inm, x => x.t[lg]]]); $('b1').hidden = $('b2').hidden = !(c && c.ph ? c.ph[0].length > 1 : g && c.c); $('b1').setAttribute('aria-pressed', !whole); $('b2').setAttribute('aria-pressed', whole); return;
  }
  if (i.x) {
    vb = null; $('zm').hidden = true; $('pic').innerHTML = `<p>${u.load}</p>`; const g = i.c[0], N = k => k === 'L' ? i.t[lg] : D.N[k].t[lg], lst = i.x[i.x.length - 1];
    $('pic').innerHTML = `<p>${u.sb} ${g} · ${esc(byPage[g].c0)}</p>`; if (boat && i.p.length) showS(i);
    const R = [[i.v === 'S' ? u.brs : u.br, i.b || u.ns], [u.vo, i.v === 'S' ? u.sig : i.v + '\u00a0V']]; if (i.o) R.push([u.note, i.o[lg]]); R.push([u.pos, u.posq[i.q]]); rows(R);
    $('pa').innerHTML = `<b>${u.pa}</b> <small>${u.scl}</small><ol style="--v:${i.v === 'S' ? 'var(--soft)' : VC[i.v]}">` + i.x.map(x => `<li><button data-i="${byPage[x[4]].id}"><span>${esc(N(x[0]))} → ${esc(N(x[1]))}</span><small>${esc([x[2], x[3]].filter(Boolean).join(' · '))}</small><i>${esc(byPage[x[4]].c0)}</i></button></li>`).join('') + '</ol>';
    links([[(i.m || []).map(k => byId[k]), u.inm, x => x.t[lg]], [[...new Set(i.d || [])].map(p => byPage[p]), u.shs, x => x.c0 + ' · ' + x.t[lg]]]); $('b1').hidden = $('b2').hidden = true; $('b1').setAttribute('aria-pressed', !whole); $('b2').setAttribute('aria-pressed', whole); return;
  }
  const src = [...(i.ph || []).map(() => 'p'), ...(f && !PUBV ? ['f'] : []), ...(boat && i.p.length ? ['s'] : [])], sr = src[shot]; let cp = false;
  if (src.length > 1) $('ps').innerHTML = src.map((q, n) => `<button data-n="${n}" aria-pressed="${n === shot}"${q === 'p' ? ` aria-label="${esc(u.phk)} ${n + 1}"` : ''}>${q === 'p' ? `<img src="${img(i.ph[n][0])}" alt="">` : q === 'f' ? u.man : u.sk}</button>`).join('');
  if (sr === 'p') cp = showP(i.ph, i.t[lg]); else if (sr === 'f') show(img('f' + i.f), f.w, f.h, !whole && i.c ? i.c : [0, 0, f.w, f.h], i.t[lg]); else if (sr === 's') showS(i); else { vb = null; $('zm').hidden = true; $('pic').innerHTML = `<p>${u.nop}</p>`; }
  const pg = f ? f.g : i.g, R = [[u.loc, i.l[lg] + (i.p.length > 1 ? ' (' + u.locs(i.p.length) + ')' : '')], [u.src, `${D.S[a].k} ${D.S[a].c[b].s[c].n || ''}`.trim() + (f && f.n ? `, ${u.fig} ${f.n}` : '') + `, ${u.page} ${pg}` + (f && i.n ? ` (${u.n} ${i.n})` : '')]];
  R.push([u.kind, sr === 'p' ? u.phk : sr === 'f' ? u.k[i.k] : sr === 's' ? u.skk : '']); if (!sr) R.pop(); R.push([u.pos, u.posq[i.q]]); if (i.o) R.push([u.note, i.o[lg]]); rows(R);
  links([[(i.pi || []).map(k => byId[k]), u.pip, x => x.t[lg]], [i.mt || [], u.mai, x => x.t[lg] + ' · ' + GR[x.g].t[lg]], [(i.ci || []).map(k => byId[k]), u.ci, x => x.b ? x.t[lg] + ' · ' + x.b : x.t[lg]], [(i.w || []).map(p => byPage[p]), u.wd, x => x.c0 + ' · ' + x.t[lg]]]);
  $('b1').hidden = $('b2').hidden = !(sr === 'p' ? cp : sr === 'f' && i.c); $('b1').setAttribute('aria-pressed', !whole); $('b2').setAttribute('aria-pressed', whole);
}
const rows = R => $('dd').innerHTML = R.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('');
const links = G => { G = G.filter(g => g[0].length); $('lk').hidden = !G.length; $('lk').innerHTML = G.map(([L, h, name]) => `<div><b>${h}</b>` + L.map(x => `<button data-i="${x.id}">${esc(name(x))}</button>`).join('') + '</div>').join(''); };
$('lk').onclick = $('pa').onclick = e => { const b = e.target.closest('button'); if (b && tById[b.dataset.i]) { goTask(tById[b.dataset.i]); return; } if (b) { const i = byId[b.dataset.i]; if (!tool()) select(i); open(i); } };
$('b3').onclick = () => { const i = cur.x ? cur : byId[cur.ci.find(k => !byId[k].h)]; $('dlg').close(); setMode('f', true); bad.length = good.length = 0; skip.clear(); mark(i, 'b'); toolUp(true); $('tree').scrollTop = 0; if (innerWidth < 820) document.body.classList.add('nav'); };
$('ps').onclick = e => { const b = e.target.closest('button'); if (b) { shot = +b.dataset.n; whole = false; detail(); } };
$('b1').onclick = () => { whole = false; detail(); }; $('b2').onclick = () => { whole = true; detail(); };
const step = n => { const i = items[(items.indexOf(cur) + n + items.length) % items.length]; if (!tool()) select(i); open(i); };
$('pv').onclick = () => step(-1); $('nx').onclick = () => step(1); $('x').onclick = () => $('dlg').close(); $('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close(); };
$('dlg').onkeydown = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };

if (innerWidth < 820) { $('lys').hidden = true; $('layh').setAttribute('aria-expanded', false); }
texts(); if (boat) { view('p'); } else $('hint').textContent = t().noGL;
const s = byId[store.get('sel')]; if (s) select(s);
// without WebGL a click in the menu opens the picture at once
if (!boat) { const o = $('tree').onclick; $('tree').onclick = e => { const b = e.target.closest('[data-i]'); o(e); if (b && !tool()) open(byId[b.dataset.i]); }; }
requestAnimationFrame(frame);
if (DB.st === 'load') DB.load();
}

/* Wedding Welcome — prețuri, transport și calculul costurilor.
   Folosit și de formularul public (oferta.html), și de aplicație (Evenimente), ca să calculeze la fel.
   Valorile de mai jos sunt cele implicite (fictive); cele reale se modifică din aplicație → Evenimente → Prețuri și costuri. */
(function (g) {
  const OFFER_BODY_V2 = 'Bună, {prenume}!\n\nVă mulțumim că v-ați gândit la WE WELCOME pentru evenimentul din {data_eveniment}.\n\n## Cum funcționează\nLa intrare, invitații sunt întâmpinați pe un ecran elegant de chiar voi, printr-un mesaj video. Își găsesc singuri masa în câteva secunde, iar la Photo Booth își fac o amintire de luat acasă. Voi vă bucurați de petrecere, noi ne ocupăm de primire.\n\n## Oferta pentru {data_eveniment}\n{tabel_oferta}\n\nOferta este valabilă 14 zile. Pentru rezervare, vă rugăm să ne confirmați pe email (răspunzând la acest mesaj) sau pe WhatsApp.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}';
  const OFFER_BODY_V3 = 'Bună, {prenume}!\n\n# NOT YOUR USUAL WELCOME.\n**Your event just got an upgrade.**\n\nImaginează-ți că invitații tăi ajung la eveniment și sunt întâmpinați chiar de VOI… printr-un video personalizat, creat special pentru ei. Nu un simplu mesaj pe un ecran, ci o experiență digitală care îi surprinde încă de la intrare.\n\n**Welcome to the new way of saying welcome.**\n\n## How it works\n**01. You bring the party. We bring the WOW.**\nNe povestești despre evenimentul tău, iar noi revenim cu o ofertă personalizată în maximum 24 de ore. Alegi pachetul potrivit și începem pregătirile.\n\n**02. Lights, camera… WE WELCOME!**\nAici începe partea cu adevărat specială. În ziua evenimentului, filmăm și edităm videoclipurile personalizate cu voi, chiar la fața locului. Le pregătim pentru experiența digitală de la intrare, astfel încât invitații să fie întâmpinați într-un mod la care nu se așteptau.\n\n**03. Find your name. Find your table. Let’s party!**\nInvitații își caută numele pe display și descoperă instant unde sunt așezați. Fără aglomerație în jurul listelor clasice, fără întrebări repetate. Doar o experiență interactivă, simplă și cool.\n\n**04. More memories? Say CHEESE!**\nAi ales pachetul CELEBRATE sau ALL NIGHT? Photo booth-ul este inclus în preț, pentru fotografii spontane, râsete și amintiri pe care invitații tăi le vor păstra mult după ce se termină petrecerea.\n\n## Oferta pentru {data_eveniment}\n{tabel_oferta}\n\nOferta este valabilă 14 zile. Pentru rezervare, confirmă-ne pe email (răspunzând la acest mesaj) sau pe WhatsApp.\n\n## Less organizing. More celebrating.\nTu bucură-te de fiecare moment. Noi transformăm întâmpinarea invitaților într-o experiență care merită povestită.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}\n\n**Your people. Your moment. Your kind of welcome.**';
  const OFFER_BODY_V4 = 'Bună, {prenume}!\n\n# NOT YOUR USUAL WELCOME.\n**Your event just got an upgrade.**\nUn concept nou în România.\n\nImaginează-ți că invitații tăi ajung la eveniment și sunt întâmpinați chiar de VOI… printr-un video personalizat, creat special pentru ei. Nu un simplu mesaj pe un ecran, ci o experiență digitală care îi surprinde încă de la intrare.\n\n**Welcome to the new way of saying welcome.**\n\n## How it works\n**01. You bring the party. We bring the WOW.**\nNe povestești despre evenimentul tău, iar noi revenim cu o ofertă personalizată în maximum 24 de ore. Alegi pachetul potrivit și începem pregătirile.\n\n**02. Lights, camera… WE WELCOME!**\nAici începe partea cu adevărat specială. În ziua evenimentului, filmăm și edităm videoclipurile personalizate cu voi, chiar la fața locului. Le pregătim pentru experiența digitală de la intrare, astfel încât invitații să fie întâmpinați într-un mod la care nu se așteptau.\n\n**03. Find your name. Find your table. Let’s party!**\nInvitații își caută numele pe display și descoperă instant unde sunt așezați. Fără aglomerație în jurul listelor clasice, fără întrebări repetate. Doar o experiență interactivă, simplă și cool.\n\n**04. More memories? Say CHEESE!**\nAi ales pachetul CELEBRATE sau ALL NIGHT? Photo booth-ul este inclus în preț, pentru fotografii spontane, râsete și amintiri pe care invitații tăi le vor păstra mult după ce se termină petrecerea.\n\n## Oferta pentru {data_eveniment}\n{tabel_oferta}\n\nOferta este valabilă 14 zile. Pentru rezervare, confirmă-ne pe email (răspunzând la acest mesaj) sau pe WhatsApp.\n\n## Less organizing. More celebrating.\nTu bucură-te de fiecare moment. Noi transformăm întâmpinarea invitaților într-o experiență care merită povestită.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}\n\n**Your people. Your moment. Your kind of welcome.**';
  const OFFER_BODY_V5 = 'Bună, {nume},\n\nFiecare eveniment are povestea lui, iar noi ne-am gândit la o propunere care să se potrivească viziunii tale și să transforme primirea invitaților într-un moment de care să te bucuri cu adevărat. Un concept nou în România.\n\nÎn imaginea de mai jos vei găsi pachetul {pachet}, ales special pentru evenimentul tău, alături de celelalte opțiuni disponibile, astfel încât să le poți compara și să alegi varianta care ți se potrivește cel mai bine.\n\n{tabel_pachete}\n\nAi întrebări sau îți dorești câteva ajustări? Ne găsești direct pe WhatsApp. Dacă propunerea este exact ce îți dorești, răspunde la acest email cu o confirmare, iar noi ne ocupăm de rezervarea datei tale pentru anul viitor. Oferta este valabilă 14 zile de la data primirii acestui email.\n\nNoi avem grijă de primirea invitaților. Tu bucură-te de moment, de oamenii dragi și de toate complimentele care vor urma. 🥂\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}\n\n**Your people. Your moment. Your kind of welcome.**';
  const OFFER_BODY = 'Bună, {nume},\n\nFiecare eveniment are povestea lui, iar noi ne-am gândit la o propunere care să se potrivească viziunii tale și să transforme primirea invitaților într-un moment de care să te bucuri cu adevărat. Un concept nou în România.\n\nÎn imaginea de mai jos vei găsi pachetul {pachet}, ales special pentru evenimentul tău, alături de celelalte opțiuni disponibile, astfel încât să le poți compara și să alegi varianta care ți se potrivește cel mai bine.\n\n{tabel_pachete}\n\n{servicii_extra}\n\n{total_oferta}\n\nAi întrebări sau îți dorești câteva ajustări? Ne găsești direct pe WhatsApp. Dacă propunerea este exact ce îți dorești, răspunde la acest email cu o confirmare, iar noi ne ocupăm de rezervarea datei tale pentru anul viitor. Oferta este valabilă 14 zile de la data primirii acestui email.\n\nNoi avem grijă de primirea invitaților. Tu bucură-te de moment, de oamenii dragi și de toate complimentele care vor urma. 🥂\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}\n\n**Your people. Your moment. Your kind of welcome.**';
  const ACK_BODY = 'Bună, {nume},\n\nÎți mulțumim că ne-ai ales! Dacă și tu vrei ca invitații tăi să se simtă cu adevărat bineveniți, înseamnă că avem deja ceva în comun.\n\nÎn maximum 24 de ore facem cunoștință cu povestea ta și revenim cu cea mai bună ofertă pentru evenimentul tău. Ne uităm la fiecare detaliu, pentru că știm că acolo se ascunde magia.\n\nIar în ziua cea mare, noi ne ocupăm de invitați, ca tu să te poți încălzi liniștit(ă) pentru petrecere.\n\nPână atunci, dacă îți mai vine vreo idee sau ai vreo întrebare, scrie-ne oricând.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}\n\n**Your people. Your moment. Your kind of welcome.**';
  const CONFIRM_BODY = 'Bună, {prenume}!\n\nVă confirmăm rezervarea pachetului {pachet} pentru {data_eveniment}, la {locatie_completa}. Total: {total} lei.\n\nCu câteva săptămâni înainte vă vom contacta pentru lista finală a invitaților. Videoclipurile le vom realiza în ziua evenimentului.\n\nÎn ianuarie 2027 vă vom contacta pentru reconfirmare și achitarea unui avans de {procent_avans}%.\n\nVă mulțumim!\n{expeditor}\nTelefon / WhatsApp: {telefoane}';
  const RECONFIRM_BODY_V1 = 'Bună, {prenume}!\n\nRevenim, așa cum am stabilit, pentru reconfirmarea rezervării pentru {data_eveniment}, la {locatie_completa} (pachetul {pachet}, total {total} lei).\n\nPentru a păstra rezervarea, vă rugăm să achitați avansul de {procent_avans}%, adică {avans} lei, în cel mult {zile_plata} zile de la primirea acestui email (până la {termen_plata}).\n\nDetalii pentru plată: [COMPLETEAZĂ: IBAN, titular, bancă]\n\nDupă primirea avansului vă trimitem confirmarea. Pentru orice întrebare ne găsiți pe email sau pe WhatsApp.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}';
  const RECONFIRM_BODY = 'Bună, {prenume}!\n\nRevenim, așa cum am stabilit, pentru reconfirmarea rezervării pentru {data_eveniment}, la {locatie_completa} (pachetul {pachet}, total {total} lei).\n\nPentru a păstra rezervarea, vă rugăm să achitați avansul de {procent_avans}%, adică {avans} lei, în cel mult {zile_plata} zile de la primirea acestui email (până la {termen_plata}).\n\nDetalii pentru plată:\n{date_plata}\n\nDupă primirea avansului vă trimitem confirmarea. Pentru orice întrebare ne găsiți pe email sau pe WhatsApp.\n\nCu drag,\n{expeditor}\nTelefon / WhatsApp: {telefoane}';
  const DEFAULT_SETTINGS = {
    packages: [
      { id: 'esential', name: 'Welcome', hours: 3, price: 1300, modules: ['welcome', 'seating'], staffMenu: false,
        desc: 'Invitații tăi, primiți de un avatar digital, le arată locul la masă și nu-i lasă să rateze niciun moment special.' },
      { id: 'complet', name: 'Celebrate', hours: 5, price: 2600, modules: ['welcome', 'seating', 'booth'], staffMenu: false, recommended: true,
        desc: 'Îți suntem alături de la primul invitat până la felul doi.' },
      { id: 'allnight', name: 'All Night', hours: 10, price: 4200, modules: ['welcome', 'seating', 'booth'], staffMenu: true, album: true,
        desc: 'Experiența completă, de la primul invitat până la ultimul dans' }
    ],
    /* TVA stă la „pricing” ca să ajungă și în formularul public (prețul afișat clientului); restul taxelor sunt interne, la „costs”. */
    pricing: { kmRate: 2.5, roundTrip: true, maxKm: 300, vatPayer: true, vatRate: 21, pricesIncludeVat: true, albumPrice: 300, advancePct: 30, payDays: 10 },
    costs: { staffCount: 2, staffRate: 60, setupHours: 1, menuCost: 250, fuelPerKm: 1, boothConsumables: 250, equipment: 100, albumCost: 0,
      incomeTax: 1, payFee: 0, invoiceFixed: 0 },
    email: { fromEmail: 'bercescubi@gmail.com', fromName: 'WE WELCOME', notify: 'wewelcome.business@gmail.com' },
    /* Servicii extra: apar pe pagina de ofertă ca opțiuni; prețul 0 = „preț la cerere” (nu se adună la total) */
    extras: [
      { id: 'litere', name: 'Litere volumetrice luminoase pentru decoruri spectaculoase și personalizate', desc: 'Litere mari, luminoase, pentru un decor spectaculos și fotografii de neuitat.', price: 0, cost: 0 },
      { id: 'invitatii', name: 'Papetărie pentru eveniment', desc: 'Papetărie personalizată, creată în armonie cu tematica și stilul evenimentului vostru: meniuri, plicuri pentru dar și place cards.', price: 0, cost: 0 }
    ],
    /* Câmpuri proprii: „fix” = același text mereu (ex. IBAN); „ask” = îl completezi la fiecare email */
    fields: [{ key: 'date_plata', label: 'Date pentru plată (IBAN, titular, bancă)', kind: 'fix', value: '' }],
    templates: [
      { id: 'primire', name: 'Confirmare primire solicitare', status: '', autoSubmit: true, subject: 'Am primit povestea ta. Urmează partea frumoasă ✨', body: ACK_BODY },
      { id: 'oferta', name: 'Ofertă', status: 'Ofertă trimisă', subject: 'Propunerea noastră pentru evenimentul tău 🎉',
        body: OFFER_BODY },
      { id: 'confirmare', name: 'Confirmare rezervare', status: 'Confirmat', subject: 'Rezervarea pentru {data_eveniment} este confirmată',
        body: CONFIRM_BODY },
      { id: 'reconfirmare', name: 'Reconfirmare și avans', status: '', subject: 'Reconfirmare și avans pentru {data_eveniment}',
        body: RECONFIRM_BODY },
      { id: 'revenire', name: 'Revenire', status: '', subject: 'Ați avut ocazia să vă uitați pe ofertă?',
        body: 'Bună, {prenume}!\n\nRevin cu privire la oferta pentru {data_eveniment}. Dacă aveți întrebări sau doriți să ajustăm pachetul, sunt aici.\n\nCu drag,\n{expeditor}' }
    ]
  };
  const STATUSES = ['Nou', 'Contactat', 'Ofertă trimisă', 'Confirmat', 'Refuzat'];
  const MODULE_NAMES = { welcome: 'Mesaj de bun venit', seating: 'Găsește-ți masa', booth: 'Photo Booth' };

  /* Reședințele de județ (aprox.), pentru estimarea distanței de la București. */
  const COUNTIES = {
    'București': [44.43, 26.10], 'Ilfov': [44.50, 26.10], 'Alba': [46.07, 23.58], 'Arad': [46.18, 21.31], 'Argeș': [44.86, 24.87],
    'Bacău': [46.57, 26.91], 'Bihor': [47.07, 21.92], 'Bistrița-Năsăud': [47.13, 24.49], 'Botoșani': [47.75, 26.67], 'Brașov': [45.65, 25.60],
    'Brăila': [45.27, 27.96], 'Buzău': [45.15, 26.82], 'Caraș-Severin': [45.30, 21.89], 'Călărași': [44.20, 27.33], 'Cluj': [46.77, 23.59],
    'Constanța': [44.18, 28.65], 'Covasna': [45.86, 25.79], 'Dâmbovița': [44.93, 25.46], 'Dolj': [44.32, 23.80], 'Galați': [45.44, 28.05],
    'Giurgiu': [43.90, 25.97], 'Gorj': [45.04, 23.27], 'Harghita': [46.36, 25.80], 'Hunedoara': [45.88, 22.90], 'Ialomița': [44.56, 27.37],
    'Iași': [47.16, 27.59], 'Maramureș': [47.66, 23.58], 'Mehedinți': [44.63, 22.66], 'Mureș': [46.54, 24.56], 'Neamț': [46.93, 26.37],
    'Olt': [44.43, 24.37], 'Prahova': [44.94, 26.03], 'Satu Mare': [47.79, 22.89], 'Sălaj': [47.19, 23.06], 'Sibiu': [45.80, 24.15],
    'Suceava': [47.65, 26.26], 'Teleorman': [43.97, 25.33], 'Timiș': [45.75, 21.23], 'Tulcea': [45.18, 28.80], 'Vaslui': [46.64, 27.73],
    'Vâlcea': [45.10, 24.37], 'Vrancea': [45.70, 27.18]
  };
  const isLocal = county => county === 'București' || county === 'Ilfov';
  /** Km pe șosea, estimați: distanța în linie dreaptă × 1,25, rotunjit la 5 km. */
  function estimateKm(county) {
    if (!county || isLocal(county) || !COUNTIES[county]) return 0;
    const [a, b] = [COUNTIES['București'], COUNTIES[county]], R = 6371, r = x => x * Math.PI / 180;
    const h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 1.25 / 5) * 5;
  }
  /** Peste această distanță (km de la București) zona nu e acoperită: ofertă doar la cerere. 0 = fără limită. */
  const outOfArea = (km, S) => { const m = +((S && S.pricing && S.pricing.maxKm) || 0); return m > 0 && +km > m; };
  const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.').replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; };
  const yes = v => v === true || /^(da|true|1|yes)$/i.test(String(v ?? '').trim());
  /** Albumul foto: inclus în pachetul marcat (implicit All Night); la celelalte pachete cu Photo Booth se adaugă la cerere. */
  const albumIncluded = p => !!p && p.modules.includes('booth') && (p.album === true || (p.album === undefined && p.id === 'allnight'));
  function pkgOf(S, id) { return S.packages.find(p => p.id === id) || S.packages.find(p => p.name === id) || null; }
  /** Prețul pentru client, costurile și profitul unei cereri. */
  function calc(lead, S) {
    const p = pkgOf(S, lead.package);
    const price = p ? num(p.price) : 0, hours = p ? num(p.hours) : 0;
    const outside = yes(lead.outside), km = num(lead.km);
    const billedKm = outside ? km * (S.pricing.roundTrip ? 2 : 1) : 0;
    const transport = Math.round(billedKm * num(S.pricing.kmRate));
    const hasBooth = !!(p && p.modules.includes('booth')), albumIncl = albumIncluded(p);
    const albumExtra = !!p && !albumIncl && yes(lead.album) ? Math.round(num(S.pricing.albumPrice)) : 0;
    const album = albumIncl ? 'inclus' : albumExtra ? 'extra' : 'nu';
    const exSel = parseExtras(lead.extras);
    const extras = (S.extras || []).filter(x => x.id in exSel).map(x => exSel[x.id] != null ? Object.assign({}, x, { price: exSel[x.id] }) : x);
    const extrasPrice = extras.reduce((a, x) => a + Math.round(num(x.price)), 0);
    const subtotal = price + transport + albumExtra + extrasPrice;
    const dv = num(lead.discountValue);
    const discount = Math.min(subtotal, Math.round(lead.discountType === 'lei' ? dv : subtotal * dv / 100));
    const base = subtotal - discount;
    /* TVA: dacă prețurile o includ, o scoatem din total; dacă nu, se adaugă peste. */
    const Pr = S.pricing, vr = Pr.vatPayer ? num(Pr.vatRate) : 0;
    const total = Pr.vatPayer && !Pr.pricesIncludeVat ? Math.round(base * (1 + vr / 100)) : base;
    const vat = Pr.vatPayer ? (Pr.pricesIncludeVat ? Math.round(base * vr / (100 + vr)) : total - base) : 0;
    const net = total - vat;
    const C = S.costs;
    const staff = Math.round(num(C.staffCount) * num(C.staffRate) * (hours + num(C.setupHours)));
    const menu = p && p.staffMenu && !yes(lead.staffMenuByClient) ? Math.round(num(C.staffCount) * num(C.menuCost)) : 0;
    const fuel = outside ? Math.round(km * 2 * num(C.fuelPerKm)) : 0;
    const consumables = p && p.modules.includes('booth') ? num(C.boothConsumables) : 0;
    const equipment = p ? num(C.equipment) : 0;
    const albumCost = album !== 'nu' ? num(C.albumCost) : 0;
    const extrasCost = extras.reduce((a, x) => a + Math.round(num(x.cost)), 0);
    const cost = staff + menu + fuel + consumables + equipment + albumCost + extrasCost;
    /* taxe și costuri de facturare: impozit pe venit (fără TVA), comision la încasare, cost fix pe factură */
    const incomeTax = Math.round(net * num(C.incomeTax) / 100);
    const payFee = Math.round(total * num(C.payFee) / 100);
    const invoiceFee = p ? Math.round(num(C.invoiceFixed)) : 0;
    const taxes = vat + incomeTax + payFee + invoiceFee;
    const profit = total - cost - taxes;
    return { outOfArea: outOfArea(km, S), pkg: p, price, hours, outside, km, billedKm, transport, subtotal, discount, base, total, vat, vatRate: vr, vatIncluded: !!(Pr.vatPayer && Pr.pricesIncludeVat), net,
      extras, extrasPrice, extrasCost, album, albumExtra, albumCost, hasBooth, staff, menu, fuel, consumables, equipment, cost, incomeTax, payFee, invoiceFee, taxes, profit, margin: net ? profit / net : 0 };
  }
  /* ---------- emailuri frumoase: textul șablonului, cu marcaje simple, devine un email cu logo ----------
     „## Titlu” = subtitlu · „- text” = listă · „| stânga | dreapta” = rând de tabel · „**text**” = îngroșat */
  const LOGO_URL = 'https://wewelcome.ro/img/logo-light.png';
  const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inl = s => escH(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s style="color:#8a7a6c">$1</s>');
  function emailHtml(text, opt) {
    opt = opt || {};
    const lines = String(text || '').replace(/\r/g, '').split('\n'); let out = '', i = 0;
    const P = 'margin:0 0 14px;font-size:15px;line-height:1.65;color:#2f2118';
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { i++; continue; }
      const im = l.trim().match(/^\[\[imagine:([\w-]+)\|([^\]]*)\]\]$/);
      if (im) { out += opt.preview ? `<div style="margin:6px 0 18px;padding:34px 14px;border:1.5px dashed #c9b79c;border-radius:12px;text-align:center;color:#8a7a6c;font-size:14px">🖼 Imaginea „${escH(im[2])}” apare aici în email</div>`
          : `<p style="margin:6px 0 18px"><img src="cid:${im[1]}" alt="${escH(im[2])}" style="display:block;width:100%;max-width:544px;height:auto;border:0;border-radius:10px"></p>`; i++; continue; }
      if (/^#\s+/.test(l)) { out += `<h1 style="margin:8px 0 6px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:26px;letter-spacing:2px;color:#531c43">${inl(l.replace(/^#\s+/, ''))}</h1>`; i++; continue; }
      if (/^##\s+/.test(l)) { out += `<h2 style="margin:26px 0 10px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:21px;color:#531c43">${inl(l.replace(/^##\s+/, ''))}</h2>`; i++; continue; }
      if (/^\s*\|/.test(l)) {
        let rows = '';
        while (i < lines.length && /^\s*\|/.test(lines[i])) {
          const c = lines[i].trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim()); const tot = /^\*\*/.test(c[0] || '');
          rows += `<tr><td style="padding:11px 14px;border-top:1px solid #eadfcd;font-size:15px;color:#2f2118${tot ? ';background:#f6efe3' : ''}">${inl(c[0] || '')}</td><td style="padding:11px 14px;border-top:1px solid #eadfcd;text-align:right;white-space:nowrap;font-size:15px;color:${tot ? '#531c43' : '#2f2118'}${tot ? ';background:#f6efe3;font-size:17px' : ''}">${inl(c[1] || '')}</td></tr>`; i++;
        }
        out += `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #eadfcd;border-radius:10px;margin:4px 0 18px">${rows}</table>`; continue;
      }
      if (/^\s*-\s+/.test(l)) {
        let li = ''; while (i < lines.length && /^\s*-\s+/.test(lines[i])) { li += `<li style="margin:0 0 6px">${inl(lines[i].replace(/^\s*-\s+/, ''))}</li>`; i++; }
        out += `<ul style="margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.6;color:#2f2118">${li}</ul>`; continue;
      }
      let para = []; while (i < lines.length && lines[i].trim() && !/^(#{1,2}\s|\s*\||\s*-\s|\s*\[\[imagine:)/.test(lines[i])) { para.push(inl(lines[i])); i++; }
      out += `<p style="${P}">${para.join('<br>')}</p>`;
    }
    return `<div style="background:#f6efe3;padding:24px 12px;font-family:Helvetica,Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fffdf9;border-radius:16px;overflow:hidden;border-collapse:separate">
<tr><td style="background:#531c43;padding:22px 16px;text-align:center"><img src="${LOGO_URL}" alt="WE WELCOME … You celebrate." width="190" height="109" style="display:inline-block;width:190px;max-width:70%;height:auto;border:0;color:#fff;font-family:Georgia,serif"></td></tr>
<tr><td style="padding:28px 28px 14px">${out}</td></tr>
<tr><td style="padding:16px 28px 22px;border-top:1px solid #eadfcd;text-align:center;font-size:12px;color:#8a7a6c;font-family:Georgia,serif;font-style:italic">WE WELCOME · … You celebrate.</td></tr></table></div>`;
  }
  /** Varianta text simplu (pentru programele de email fără HTML). */
  const emailText = t => String(t || '').split('\n').map(l => /^\s*\|/.test(l) ? l.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim()).join(': ') : l.replace(/^#{1,2}\s+/, '')).join('\n').replace(/\*\*(.+?)\*\*/g, '$1').replace(/~~(.+?)~~/g, '$1').replace(/\[\[imagine:[\w-]+\|([^\]]*)\]\]/g, '[imagine: $1]');
  const lei = n => Math.round(num(n)).toLocaleString('ro-RO') + ' lei';
  /** Tarif cu zecimale (ex. 2,5 lei), pentru lei/km. */
  const leiRate = n => num(n).toLocaleString('ro-RO', { maximumFractionDigits: 2 }) + ' lei';
  /** Apel JSONP către scriptul Google: ocolește blocările de tip CORS. */
  g.WWJsonp = function (url, payload) {
    return new Promise((resolve, reject) => {
      const cb = '__ww' + Date.now().toString(36) + Math.floor(Math.random() * 1e6);
      const src = url + (url.includes('?') ? '&' : '?') + 'payload=' + encodeURIComponent(JSON.stringify(payload)) + '&callback=' + cb;
      if (src.length > 14000) return reject(new Error('Mesajul e prea lung pentru conexiunea de rezervă. Scurtează textul.'));
      const s = document.createElement('script'); let done = false;
      const end = () => { done = true; clearTimeout(t); delete g[cb]; s.remove(); };
      const t = setTimeout(() => { if (!done) { end(); reject(new Error('Google nu a răspuns. Verifică internetul și dacă scriptul e publicat cu acces „Oricine”.')); } }, 15000);
      g[cb] = d => { end(); resolve(d); };
      s.onerror = () => { if (!done) { end(); reject(new Error('Google a răspuns cu o pagină de eroare în loc de date. De obicei scriptul cere o autorizare nouă: în Apps Script alege funcția „setup”, apasă Run și acceptă permisiunile, apoi Deploy → Manage deployments → creion → New version → Deploy.')); } };
      s.src = src; document.head.appendChild(s);
    });
  };
  /** Apel printr-o fereastră invizibilă: un formular clasic trimis către script, iar scriptul răspunde cu postMessage.
      Merge și pe iPhone/Safari, unde cererile din pagină către Google sunt blocate. */
  g.WWFrame = function (url, payload, timeoutMs) {
    return new Promise((resolve, reject) => {
      const nonce = 'f' + Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36), name = 'wwf_' + nonce;
      const ifr = document.createElement('iframe'); ifr.name = name; ifr.title = 'conexiune'; ifr.setAttribute('aria-hidden', 'true');
      ifr.style.cssText = 'position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0';
      const form = document.createElement('form'); form.method = 'POST'; form.action = url; form.target = name; form.style.display = 'none';
      form.acceptCharset = 'UTF-8';
      [['payload', JSON.stringify(payload)], ['via', 'frame'], ['nonce', nonce]].forEach(([k, v]) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v; form.appendChild(i); });
      let done = false;
      const end = () => { done = true; clearTimeout(t); g.removeEventListener('message', onMsg); setTimeout(() => { ifr.remove(); form.remove(); }, 1500); };
      const onMsg = ev => {
        let host = ''; try { host = new URL(ev.origin).hostname; } catch (_) {}
        if (!/(^|\.)googleusercontent\.com$|^script\.google\.com$/.test(host)) return;
        const m = ev.data; if (!m || m.__ww !== nonce) return;
        end(); resolve(m.data);
      };
      const t = setTimeout(() => { if (!done) { end(); reject(new Error('fereastra: fără răspuns de la Google')); } }, timeoutMs || 12000);
      g.addEventListener('message', onMsg);
      document.body.appendChild(ifr); document.body.appendChild(form); form.submit();
    });
  };
  /** Canalul către scriptul Google. Află o singură dată (cu o citire inofensivă) ce cale merge pe acest dispozitiv:
      cerere directă, JSONP sau fereastră invizibilă, și o folosește apoi pentru tot, ca nimic să nu se trimită de două ori. */
  g.WWNet = {
    mode: null, url: '', tried: [],
    async via(m, url, payload, write) {
      if (m === 'fetch') {
        const r = write ? await fetch(url, { method: 'POST', body: JSON.stringify(payload) })
                        : await fetch(url + (url.includes('?') ? '&' : '?') + 'payload=' + encodeURIComponent(JSON.stringify(payload)));
        const t = await r.text(); try { return JSON.parse(t); } catch (_) { throw new Error('răspuns ' + r.status + ' fără date'); }
      }
      if (m === 'jsonp') return g.WWJsonp(url, payload);
      return g.WWFrame(url, payload);
    },
    /** O singură verificare odată; dacă tocmai a eșuat (în ultimele 20 de secunde), nu o repetăm imediat. */
    probe(url) {
      if (this._p && this.url === url) return this._p;
      if (this.url === url && !this.mode && this.failedAt && Date.now() - this.failedAt < 20000) return Promise.resolve(null);
      this.url = url; this.tried = [];
      this._p = (async () => {
        for (const m of ['fetch', 'jsonp', 'frame']) {
          try { const d = await this.via(m, url, { action: 'config' }, false); if (d && d.ok) { this.mode = m; this.failedAt = 0; return m; } this.tried.push(m + ': ' + ((d && d.error) || 'fără date')); }
          catch (e) { this.tried.push(m + ': ' + String(e && e.message || e).slice(0, 80)); }
        }
        this.mode = null; this.failedAt = Date.now(); return null;
      })().finally(() => { this._p = null; });
      return this._p;
    },
    /** write = acțiune care schimbă ceva (cerere nouă, salvare, email): nu se repetă pe altă cale dacă prima a eșuat. */
    async call(url, payload, write) {
      if (!this.mode || this.url !== url) await this.probe(url);
      if (!this.mode) throw new Error('Google nu poate fi contactat de pe acest dispozitiv (' + this.tried.join(' · ') + ')');
      try { return await this.via(this.mode, url, payload, write); }
      catch (e) {
        if (write) throw e;
        const m = this.mode; await this.probe(url);           // de exemplu s-a schimbat rețeaua: căutăm din nou calea
        if (!this.mode || this.mode === m) throw e;
        return this.via(this.mode, url, payload, false);
      }
    }
  };
  /** Serviciile extra ale unei cereri: „litere,invitatii” sau cu preț stabilit pentru client: „litere:500,invitatii”. */
  function parseExtras(s) { const o = {}; String(s || '').split(',').map(x => x.trim()).filter(Boolean).forEach(x => { const [id, p] = x.split(':'); o[id.trim()] = p != null && p.trim() !== '' && isFinite(+p) ? +p : null; }); return o; }
  function joinExtras(o) { return Object.keys(o).map(id => o[id] != null ? id + ':' + o[id] : id).join(','); }
  g.WWPricing = { parseExtras, joinExtras, ACK_BODY, OFFER_BODY_V4, OFFER_BODY_V5, RECONFIRM_BODY, RECONFIRM_BODY_V1, emailHtml, emailText, OFFER_BODY, OFFER_BODY_V2, OFFER_BODY_V3, CONFIRM_BODY, RECONFIRM_BODY, outOfArea, DEFAULT_SETTINGS, STATUSES, MODULE_NAMES, COUNTIES, isLocal, estimateKm, calc, pkgOf, albumIncluded, num, yes, lei, leiRate };
})(typeof window !== 'undefined' ? window : globalThis);

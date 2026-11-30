window.AMINI_CONTENT = {
  ro: {
    nav: { projects: 'Proiecte', approach: 'Cum colaborăm', contact: 'Contact' },
    hero: { eyebrow: 'AMINI · PROIECTE PERSONALIZATE', title: 'Idei care prind formă.', description: 'Obiecte imprimate 3D, create în jurul ideii tale. Descoperă lucrările Amini și hai să discutăm despre următorul tău proiect.', cta: 'Discută proiectul tău', secondary: 'Vezi proiectele' },
    intro: { eyebrow: 'PENTRU BRANDURI ȘI AFACERI', title: 'De la idee la obiect.', body: 'Fie că ai un concept clar sau doar o direcție, putem explora împreună forma, dimensiunea și aspectul unui obiect potrivit proiectului tău. Fiecare propunere începe cu o conversație.' },
    projects: { eyebrow: 'PORTOFOLIU', title: 'Idei devenite obiecte.', description: 'O selecție vizuală de lucrări care arată posibilitățile imprimării 3D.', filters: [{ id: 'all', label: 'Toate' }], items: [] },
    process: { eyebrow: 'COLABORARE', title: 'Simplu, pas cu pas.', steps: [
      { number: '01', title: 'Ne povestești ideea', body: 'Spune-ne ce îți imaginezi, unde va fi folosit obiectul și ce cantitate ai în vedere.' },
      { number: '02', title: 'Explorăm posibilitățile', body: 'Discutăm forma, dimensiunile și aspectul, în funcție de nevoile proiectului.' },
      { number: '03', title: 'Stabilim detaliile', body: 'Clarificăm împreună soluția, costurile și calendarul înainte de a merge mai departe.' }
    ] },
    contact: { eyebrow: 'HAI SĂ VORBIM', title: 'Ce ai vrea să creăm?', body: 'Trimite-ne câteva detalii despre idee, cantitate și termenul dorit. Revenim cu întrebările potrivite pentru a înțelege proiectul.', email: 'irina.paun1998@gmail.com', label: 'Scrie-ne despre proiect' },
    footer: { note: 'Obiecte create strat cu strat.' }
  },
  en: {
    nav: { projects: 'Projects', approach: 'How we work', contact: 'Contact' },
    hero: { eyebrow: 'AMINI · CUSTOM PROJECTS', title: 'Ideas taking shape.', description: '3D-printed objects built around your idea. Explore Amini’s work and tell us about your next project.', cta: 'Discuss your project', secondary: 'Explore projects' },
    intro: { eyebrow: 'FOR BRANDS AND BUSINESSES', title: 'From idea to object.', body: 'Whether you have a clear concept or a starting point, we can explore the shape, size and appearance of an object suited to your project. Every proposal begins with a conversation.' },
    projects: { eyebrow: 'PORTFOLIO', title: 'Ideas made tangible.', description: 'A visual selection of work showing the possibilities of 3D printing.', filters: [{ id: 'all', label: 'All' }], items: [] },
    process: { eyebrow: 'WORKING TOGETHER', title: 'A simple way forward.', steps: [
      { number: '01', title: 'Tell us your idea', body: 'Share what you have in mind, where the object will be used and the quantity you need.' },
      { number: '02', title: 'Explore the possibilities', body: 'We discuss shape, dimensions and appearance in relation to your project.' },
      { number: '03', title: 'Agree on the details', body: 'Together we clarify the solution, costs and timing before moving forward.' }
    ] },
    contact: { eyebrow: 'LET’S TALK', title: 'What shall we create?', body: 'Send us a few details about your idea, quantity and desired timeline. We’ll follow up with questions to understand your project.', email: 'irina.paun1998@gmail.com', label: 'Tell us about your project' },
    footer: { note: 'Objects created layer by layer.' }
  }
};
window.AMINI_CONTENT.ro.projects.filters = [{id:'all',label:'Toate'},{id:'objects',label:'Obiecte'},{id:'awards',label:'Trofee'},{id:'display',label:'Display'}];
window.AMINI_CONTENT.en.projects.filters = [{id:'all',label:'All'},{id:'objects',label:'Objects'},{id:'awards',label:'Awards'},{id:'display',label:'Display'}];
window.AMINI_CONTENT.ro.projects.items = [
{id:'tower',title:'Turnuri Buongiorno',category:'objects',categoryLabel:'Obiecte',image:'assets/tower-context.jpg',alt:'Două obiecte în formă de turn, cu inscripția Buongiorno, pe o masă',description:'Forme inspirate de un turn, fotografiate pe o masă alături de preparate.',details:['Formă arhitecturală','Inscripție integrată']},
{id:'octopus',title:'Caracatiță Buongiorno',category:'objects',categoryLabel:'Obiecte',image:'assets/sculpture.jpg',alt:'Sculptură portocalie în formă de caracatiță, pe un soclu cu inscripția Buongiorno',description:'O sculptură expresivă, cu tentacule detaliate și soclu inscripționat.',details:['Formă figurativă','Soclu personalizat']},
{id:'trophy',title:'Cupa Marian Drăgulescu',category:'awards',categoryLabel:'Trofee',image:'assets/trophy.jpg',alt:'Trofeu cu o siluetă de gimnast într-un cerc auriu, pe soclu negru inscripționat',description:'O siluetă de gimnastă încadrată de un cerc, pe un soclu inscripționat.',details:['Siluetă figurativă','Inscripție pe soclu']},
{id:'table-sign',title:'Semn de masă',category:'display',categoryLabel:'Display',image:'assets/table-branding.jpg',alt:'Două semne circulare roșii cu litera g, montate pe suporturi',description:'Semne circulare cu literă grafică, susținute de baze compacte.',details:['Element grafic','Suport de masă']},
{id:'display',title:'Display cu etaje',category:'display',categoryLabel:'Display',image:'assets/display.jpg',alt:'Display negru cu mai multe etaje, fotografiat pe o tejghea',description:'O structură neagră cu etaje, fotografiată într-un spațiu comercial.',details:['Formă geometrică','Etaje deschise']},
{id:'blue-awards',title:'Semne de masă · Pescăruș',category:'display',categoryLabel:'Display',image:'assets/blue-awards.jpg',alt:'Grup de obiecte albastre pe tije și socluri pătrate',description:'Un grup de piese albastre cu forme fluide, montate pe socluri.',details:['Formă organică','Socluri inscripționate']},
{id:'flowers',title:'Vază și flori',category:'objects',categoryLabel:'Obiecte',image:'assets/floral-vase.jpg',alt:'Aranjament floral alb într-o vază bej cu formă sculpturală',description:'O vază cu formă sculpturală, fotografiată cu un aranjament floral.',details:['Formă sculpturală','Context floral']},
{id:'green-set',title:'Set în verde',category:'objects',categoryLabel:'Obiecte',image:'assets/branded-set.jpg',alt:'Set de obiecte verzi și albe, inclusiv o lampă, pe o masă',description:'O selecție de obiecte în verde și alb, reunite într-un set.',details:['Paletă cromatică unitară','Obiecte complementare']}
];
window.AMINI_CONTENT.en.projects.items = [
{id:'tower',title:'Buongiorno towers',category:'objects',categoryLabel:'Objects',image:'assets/tower-context.jpg',alt:'Two tower-shaped objects marked Buongiorno on a table',description:'Tower-inspired forms photographed on a table alongside food.',details:['Architectural form','Integrated lettering']},
{id:'octopus',title:'Buongiorno octopus',category:'objects',categoryLabel:'Objects',image:'assets/sculpture.jpg',alt:'Orange octopus sculpture on a base marked Buongiorno',description:'An expressive sculpture with detailed tentacles and a lettered base.',details:['Figurative form','Custom base']},
{id:'trophy',title:'Marian Drăgulescu Cup',category:'awards',categoryLabel:'Awards',image:'assets/trophy.jpg',alt:'Trophy with the figure of a gymnast inside a gold circle on a lettered black base',description:'A gymnast’s silhouette framed by a circle, on an inscribed base.',details:['Figurative silhouette','Inscribed base']},
{id:'table-sign',title:'Table sign',category:'display',categoryLabel:'Display',image:'assets/table-branding.jpg',alt:'Two red circular signs with the letter g, mounted on stands',description:'Circular signs with a graphic letter, supported by compact bases.',details:['Graphic element','Tabletop stand']},
{id:'display',title:'Tiered display',category:'display',categoryLabel:'Display',image:'assets/display.jpg',alt:'Black tiered display photographed on a retail counter',description:'A black tiered structure photographed in a commercial setting.',details:['Geometric form','Open tiers']},
{id:'blue-awards',title:'Table signs · Pescăruș',category:'display',categoryLabel:'Display',image:'assets/blue-awards.jpg',alt:'Group of blue objects mounted on rods and square bases',description:'A group of blue pieces with fluid forms, mounted on bases.',details:['Organic form','Inscribed bases']},
{id:'flowers',title:'Vase and flowers',category:'objects',categoryLabel:'Objects',image:'assets/floral-vase.jpg',alt:'White flower arrangement in a sculptural beige vase',description:'A sculptural vase photographed with a floral arrangement.',details:['Sculptural form','Floral setting']},
{id:'green-set',title:'Set in green',category:'objects',categoryLabel:'Objects',image:'assets/branded-set.jpg',alt:'A set of green and white objects, including a lamp, on a table',description:'A selection of green and white objects brought together as a set.',details:['Coordinated palette','Complementary objects']}
];

// User-supplied project annotations, 2026-11-30, supersede visual inferences.
for (const locale of ['ro', 'en']) {
  const ro = locale === 'ro';
  const items = window.AMINI_CONTENT[locale].projects.items;
  const set = (id, fields) => Object.assign(items.find(item => item.id === id), fields);
  set('tower', ro ? {title:'Râșnițe · Buongiorno',alt:'Râșnițe în formă de Turnul din Pisa, cu inscripția Buongiorno, pe o masă',description:'Râșnițe funcționale pentru sare și piper, inspirate de Turnul din Pisa.',details:['Sare și piper','Formă arhitecturală']} : {title:'Grinders · Buongiorno',alt:'Leaning Tower of Pisa-shaped grinders marked Buongiorno on a table',description:'Functional salt and pepper grinders inspired by the Leaning Tower of Pisa.',details:['Salt and pepper','Architectural form']});
  set('octopus', ro ? {title:'Caracatiță · Buongiorno',description:'Sculptură pictată cu aerograful pentru o campanie dedicată fructelor de mare.',details:['Pictură cu aerograf','Campanie fructe de mare']} : {title:'Octopus · Buongiorno',description:'An airbrush-painted sculpture for a seafood campaign.',details:['Airbrush painted','Seafood campaign']});
  set('trophy', ro ? {title:'Trofee · Cupa Marian Drăgulescu',description:'Trofee pentru competiția de gimnastică Cupa Marian Drăgulescu, cu o siluetă de gimnast încadrată de un cerc.',details:['Competiție de gimnastică','Soclu inscripționat']} : {title:'Awards · Marian Drăgulescu Cup',description:'Awards for the Marian Drăgulescu Cup gymnastics competition, featuring the figure of a gymnast framed by a circle.',details:['Gymnastics competition','Inscribed base']});
  set('table-sign', ro ? {title:'Semne de masă · City Grill',description:'Semne de masă circulare, personalizate pentru City Grill.',details:['Identitate vizuală','Suport de masă']} : {title:'Table signs · City Grill',description:'Circular table signs personalized for City Grill.',details:['Visual identity','Tabletop stand']});
  set('blue-awards', ro ? {id:'seagull-signs',title:'Semne de masă · Pescăruș',category:'display',categoryLabel:'Display',alt:'Grup de semne de masă albastre în formă de pescăruș, pe tije și socluri',description:'Semne de masă în formă de pescăruș, personalizate pentru Pescăruș.',details:['Formă de pescăruș','Suport de masă']} : {id:'seagull-signs',title:'Table signs · Pescăruș',category:'display',categoryLabel:'Display',alt:'Group of blue seagull-shaped table signs on rods and bases',description:'Seagull-shaped table signs personalized for Pescăruș.',details:['Seagull form','Tabletop stand']});
  set('flowers', ro ? {title:'Ghivece XL · Băiatu’ cu Flori',description:'Ghivece XL personalizate pentru Băiatu’ cu Flori, prezentate alături de aranjamente florale.',details:['Dimensiune XL','Formă sculpturală']} : {title:'XL flower pots · Băiatu’ cu Flori',description:'Custom XL flower pots for Băiatu’ cu Flori, shown with floral arrangements.',details:['XL size','Sculptural form']});
  set('green-set', ro ? {title:'Cadouri personalizate · Fundația APAN',description:'Produse Amini personalizate pentru Fundația APAN, Asociația Pacienților cu Afecțiuni Neurodegenerative.',details:['Produse Amini','Cadouri personalizate']} : {title:'Personalized gifts · Fundația APAN',description:'Personalized Amini products for Fundația APAN, the Association of Patients with Neurodegenerative Conditions.',details:['Amini products','Personalized gifts']});
  items.push(ro ? {id:'gymstars',title:'Accesorii de carte · GymStars',category:'objects',categoryLabel:'Obiecte',image:'assets/bookmarks.png',alt:'Trei accesorii de carte ilustrate cu siluete de gimnaste',description:'Accesorii de carte personalizate pentru competiția de gimnastică GymStars.',details:['Ilustrații cu gimnaste','Personalizare']} : {id:'gymstars',title:'Book accessories · GymStars',category:'objects',categoryLabel:'Objects',image:'assets/bookmarks.png',alt:'Three book accessories illustrated with gymnast silhouettes',description:'Custom book accessories for the GymStars gymnastics competition.',details:['Gymnast illustrations','Personalization']});
}

// Buyer-facing taxonomy groups projects by practical use.
for (const locale of ['ro', 'en']) {
  const ro = locale === 'ro';
  const c = window.AMINI_CONTENT[locale];
  c.hero.eyebrow = ro ? 'AMINI · PENTRU BRANDURI ȘI AFACERI' : 'AMINI · FOR BRANDS AND BUSINESSES';
  c.hero.description = ro ? 'Obiecte personalizate, imprimate 3D pentru branduri și afaceri. Descoperă proiectele Amini și spune-ne ce vrei să creezi.' : 'Custom 3D-printed objects for brands and businesses. Explore Amini projects and tell us what you want to create.';
  c.projects.filters = ro ? [{id:'all',label:'Toate'},{id:'hospitality',label:'HoReCa'},{id:'awards',label:'Trofee'},{id:'display',label:'Display'},{id:'gifts',label:'Cadouri și obiecte'}] : [{id:'all',label:'All'},{id:'hospitality',label:'Hospitality'},{id:'awards',label:'Awards'},{id:'display',label:'Display'},{id:'gifts',label:'Gifts and objects'}];
  for (const item of c.projects.items) {
    if (['tower','octopus','table-sign','seagull-signs'].includes(item.id)) { item.category='hospitality'; item.categoryLabel=ro?'HoReCa':'Hospitality'; }
    else if (['green-set','gymstars'].includes(item.id)) { item.category='gifts'; item.categoryLabel=ro?'Cadouri și obiecte':'Gifts and objects'; }
    else if (item.id === 'flowers') { item.category='display'; item.categoryLabel='Display'; }
  }
}

/* Soumission — devis et factures TPS/TVQ. © zito7. All rights reserved. */
(() => {
'use strict';

/* ---------------- i18n ---------------- */
const UI = {
  fr: {
    skip:'Aller au contenu', myDocs:'Mes documents', newQuote:'+ Soumission', newInvoice:'+ Facture',
    tabEdit:'Modifier', tabPreview:'Aperçu', quote:'Soumission', invoice:'Facture', number:'Numéro', date:'Date',
    validUntil:"Valide jusqu'au", dueDate:'Échéance', status:'Statut', docLang:'Langue du document',
    secBiz:'Votre entreprise', savedOnce:'enregistrée une fois pour tous vos documents', bizName:"Nom de l'entreprise",
    address:'Adresse', phone:'Téléphone', email:'Courriel', gstNo:'No TPS', qstNo:'No TVQ', rbq:'Licence RBQ (facultatif)',
    accent:'Couleur', uploadLogo:'Téléverser un logo', remove:'Retirer',
    payNote:'Modalités de paiement (affichées sur les factures)', secClient:'Client', clientName:'Nom du client',
    project:'Projet / chantier', secItems:'Lignes', desc:'Description', qty:'Qté', unit:'Unité', price:'Prix', tax:'Tx',
    addItem:'+ Ajouter une ligne', addSection:'+ Titre de section', secTax:'Taxes et conditions', province:'Province du client',
    discount:'Rabais (%)', deposit:'Acompte demandé (%)', paid:'Déjà payé ($)', notes:'Notes et conditions',
    secSign:'Acceptation du client',
    signHelp:"Envoyez un lien à votre client : il voit la soumission, la signe sur son téléphone et vous renvoie le lien signé. Aucun serveur, aucun compte.",
    makeLink:'Créer le lien de signature', signHere:'Faire signer sur cet appareil', linkLabel:'Lien à envoyer', copy:'Copier',
    sendEmail:'Envoyer par courriel', pasteSigned:'Coller un lien signé reçu', import:'Importer', printPdf:'Imprimer / PDF',
    convert:'Convertir en facture', duplicate:'Dupliquer', acceptTitle:'Accepter cette soumission', yourName:'Votre nom',
    signBelow:'Signez dans le cadre', clear:'Effacer', agree:"J'accepte les travaux, les prix et les conditions ci-dessus.",
    acceptBtn:'Signer et accepter', thanks:"Merci ! C'est signé.", sendBack:"Renvoyez ce lien à l'entreprise pour confirmer :",
    printCopy:'Imprimer ma copie', madeWith:'Fait avec Soumission — créez les vôtres gratuitement', search:'Rechercher un client, un numéro…',
    all:'Tous', quotes:'Soumissions', invoices:'Factures', unpaid:'Factures impayées', backup:'Sauvegarder (JSON)',
    restore:'Restaurer', csv:'Exporter CSV (comptable)', cancel:'Annuler',
    privacy:'Vos données restent dans ce navigateur. Aucun compte, aucun suivi.',
    importMismatch:'Refusé : le contenu signé ne correspond pas à votre soumission (modifiée par quelqu’un, ou par vous après l’envoi). Renvoyez un nouveau lien.',
    externalWarn:'Importée depuis un lien externe : vérifiez les prix avant de vous y fier.',
    privacyLink:'Politique de confidentialité', wipe:'Effacer toutes mes données', wipeTitle:'Effacer toutes vos données ?',
    wipeText:"Tous vos documents, votre profil d'entreprise et votre logo seront supprimés de ce navigateur. Cette action est définitive. Nous n'avons aucune copie : rien n'est stocké ailleurs.",
    wipeBackup:"Sauvegarder d'abord (JSON)", wipeOk:'Oui, tout effacer', wiped:'Toutes vos données ont été effacées.',
    st_draft:'Brouillon', st_sent:'Envoyée', st_accepted:'Acceptée', st_refused:'Refusée', st_paid:'Payée', st_overdue:'En retard',
    subtotal:'Sous-total', total:'Total', balance:'Solde',
    taxHintQC:'Québec : TPS 5 % + TVQ 9,975 %, calculées séparément sur le montant taxable. Vérifiez les taux en vigueur.',
    taxHintNone:'Aucune taxe facturée (petit fournisseur non inscrit ou exportation).',
    taxHintOther:'Taux de la province du client (lieu de fourniture). Vérifiez les taux en vigueur.',
    open:'Ouvrir', del:'Supprimer', deleted:'Document supprimé', undo:'Annuler', copied:'Lien copié',
    linkMade:'Lien prêt à envoyer', imported:'Signature importée : soumission acceptée ✔', importBad:'Lien signé invalide',
    importUnknown:'Soumission ajoutée à vos documents (acceptée)', converted:'Facture créée à partir de la soumission',
    duplicated:'Copie créée', restored:'Documents restaurés', restoreBad:'Fichier de sauvegarde invalide',
    needName:'Écrivez votre nom.', needSig:'Signez dans le cadre.', needAgree:'Cochez la case pour accepter.',
    signed:'Signé par', notSigned:'pas encore signée', emptyDocs:'Aucun document pour ce filtre.',
    statOpen:'Soumissions ouvertes', statUnpaid:'À recevoir', statYear:'Facturé cette année',
    newLine:'Nouvelle ligne', sectionTitle:'Titre de section', taxable:'taxable',
    cmLeadQ:'Voici votre soumission. Lisez-la, puis signez en bas pour l’accepter.',
    cmLeadI:'Voici votre facture.', cmSignedAlready:'Cette soumission a déjà été signée.',
    linkTooBig:'Le logo est exclu du lien pour le garder court.', logoTooBig:'Image trop lourde (max. 1,5 Mo).',
    example:'Exemple', mailSubjQ:'Soumission', mailSubjI:'Facture', mailBody:'Bonjour,\n\nVoici le lien pour consulter et signer la soumission :\n',
    mailBack:'Bonjour,\n\nVoici la soumission signée :\n', lineN:'Ligne', delLine:'Supprimer la ligne',
    otherDevice:'Signé sur cet appareil', convertedFrom:'Convertie de la soumission'
  },
  en: {
    skip:'Skip to content', myDocs:'My documents', newQuote:'+ Quote', newInvoice:'+ Invoice',
    tabEdit:'Edit', tabPreview:'Preview', quote:'Quote', invoice:'Invoice', number:'Number', date:'Date',
    validUntil:'Valid until', dueDate:'Due date', status:'Status', docLang:'Document language',
    secBiz:'Your business', savedOnce:'saved once for all your documents', bizName:'Business name',
    address:'Address', phone:'Phone', email:'Email', gstNo:'GST no.', qstNo:'QST no.', rbq:'RBQ licence (optional)',
    accent:'Colour', uploadLogo:'Upload a logo', remove:'Remove',
    payNote:'Payment terms (shown on invoices)', secClient:'Client', clientName:'Client name',
    project:'Project / job site', secItems:'Line items', desc:'Description', qty:'Qty', unit:'Unit', price:'Price', tax:'Tx',
    addItem:'+ Add a line', addSection:'+ Section title', secTax:'Taxes & terms', province:"Client's province",
    discount:'Discount (%)', deposit:'Deposit requested (%)', paid:'Already paid ($)', notes:'Notes & terms',
    secSign:'Client acceptance',
    signHelp:'Send your client a link: they view the quote, sign it on their phone and send the signed link back. No server, no account.',
    makeLink:'Create signing link', signHere:'Sign on this device', linkLabel:'Link to send', copy:'Copy',
    sendEmail:'Send by email', pasteSigned:'Paste a signed link you received', import:'Import', printPdf:'Print / PDF',
    convert:'Convert to invoice', duplicate:'Duplicate', acceptTitle:'Accept this quote', yourName:'Your name',
    signBelow:'Sign inside the box', clear:'Clear', agree:'I accept the work, prices and terms above.',
    acceptBtn:'Sign and accept', thanks:'Thank you! It’s signed.', sendBack:'Send this link back to the business to confirm:',
    printCopy:'Print my copy', madeWith:'Made with Soumission — create yours for free', search:'Search a client, a number…',
    all:'All', quotes:'Quotes', invoices:'Invoices', unpaid:'Unpaid invoices', backup:'Back up (JSON)',
    restore:'Restore', csv:'Export CSV (bookkeeping)', cancel:'Cancel',
    privacy:'Your data stays in this browser. No account, no tracking.',
    importMismatch:'Refused: the signed content does not match your quote (changed by someone, or by you after sending). Send a new link.',
    externalWarn:'Imported from an outside link: check the prices before relying on it.',
    privacyLink:'Privacy policy', wipe:'Erase all my data', wipeTitle:'Erase all your data?',
    wipeText:'All your documents, your business profile and your logo will be deleted from this browser. This cannot be undone. We have no copy: nothing is stored anywhere else.',
    wipeBackup:'Back up first (JSON)', wipeOk:'Yes, erase everything', wiped:'All your data has been erased.',
    st_draft:'Draft', st_sent:'Sent', st_accepted:'Accepted', st_refused:'Declined', st_paid:'Paid', st_overdue:'Overdue',
    subtotal:'Subtotal', total:'Total', balance:'Balance',
    taxHintQC:'Quebec: GST 5% + QST 9.975%, each computed on the taxable amount. Check current rates.',
    taxHintNone:'No tax charged (unregistered small supplier or export).',
    taxHintOther:"Rates of the client's province (place of supply). Check current rates.",
    open:'Open', del:'Delete', deleted:'Document deleted', undo:'Undo', copied:'Link copied',
    linkMade:'Link ready to send', imported:'Signature imported: quote accepted ✔', importBad:'Invalid signed link',
    importUnknown:'Quote added to your documents (accepted)', converted:'Invoice created from the quote',
    duplicated:'Copy created', restored:'Documents restored', restoreBad:'Invalid backup file',
    needName:'Type your name.', needSig:'Sign inside the box.', needAgree:'Tick the box to accept.',
    signed:'Signed by', notSigned:'not signed yet', emptyDocs:'No documents for this filter.',
    statOpen:'Open quotes', statUnpaid:'Receivable', statYear:'Invoiced this year',
    newLine:'New line', sectionTitle:'Section title', taxable:'taxable',
    cmLeadQ:'Here is your quote. Read it, then sign at the bottom to accept.',
    cmLeadI:'Here is your invoice.', cmSignedAlready:'This quote has already been signed.',
    linkTooBig:'The logo is left out of the link to keep it short.', logoTooBig:'Image too large (max 1.5 MB).',
    example:'Example', mailSubjQ:'Quote', mailSubjI:'Invoice', mailBody:'Hello,\n\nHere is the link to view and sign the quote:\n',
    mailBack:'Hello,\n\nHere is the signed quote:\n', lineN:'Line', delLine:'Delete line',
    otherDevice:'Signed on this device', convertedFrom:'Converted from quote'
  }
};
const PAPER = {
  fr: { quote:'Soumission', invoice:'Facture', no:'No', date:'Date', valid:"Valide jusqu'au", due:'Échéance',
    to:'Préparée pour', billTo:'Facturer à', project:'Projet', desc:'Description', qty:'Qté', unit:'Unité', price:'Prix unitaire',
    amount:'Montant', subtotal:'Sous-total', discount:'Rabais', total:'Total', deposit:'Acompte demandé', paid:'Payé',
    balance:'Solde à payer', notes:'Notes et conditions', payment:'Paiement', bizSig:"Pour l'entreprise", cliSig:'Acceptation du client',
    signedOn:'Signé le', exempt:'non taxable', reg:'Inscriptions', page:'Merci de votre confiance !',
    stamp_paid:'PAYÉE', stamp_accepted:'ACCEPTÉE', stamp_refused:'REFUSÉE', rbq:'RBQ' },
  en: { quote:'Quote', invoice:'Invoice', no:'No.', date:'Date', valid:'Valid until', due:'Due date',
    to:'Prepared for', billTo:'Bill to', project:'Project', desc:'Description', qty:'Qty', unit:'Unit', price:'Unit price',
    amount:'Amount', subtotal:'Subtotal', discount:'Discount', total:'Total', deposit:'Deposit requested', paid:'Paid',
    balance:'Balance due', notes:'Notes & terms', payment:'Payment', bizSig:'For the business', cliSig:'Client acceptance',
    signedOn:'Signed on', exempt:'tax exempt', reg:'Registrations', page:'Thank you for your business!',
    stamp_paid:'PAID', stamp_accepted:'ACCEPTED', stamp_refused:'DECLINED', rbq:'RBQ' }
};

/* Canadian sales tax by province of supply (rates in % ; editable later if laws change) */
const PROV = {
  QC:{fr:'Québec',en:'Quebec',t:[['TPS','GST',5],['TVQ','QST',9.975]]},
  ON:{fr:'Ontario',en:'Ontario',t:[['TVH','HST',13]]},
  NB:{fr:'Nouveau-Brunswick',en:'New Brunswick',t:[['TVH','HST',15]]},
  NS:{fr:'Nouvelle-Écosse',en:'Nova Scotia',t:[['TVH','HST',14]]},
  PE:{fr:'Île-du-Prince-Édouard',en:'Prince Edward Island',t:[['TVH','HST',15]]},
  NL:{fr:'Terre-Neuve-et-Labrador',en:'Newfoundland and Labrador',t:[['TVH','HST',15]]},
  MB:{fr:'Manitoba',en:'Manitoba',t:[['TPS','GST',5],['TVD','RST',7]]},
  SK:{fr:'Saskatchewan',en:'Saskatchewan',t:[['TPS','GST',5],['TVP','PST',6]]},
  AB:{fr:'Alberta',en:'Alberta',t:[['TPS','GST',5]]},
  BC:{fr:'Colombie-Britannique',en:'British Columbia',t:[['TPS','GST',5],['TVP','PST',7]]},
  YT:{fr:'Yukon',en:'Yukon',t:[['TPS','GST',5]]},
  NT:{fr:'Territoires du Nord-Ouest',en:'Northwest Territories',t:[['TPS','GST',5]]},
  NU:{fr:'Nunavut',en:'Nunavut',t:[['TPS','GST',5]]},
  XX:{fr:'Aucune taxe',en:'No tax',t:[]}
};
const STATUSES = { quote:['draft','sent','accepted','refused'], invoice:['draft','sent','paid'] };

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const money = (n, lang) => new Intl.NumberFormat(lang === 'en' ? 'en-CA' : 'fr-CA', { style:'currency', currency:'CAD' }).format(n || 0);
const qtyFmt = (n, lang) => new Intl.NumberFormat(lang === 'en' ? 'en-CA' : 'fr-CA', { maximumFractionDigits:3 }).format(n || 0);
const pctFmt = (n, lang) => new Intl.NumberFormat(lang === 'en' ? 'en-CA' : 'fr-CA', { maximumFractionDigits:3 }).format(n) + (lang === 'en' ? '%' : ' %');
const dateFmt = (iso, lang) => { if (!iso) return ''; const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? '' : d.toLocaleDateString(lang === 'en' ? 'en-CA' : 'fr-CA', { year:'numeric', month:'long', day:'numeric' }); };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
};

/* ---------------- input hardening ---------------- */
// Everything that comes from a link, a backup file or storage goes through these before use.
const BIDI = /[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g; // invisible direction overrides (spoofing)
const S = (v, max = 300) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '').replace(BIDI, '').slice(0, max);
const N = v => { const n = num(v); return Math.abs(n) < 1e9 ? n : 0; };
const ISO = v => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) ? v : '';
const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
const IMG_RE = /^data:image\/(png|jpeg|webp|svg\+xml)[;,]/;
function cleanSig(g) {
  if (!g || typeof g !== 'object') return null;
  const img = typeof g.img === 'string' && IMG_RE.test(g.img) && g.img.length < 80000 ? g.img : '';
  const name = S(g.name, 120).trim();
  if (!img || !name) return null;
  return { name, img, date: ISO(g.date) || today(), at: S(g.at, 40), here: g.here === true };
}
function cleanDoc(d) {
  if (!d || typeof d !== 'object') return null;
  const type = d.type === 'invoice' ? 'invoice' : d.type === 'quote' ? 'quote' : null;
  if (!type) return null;
  const c = d.client && typeof d.client === 'object' ? d.client : {};
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 300).map(i => (i && i.kind === 'section')
    ? { kind: 'section', desc: S(i.desc, 300) }
    : { kind: 'item', desc: S(i && i.desc, 2000), qty: N(i && i.qty), unit: S(i && i.unit, 30), price: N(i && i.price), taxable: !(i && i.taxable === false) });
  if (!items.some(i => i.kind === 'item')) items.push({ kind: 'item', desc: '', qty: 1, unit: '', price: 0, taxable: true });
  return {
    id: (typeof d.id === 'string' && /^[a-z0-9]{6,40}$/i.test(d.id)) ? d.id : uid(),
    type, number: S(d.number, 40), date: ISO(d.date) || today(), due: ISO(d.due),
    status: STATUSES[type].includes(d.status) ? d.status : 'draft', docLang: d.docLang === 'en' ? 'en' : 'fr',
    client: { name: S(c.name, 200), address: S(c.address, 500), email: S(c.email, 200), phone: S(c.phone, 60) },
    project: S(d.project, 200), items, province: own(PROV, d.province) ? d.province : 'QC',
    discountPct: Math.min(100, Math.max(0, N(d.discountPct))), depositPct: Math.min(100, Math.max(0, N(d.depositPct))),
    paidAmount: Math.max(0, N(d.paidAmount)), notes: S(d.notes, 5000), signature: cleanSig(d.signature),
    sentHash: (typeof d.sentHash === 'string' && /^[0-9a-f]{64}$/.test(d.sentHash)) ? d.sentHash : '', fromQuote: S(d.fromQuote, 40), dueTouched: d.dueTouched === true, external: d.external === true,
    created: Number.isFinite(d.created) ? d.created : Date.now(), updated: Number.isFinite(d.updated) ? d.updated : Date.now()
  };
}
function cleanProfile(p, base) {
  const out = Object.assign({}, base);
  if (!p || typeof p !== 'object') return out;
  [['name', 200], ['address', 500], ['phone', 60], ['email', 200], ['gst', 40], ['qst', 40], ['rbq', 40], ['payNote', 2000]]
    .forEach(([k, m]) => { if (own(p, k)) out[k] = S(p[k], m); });
  if (typeof p.color === 'string' && /^#[0-9a-f]{6}$/i.test(p.color)) out.color = p.color;
  out.logo = (typeof p.logo === 'string' && IMG_RE.test(p.logo) && p.logo.length < 2e6) ? p.logo : (own(p, 'logo') ? '' : out.logo || '');
  out.counters = {};
  const ctr = p.counters && typeof p.counters === 'object' ? p.counters : (base && base.counters) || {};
  Object.keys(ctr).forEach(k => { if (/^(quote|invoice)\d{4}$/.test(k) && Number.isInteger(ctr[k]) && ctr[k] >= 0) out.counters[k] = ctr[k]; });
  return out;
}
// Fingerprint of what the client actually agrees to: detects a signed link whose content was altered.
async function fingerprint(raw) {
  const d = cleanDoc(raw) || raw; // compare normalized content on both sides
  const core = JSON.stringify([d.type, d.number, d.date, d.due, d.client, d.project, d.items, d.province, d.discountPct, d.depositPct, d.notes]);
  if (!(window.crypto && crypto.subtle)) return '';
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(core));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ---------------- state ---------------- */
let lang = store.get('sm.lang', 'fr');
const t = k => (UI[lang] && UI[lang][k]) || UI.fr[k] || k;

const defaultProfile = () => ({
  name:'Rénovations Exemple inc.', address:'1250, rue des Érables\nQuébec (Québec) G1R 2B5', phone:'418 555-0142',
  email:'info@renovations-exemple.example', gst:'123456789 RT0001', qst:'1234567890 TQ0001', rbq:'5678-1234-01',
  color:'#14532d', logo:'', payNote:'Virement Interac à info@renovations-exemple.example ou chèque à l’ordre de Rénovations Exemple inc. Payable dans les 30 jours.',
  counters:{}
});
let profile = store.get('sm.profile', null);
let docs = store.get('sm.docs', null);
const firstRun = !profile;
profile = profile ? cleanProfile(profile, defaultProfile()) : defaultProfile();
docs = Array.isArray(docs) ? docs.map(cleanDoc).filter(Boolean) : null;
if (docs && !docs.length) docs = null;

function nextNumber(type, date) {
  const y = (date || today()).slice(0, 4);
  const key = type + y;
  const n = (profile.counters[key] || 0) + 1;
  profile.counters[key] = n;
  return (type === 'quote' ? 'S-' : 'F-') + y + '-' + String(n).padStart(3, '0');
}
function newDoc(type, base) {
  const d = today();
  const doc = Object.assign({
    id: uid(), type, number: '', date: d, due: addDays(d, type === 'quote' ? 30 : 30),
    status: 'draft', docLang: lang, client: { name:'', address:'', email:'', phone:'' }, project: '',
    items: [{ kind:'item', desc:'', qty:1, unit:'', price:0, taxable:true }],
    province: 'QC', discountPct: 0, depositPct: type === 'quote' ? 0 : 0, paidAmount: 0, notes: '',
    signature: null, created: Date.now(), updated: Date.now()
  }, base || {});
  doc.number = nextNumber(type, doc.date);
  return doc;
}
function exampleDoc() {
  const d = newDoc('quote', {
    client: { name:'Marie-Ève Tremblay', address:'48, avenue Cartier\nQuébec (Québec) G1R 2S4', email:'me.tremblay@example.com', phone:'418 555-0199' },
    project: 'Rénovation de la salle de bain',
    items: [
      { kind:'section', desc:'Démolition et préparation' },
      { kind:'item', desc:'Démolition, retrait de la céramique et des appareils, disposition des débris', qty:1, unit:'forfait', price:1450, taxable:true },
      { kind:'section', desc:'Plomberie et finition' },
      { kind:'item', desc:'Main-d’œuvre plombier certifié', qty:14, unit:'h', price:95, taxable:true },
      { kind:'item', desc:'Céramique de porcelaine 12 × 24 po, pose incluse', qty:86, unit:'pi²', price:18.5, taxable:true },
      { kind:'item', desc:'Vanité 36 po avec comptoir de quartz', qty:1, unit:'unité', price:1890, taxable:true },
      { kind:'item', desc:'Permis municipal (refacturé au coût)', qty:1, unit:'', price:180, taxable:false }
    ],
    depositPct: 25,
    notes: 'Début des travaux : 2 semaines après l’acceptation. Durée estimée : 8 jours ouvrables.\nTout extra sera soumis par écrit avant exécution. Garantie main-d’œuvre : 1 an.',
    docLang: 'fr', example: true
  });
  return d;
}
if (!docs) { docs = [exampleDoc()]; }
let current = docs.find(d => d.id === store.get('sm.current', '')) || docs[0];

let saveTimer, wiping = false;
function save() {
  clearTimeout(saveTimer);
  if (wiping) return;
  saveTimer = setTimeout(() => {
    store.set('sm.profile', profile); store.set('sm.docs', docs); store.set('sm.current', current.id);
  }, 250);
}
function saveNow() { clearTimeout(saveTimer); if (wiping) return; store.set('sm.profile', profile); store.set('sm.docs', docs); store.set('sm.current', current.id); }

/* ---------------- calculations ---------------- */
function calc(doc) {
  const lines = doc.items.filter(i => i.kind !== 'section');
  const sub = r2(lines.reduce((s, i) => s + r2(num(i.qty) * num(i.price)), 0));
  const taxableSub = r2(lines.filter(i => i.taxable !== false).reduce((s, i) => s + r2(num(i.qty) * num(i.price)), 0));
  const dp = Math.min(100, Math.max(0, num(doc.discountPct))) / 100;
  const discount = r2(sub * dp);
  const base = r2(taxableSub * (1 - dp));
  const p = own(PROV, doc.province) ? PROV[doc.province] : PROV.QC;
  const taxes = p.t.map(([fr, en, rate]) => ({ fr, en, rate, amount: r2(base * rate / 100) }));
  const total = r2(sub - discount + taxes.reduce((s, x) => s + x.amount, 0));
  const deposit = r2(total * Math.min(100, Math.max(0, num(doc.depositPct))) / 100);
  const paid = r2(Math.max(0, num(doc.paidAmount)));
  const balance = r2(total - paid);
  return { sub, discount, base, taxes, total, deposit, paid, balance };
}
function effectiveStatus(doc) {
  if (doc.type === 'invoice' && doc.status !== 'paid' && doc.due && doc.due < today()) return 'overdue';
  return doc.status;
}

/* ---------------- paper render ---------------- */
function paperHTML(doc, opts = {}) {
  const L = doc.docLang === 'en' ? 'en' : 'fr';
  const P = PAPER[L];
  const c = calc(doc);
  const pf = opts.profile || profile;
  const isQ = doc.type === 'quote';
  const rows = doc.items.map(i => {
    if (i.kind === 'section') return i.desc ? `<tr class="sec"><td colspan="5">${esc(i.desc)}</td></tr>` : '';
    if (!i.desc && !num(i.price)) return '';
    return `<tr><td>${esc(i.desc)}${i.taxable === false ? ` <span class="ex">(${P.exempt})</span>` : ''}</td>
      <td class="r">${qtyFmt(num(i.qty), L)}</td><td>${esc(i.unit)}</td>
      <td class="r">${money(num(i.price), L)}</td><td class="r">${money(r2(num(i.qty) * num(i.price)), L)}</td></tr>`;
  }).join('');
  const taxRows = c.taxes.map(x => `<tr><td>${L === 'en' ? x.en : x.fr} (${pctFmt(x.rate, L)})</td><td>${money(x.amount, L)}</td></tr>`).join('');
  const regs = [pf.gst && `${L === 'en' ? 'GST' : 'TPS'} ${esc(pf.gst)}`, pf.qst && `${L === 'en' ? 'QST' : 'TVQ'} ${esc(pf.qst)}`, pf.rbq && `${P.rbq} ${esc(pf.rbq)}`].filter(Boolean).join(' · ');
  const st = doc.status;
  const stamp = (st === 'paid' || st === 'accepted' || st === 'refused') ? `<div class="stamp ${st === 'refused' ? 'void' : st}" aria-hidden="true">${P['stamp_' + st]}</div>` : '';
  const sig = doc.signature;
  const contact = [pf.phone, pf.email].filter(Boolean).map(esc).join(' · ');
  return `
  ${stamp}
  <div class="ph">
    <div>
      ${pf.logo ? `<img class="logo" src="${esc(pf.logo)}" alt="">` : ''}
      <div class="bizname">${esc(pf.name)}</div>
      <div class="small">${esc(pf.address)}</div>
      <div class="small">${contact}</div>
    </div>
    <div class="doctype">
      <h1>${isQ ? P.quote : P.invoice}</h1>
      <table class="meta"><tbody>
        <tr><td>${P.no}</td><td><b>${esc(doc.number)}</b></td></tr>
        <tr><td>${P.date}</td><td>${dateFmt(doc.date, L)}</td></tr>
        ${doc.due ? `<tr><td>${isQ ? P.valid : P.due}</td><td>${dateFmt(doc.due, L)}</td></tr>` : ''}
      </tbody></table>
    </div>
  </div>
  <div class="band">
    <div><div class="lbl">${isQ ? P.to : P.billTo}</div>
      <div><b>${esc(doc.client.name)}</b></div><div class="small">${esc(doc.client.address)}</div>
      <div class="small">${[doc.client.phone, doc.client.email].filter(Boolean).map(esc).join(' · ')}</div></div>
    <div>${doc.project ? `<div class="lbl">${P.project}</div><div><b>${esc(doc.project)}</b></div>` : ''}
      ${regs ? `<div class="lbl" style="margin-top:${doc.project ? 10 : 0}px">${P.reg}</div><div class="small">${regs}</div>` : ''}</div>
  </div>
  <table class="lines">
    <thead><tr><th>${P.desc}</th><th class="r">${P.qty}</th><th>${P.unit}</th><th class="r">${P.price}</th><th class="r">${P.amount}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <table class="sum"><tbody>
    <tr><td>${P.subtotal}</td><td>${money(c.sub, L)}</td></tr>
    ${c.discount ? `<tr><td>${P.discount} (${pctFmt(num(doc.discountPct), L)})</td><td>− ${money(c.discount, L)}</td></tr>` : ''}
    ${taxRows}
    <tr class="total"><td>${P.total}</td><td>${money(c.total, L)}</td></tr>
    ${c.deposit ? `<tr><td>${P.deposit} (${pctFmt(num(doc.depositPct), L)})</td><td>${money(c.deposit, L)}</td></tr>` : ''}
    ${!isQ && c.paid ? `<tr><td>${P.paid}</td><td>− ${money(c.paid, L)}</td></tr>` : ''}
    ${!isQ ? `<tr class="due"><td>${P.balance}</td><td>${money(c.balance, L)}</td></tr>` : ''}
  </tbody></table>
  ${(doc.notes || (!isQ && pf.payNote)) ? `<div class="notes">
    ${doc.notes ? `<div><div class="lbl">${P.notes}</div><div class="txt">${esc(doc.notes)}</div></div>` : '<div></div>'}
    ${!isQ && pf.payNote ? `<div><div class="lbl">${P.payment}</div><div class="txt">${esc(pf.payNote)}</div></div>` : ''}
  </div>` : ''}
  ${isQ ? `<div class="sigs">
    <div><div class="sigline"></div><div class="sigcap">${P.bizSig} — ${esc(pf.name)}</div></div>
    <div><div class="sigline">${sig ? `<img src="${esc(sig.img)}" alt="${esc(sig.name)}">` : ''}</div>
      <div class="sigcap">${P.cliSig}${sig ? ` — ${esc(sig.name)}, ${P.signedOn.toLowerCase()} ${dateFmt(sig.date, L)}` : ''}</div></div>
  </div>` : ''}
  <div class="foot"><span>${esc(pf.name)}</span><span>${P.page}</span></div>`;
}
function paintPaper(el, doc, opts) {
  const pf = (opts && opts.profile) || profile;
  el.style.setProperty('--accent', pf.color || '#14532d');
  el.innerHTML = paperHTML(doc, opts);
}

/* ---------------- editor binding ---------------- */
function getPath(obj, path) { return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj); }
function setPath(obj, path, v) { const ks = path.split('.'); const last = ks.pop(); ks.reduce((o, k) => o[k] = o[k] || {}, obj)[last] = v; }

function fillEditor() {
  $$('[data-f]').forEach(el => { const v = getPath(current, el.dataset.f); el.value = v ?? ''; });
  $$('[data-p]').forEach(el => { el.value = profile[el.dataset.p] ?? ''; });
  $$('#typeSeg button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.type === current.type)));
  $('#dueLabel').textContent = current.type === 'quote' ? t('validUntil') : t('dueDate');
  fillStatus();
  renderItems();
  renderLogo();
  $('#btnConvert').hidden = current.type !== 'quote';
  $('#secSign').hidden = current.type !== 'quote';
  $('#shareOut').hidden = true;
  updateSignState();
  updateTaxHint();
  updateClientList();
}
function fillStatus() {
  const sel = $('#statusSel');
  sel.innerHTML = STATUSES[current.type].map(s => `<option value="${s}">${t('st_' + s)}</option>`).join('');
  if (!STATUSES[current.type].includes(current.status)) current.status = 'draft';
  sel.value = current.status;
}
function fillProvinces() {
  const sel = $('#provSel');
  sel.innerHTML = Object.entries(PROV).map(([k, p]) => {
    const rates = p.t.map(x => `${lang === 'en' ? x[1] : x[0]} ${pctFmt(x[2], lang)}`).join(' + ');
    return `<option value="${k}">${p[lang]}${rates ? ' — ' + rates : ''}</option>`;
  }).join('');
  sel.value = current.province;
}
function updateTaxHint() {
  $('#taxHint').textContent = current.province === 'QC' ? t('taxHintQC') : current.province === 'XX' ? t('taxHintNone') : t('taxHintOther');
}
function updateSignState() {
  const s = current.signature;
  $('#signState').textContent = (s ? `✔ ${t('signed')} ${s.name} — ${dateFmt(s.date, lang)}` : t('notSigned')) + (current.external ? ' · ⚠ ' + t('externalWarn') : '');
}
function updateClientList() {
  const names = [...new Set(docs.map(d => d.client && d.client.name).filter(Boolean))];
  $('#clientList').innerHTML = names.map(n => `<option value="${esc(n)}">`).join('');
}
function renderLogo() {
  $('#logoPrev').style.backgroundImage = profile.logo ? `url("${profile.logo}")` : 'none';
  $('#logoClear').hidden = !profile.logo;
}

function renderItems() {
  const ol = $('#items');
  ol.innerHTML = current.items.map((it, i) => {
    if (it.kind === 'section') return `<li class="item section" data-i="${i}">
      <input data-k="desc" value="${esc(it.desc)}" aria-label="${t('sectionTitle')} ${i + 1}" placeholder="${t('sectionTitle')}">
      <button class="del" data-del="${i}" aria-label="${t('delLine')} ${i + 1}" title="${t('delLine')}">✕</button></li>`;
    return `<li class="item" data-i="${i}">
      <textarea data-k="desc" rows="1" aria-label="${t('desc')} ${i + 1}" placeholder="${t('desc')}">${esc(it.desc)}</textarea>
      <input class="q" data-k="qty" inputmode="decimal" value="${esc(it.qty)}" aria-label="${t('qty')} ${i + 1}">
      <input class="unit" data-k="unit" list="unitList" value="${esc(it.unit)}" aria-label="${t('unit')} ${i + 1}" placeholder="${lang === 'en' ? 'unit' : 'unité'}">
      <input class="p" data-k="price" inputmode="decimal" value="${esc(it.price)}" aria-label="${t('price')} ${i + 1}">
      <label class="tx" data-label="${t('taxable')}" title="${t('taxable')}"><input type="checkbox" data-k="taxable" ${it.taxable !== false ? 'checked' : ''} aria-label="${t('taxable')} ${i + 1}"></label>
      <button class="del" data-del="${i}" aria-label="${t('delLine')} ${i + 1}" title="${t('delLine')}">✕</button></li>`;
  }).join('') + `<datalist id="unitList">${(lang === 'en' ? ['h', 'unit', 'flat rate', 'day', 'sq ft', 'm²', 'lin ft', 'km'] : ['h', 'unité', 'forfait', 'jour', 'pi²', 'm²', 'pi lin.', 'km']).map(u => `<option value="${u}">`).join('')}</datalist>`;
  $$('#items textarea').forEach(autoGrow);
}
function autoGrow(ta) { ta.style.height = 'auto'; ta.style.height = Math.max(40, ta.scrollHeight + 2) + 'px'; }

function refresh() {
  current.updated = Date.now();
  paintPaper($('#paper'), current);
  const c = calc(current);
  const L = lang;
  $('#totalsStrip').innerHTML = `<span>${t('subtotal')} <b>${money(c.sub, L)}</b></span>` +
    c.taxes.map(x => `<span>${L === 'en' ? x.en : x.fr} <b>${money(x.amount, L)}</b></span>`).join('') +
    `<span>${t('total')} <b>${money(c.total, L)}</b></span>` + (current.type === 'invoice' ? `<span>${t('balance')} <b>${money(c.balance, L)}</b></span>` : '');
  $('#docCount').textContent = docs.length;
  save();
}

/* ---------------- i18n apply ---------------- */
function applyLang() {
  document.documentElement.lang = lang === 'en' ? 'en-CA' : 'fr-CA';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const b = $('#btnLang');
  b.textContent = lang === 'en' ? 'FR' : 'EN';
  b.setAttribute('aria-label', lang === 'en' ? 'Français' : 'English');
  b.setAttribute('lang', lang === 'en' ? 'fr' : 'en');
  $('#docsClose').setAttribute('aria-label', lang === 'en' ? 'Close' : 'Fermer');
  $$('a[href^="privacy.html"]').forEach(a => a.href = 'privacy.html' + (lang === 'en' ? '#en' : ''));
  document.title = lang === 'en' ? 'Soumission — GST/QST quotes & invoices' : 'Soumission — devis et factures TPS/TVQ';
  fillProvinces();
}

/* ---------------- toasts ---------------- */
let toastTimer;
function toast(msg, action) {
  const el = $('#toast');
  const host = document.querySelector('dialog[open]') || document.body;
  if (el.parentNode !== host) host.appendChild(el);
  el.innerHTML = `<span>${esc(msg)}</span>`;
  if (action) { const b = document.createElement('button'); b.textContent = action.label; b.onclick = () => { action.fn(); el.classList.remove('show'); }; el.appendChild(b); }
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), action ? 6000 : 2600);
}

/* ---------------- doc ops ---------------- */
function openDoc(doc) { current = doc; saveNow(); fillEditor(); refresh(); }
function createDoc(type) {
  const base = {};
  const d = newDoc(type, base);
  if (type === 'invoice') d.due = addDays(d.date, 30);
  docs.unshift(d); openDoc(d);
  $('#secClient').open = true;
  setTimeout(() => $('[data-f="client.name"]').focus(), 30);
}
function duplicateDoc(src) {
  const copy = JSON.parse(JSON.stringify(src));
  const d = newDoc(src.type, Object.assign(copy, { id: uid(), status: 'draft', signature: null, paidAmount: 0, date: today(), example: false, created: Date.now() }));
  d.due = addDays(d.date, 30);
  docs.unshift(d); openDoc(d); toast(t('duplicated'));
}
function convertToInvoice(q) {
  const copy = JSON.parse(JSON.stringify(q));
  const inv = newDoc('invoice', Object.assign(copy, { id: uid(), type: 'invoice', status: 'draft', signature: null, date: today(),
    fromQuote: q.number, paidAmount: 0, depositPct: 0, example: false, created: Date.now() }));
  inv.due = addDays(inv.date, 30);
  if (!inv.notes.includes(q.number)) inv.notes = (inv.notes ? inv.notes + '\n' : '') + (inv.docLang === 'en' ? 'Ref. quote ' : 'Réf. soumission ') + q.number;
  if (q.status !== 'accepted') { q.status = 'accepted'; }
  docs.unshift(inv); openDoc(inv); toast(t('converted'));
}
function deleteDoc(doc) {
  const idx = docs.indexOf(doc);
  if (idx < 0) return;
  docs.splice(idx, 1);
  if (!docs.length) docs.push(newDoc('quote'));
  if (current === doc) openDoc(docs[0]); else { saveNow(); refresh(); }
  renderDocList();
  toast(t('deleted'), { label: t('undo'), fn: () => { docs.splice(idx, 0, doc); saveNow(); refresh(); renderDocList(); } });
}

/* ---------------- docs drawer ---------------- */
function renderDocList() {
  const q = $('#docSearch').value.trim().toLowerCase();
  const f = $('#docFilter').value;
  const list = docs.filter(d => {
    if (f === 'quote' && d.type !== 'quote') return false;
    if (f === 'invoice' && d.type !== 'invoice') return false;
    if (f === 'unpaid' && !(d.type === 'invoice' && d.status !== 'paid' && d.status !== 'draft')) return false;
    if (!q) return true;
    return [d.number, d.client.name, d.project].join(' ').toLowerCase().includes(q);
  });
  const y = today().slice(0, 4);
  const openQ = docs.filter(d => d.type === 'quote' && (d.status === 'sent' || d.status === 'draft'));
  const unpaid = docs.filter(d => d.type === 'invoice' && d.status === 'sent');
  const year = docs.filter(d => d.type === 'invoice' && d.status !== 'draft' && (d.date || '').startsWith(y));
  $('#docStats').innerHTML = [
    [t('statOpen'), money(openQ.reduce((s, d) => s + calc(d).total, 0), lang), openQ.length],
    [t('statUnpaid'), money(unpaid.reduce((s, d) => s + calc(d).balance, 0), lang), unpaid.length],
    [t('statYear') + ' (' + y + ')', money(year.reduce((s, d) => s + calc(d).total, 0), lang), year.length]
  ].map(([l, v, n]) => `<div class="stat"><b>${v}</b><span>${l} · ${n}</span></div>`).join('');
  $('#docList').innerHTML = list.length ? list.map(d => {
    const es = effectiveStatus(d);
    return `<li class="${d === current ? 'current' : ''}" data-id="${esc(d.id)}">
      <div><div class="t">${esc(d.number)} <span class="badge b-${esc(es)}">${esc(t('st_' + es))}</span></div>
      <div class="s">${esc(t(d.type))} · ${esc(d.client.name || '—')}${d.project ? ' · ' + esc(d.project) : ''} · ${dateFmt(d.date, lang)}</div></div>
      <div class="amt">${money(calc(d).total, lang)}</div>
      <div class="acts">
        <button class="btn small" data-act="open">${t('open')}</button>
        <button class="btn small ghost" data-act="dup">${t('duplicate')}</button>
        ${d.type === 'quote' ? `<button class="btn small ghost" data-act="conv">${t('convert')}</button>` : ''}
        ${d.type === 'invoice' && d.status !== 'paid' ? `<button class="btn small ghost" data-act="paid">✔ ${t('st_paid')}</button>` : ''}
        <button class="btn small ghost" data-act="del">${t('del')}</button>
      </div></li>`;
  }).join('') : `<li class="empty">${t('emptyDocs')}</li>`;
}

/* ---------------- share links (no server) ---------------- */
const b64u = {
  enc: bytes => { let s = ''; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec: str => { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, c => c.charCodeAt(0)); }
};
async function pack(obj) {
  const data = new TextEncoder().encode(JSON.stringify(obj));
  if ('CompressionStream' in window) {
    const cs = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return 'z' + b64u.enc(new Uint8Array(await new Response(cs).arrayBuffer()));
  }
  return 'j' + b64u.enc(data);
}
const MAX_LINK = 300000, MAX_JSON = 2000000; // refuse oversized links and "zip bombs"
async function unpack(str) {
  if (typeof str !== 'string' || str.length > MAX_LINK) throw new Error('too big');
  const kind = str[0], bytes = b64u.dec(str.slice(1));
  let data = bytes;
  if (kind === 'z') {
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const parts = []; let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > MAX_JSON) { reader.cancel(); throw new Error('too big'); }
      parts.push(value);
    }
    data = new Uint8Array(total); let o = 0; parts.forEach(p => { data.set(p, o); o += p.length; });
  } else if (kind !== 'j') throw new Error('bad');
  if (data.length > MAX_JSON) throw new Error('too big');
  return JSON.parse(new TextDecoder().decode(data));
}
function baseUrl() { return location.href.split('#')[0].split('?')[0]; }
function sharePayload(doc) {
  const pf = { name: profile.name, address: profile.address, phone: profile.phone, email: profile.email, gst: profile.gst, qst: profile.qst, rbq: profile.rbq, color: profile.color, payNote: profile.payNote, logo: '' };
  if (profile.logo && profile.logo.length < 12000) pf.logo = profile.logo;
  const d = JSON.parse(JSON.stringify(doc)); delete d.signature; delete d.external;
  return { v: 1, p: pf, d };
}
async function makeShareLink() {
  if (current.status === 'draft') { current.status = 'sent'; fillStatus(); }
  const payload = sharePayload(current);
  current.sentHash = await fingerprint(current);
  const url = baseUrl() + '#d=' + await pack(payload);
  $('#shareUrl').value = url;
  const subj = `${t('mailSubjQ')} ${current.number} — ${profile.name}`;
  $('#mailShare').href = `mailto:${encodeURIComponent(current.client.email || '')}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(t('mailBody') + url)}`;
  $('#shareOut').hidden = false;
  refresh();
  toast(profile.logo && !sharePayload(current).p.logo ? t('linkTooBig') : t('linkMade'));
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok; }
}
async function importSigned(str) {
  const m = String(str).match(/#s=([A-Za-z0-9_-]{1,300000})/);
  if (!m) { toast(t('importBad')); return false; }
  let payload;
  try { payload = await unpack(m[1]); } catch { toast(t('importBad')); return false; }
  const incoming = payload && cleanDoc(payload.d);
  const sig = payload && cleanSig(payload.sig);
  if (!incoming || !sig || incoming.type !== 'quote') { toast(t('importBad')); return false; }
  let doc = docs.find(d => d.id === incoming.id);
  const signedHash = await fingerprint(incoming);
  if (doc) {
    // The client must have signed exactly what we have on file.
    const ours = await fingerprint(doc);
    if (signedHash && ours && signedHash !== ours) { toast(t('importMismatch')); return false; }
    doc.signature = sig; doc.status = 'accepted'; toast(t('imported'));
  } else {
    doc = Object.assign(incoming, { signature: sig, status: 'accepted', external: true });
    docs.unshift(doc); toast(t('importUnknown'));
  }
  openDoc(doc);
  return true;
}

/* ---------------- signature pad (vector strokes -> tiny SVG) ---------------- */
function SigPad(canvas) {
  const ctx = canvas.getContext('2d');
  let drawing = false, strokes = [], cur = null, W = 1, H = 1;
  function paint() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0b1f4d'; ctx.lineWidth = 2.4;
    strokes.forEach(st => {
      ctx.beginPath();
      st.forEach(([x, y], i) => { const px = x / 1000 * W, py = y / 1000 * W; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      if (st.length === 1) ctx.lineTo(st[0][0] / 1000 * W + .1, st[0][1] / 1000 * W);
      ctx.stroke();
    });
  }
  function size() {
    const r = canvas.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
    if (!r.width) return;
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }
  const pos = e => { const r = canvas.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / W * 1000), Math.round((e.clientY - r.top) / W * 1000)]; };
  canvas.addEventListener('pointerdown', e => { e.preventDefault(); if (W <= 1) size(); canvas.setPointerCapture(e.pointerId); drawing = true; cur = [pos(e)]; strokes.push(cur); paint(); });
  canvas.addEventListener('pointermove', e => {
    if (!drawing) return; const p = pos(e), l = cur[cur.length - 1];
    if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 4) return;
    cur.push(p); paint();
  });
  ['pointerup', 'pointercancel'].forEach(ev => canvas.addEventListener(ev, () => { drawing = false; }));
  window.addEventListener('resize', size);
  return {
    size, isEmpty: () => !strokes.some(s => s.length > 1),
    clear() { strokes = []; paint(); },
    data() {
      const pts = strokes.flat(); const pad = 12;
      const minX = Math.min(...pts.map(p => p[0])) - pad, minY = Math.min(...pts.map(p => p[1])) - pad;
      const w = Math.max(...pts.map(p => p[0])) - minX + pad, h = Math.max(...pts.map(p => p[1])) - minY + pad;
      const d = strokes.map(st => 'M' + st.map(([x, y]) => (x - minX) + ' ' + (y - minY)).join('L')).join('');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><path d="${d}" fill="none" stroke="#0b1f4d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      return 'data:image/svg+xml,' + encodeURIComponent(svg);
    }
  };
}

/* ---------------- client mode ---------------- */
async function startClientMode(str) {
  let payload;
  try { payload = await unpack(str); } catch { payload = null; }
  const cleanD = payload && cleanDoc(payload.d);
  if (!cleanD) { history.replaceState(null, '', baseUrl()); return false; }
  payload = { d: cleanD, p: cleanProfile(payload.p, { name: '', address: '', phone: '', email: '', gst: '', qst: '', rbq: '', color: '#14532d', logo: '', payNote: '' }), sig: null };
  $('#editorMode').hidden = true; $('#appActions').querySelectorAll('.btn:not(.lang)').forEach(b => b.hidden = true);
  $('#clientMode').hidden = false;
  const doc = payload.d, pf = payload.p;
  if (doc.docLang && doc.docLang !== lang) { lang = doc.docLang; }
  const render = () => {
    applyLang();
    $('#cmTitle').textContent = `${t(doc.type)} ${doc.number} — ${pf.name}`;
    $('#cmLead').textContent = doc.type === 'quote' ? (payload.sig ? t('thanks') : t('cmLeadQ')) : t('cmLeadI');
    paintPaper($('#cmPaper'), Object.assign({}, doc, { signature: payload.sig || null, status: payload.sig ? 'accepted' : doc.status }), { profile: pf });
  };
  render();
  $('#btnLang').onclick = () => { lang = lang === 'en' ? 'fr' : 'en'; store.set('sm.lang', lang); render(); };
  $('#cmSign').hidden = doc.type !== 'quote' || !!payload.sig;
  if (doc.client && doc.client.name) $('#cmName').value = doc.client.name;
  const pad = SigPad($('#cmCanvas'));
  requestAnimationFrame(pad.size);
  $('#cmClear').onclick = () => pad.clear();
  $('#cmAccept').onclick = async () => {
    const name = $('#cmName').value.trim(); const err = $('#cmErr');
    if (!name) { err.textContent = t('needName'); $('#cmName').focus(); return; }
    if (pad.isEmpty()) { err.textContent = t('needSig'); return; }
    if (!$('#cmAgree').checked) { err.textContent = t('needAgree'); $('#cmAgree').focus(); return; }
    err.textContent = '';
    payload.sig = cleanSig({ name, img: pad.data(), date: today(), at: new Date().toISOString() });
    const url = baseUrl() + '#s=' + await pack({ v: 1, d: doc, sig: payload.sig });
    $('#cmSignedUrl').value = url;
    $('#cmMail').href = `mailto:${encodeURIComponent(pf.email || '')}?subject=${encodeURIComponent((doc.docLang === 'en' ? 'Signed quote ' : 'Soumission signée ') + doc.number)}&body=${encodeURIComponent(t('mailBack') + url)}`;
    $('#cmSign').hidden = true; $('#cmDone').hidden = false;
    render();
    $('#cmDone h2').focus?.();
    $('#cmDone').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  $('#cmCopy').onclick = async () => toast((await copyText($('#cmSignedUrl').value)) ? t('copied') : $('#cmSignedUrl').value);
  $('#cmPrint').onclick = () => window.print();
  return true;
}

/* ---------------- events ---------------- */
function bindEditor() {
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.f) {
      let v = el.value;
      if (el.type === 'number') v = el.value === '' ? 0 : num(el.value);
      setPath(current, el.dataset.f, v);
      if (el.dataset.f === 'province') updateTaxHint();
      if (el.dataset.f === 'client.name') {
        const prev = docs.find(d => d !== current && d.client.name === v);
        if (prev && !current.client.address && !current.client.email) {
          Object.assign(current.client, { address: prev.client.address, email: prev.client.email, phone: prev.client.phone, name: v });
          if (!current.province || current.province === 'QC') current.province = prev.province;
          ['client.address', 'client.email', 'client.phone'].forEach(f => { $(`[data-f="${f}"]`).value = getPath(current, f) || ''; });
        }
      }
      refresh();
    } else if (el.dataset.p) {
      profile[el.dataset.p] = el.value; refresh();
    } else if (el.dataset.k) {
      const li = el.closest('.item'); const it = current.items[+li.dataset.i];
      const k = el.dataset.k;
      if (k === 'taxable') it.taxable = el.checked;
      else if (k === 'qty' || k === 'price') it[k] = el.value;
      else it[k] = el.value;
      if (el.tagName === 'TEXTAREA') autoGrow(el);
      refresh();
    }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.f === 'status' || el.dataset.f === 'docLang' || el.dataset.f === 'province') { setPath(current, el.dataset.f, el.value); updateTaxHint(); refresh(); }
    if (el.dataset.k === 'qty' || el.dataset.k === 'price') {
      const it = current.items[+el.closest('.item').dataset.i]; it[el.dataset.k] = num(el.value); el.value = it[el.dataset.k]; refresh();
    }
    if (el.dataset.f === 'date' && current.date) {
      // keep the default 30-day window when the date changes
      if (!current.dueTouched) { current.due = addDays(current.date, 30); $('[data-f="due"]').value = current.due; refresh(); }
    }
    if (el.dataset.f === 'due') current.dueTouched = true;
  });
  $('#items').addEventListener('click', e => {
    const b = e.target.closest('[data-del]'); if (!b) return;
    const i = +b.dataset.del;
    current.items.splice(i, 1);
    if (!current.items.some(x => x.kind !== 'section')) current.items.push({ kind:'item', desc:'', qty:1, unit:'', price:0, taxable:true });
    renderItems(); refresh();
    const items = $$('#items .item'); (items[Math.min(i, items.length - 1)]?.querySelector('textarea,input') || $('#addItem')).focus();
  });
  $('#items').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.k === 'price' && !e.shiftKey) {
      e.preventDefault(); addItem(+e.target.closest('.item').dataset.i + 1);
    }
  });
  function addItem(at) {
    const last = [...current.items].reverse().find(x => x.kind !== 'section');
    const it = { kind:'item', desc:'', qty:1, unit: last ? last.unit : '', price:0, taxable:true };
    if (at == null) at = current.items.length;
    current.items.splice(at, 0, it); renderItems(); refresh();
    $(`#items .item[data-i="${at}"] textarea`).focus();
  }
  $('#addItem').onclick = () => addItem();
  $('#addSection').onclick = () => { current.items.push({ kind:'section', desc:'' }); renderItems(); refresh(); $(`#items .item[data-i="${current.items.length - 1}"] input`).focus(); };
  $$('#typeSeg button').forEach(b => b.onclick = () => {
    if (current.type === b.dataset.type) return;
    current.type = b.dataset.type;
    if (/^[SF]-/.test(current.number)) current.number = nextNumber(current.type, current.date);
    fillEditor(); refresh();
  });
  $('#typeSeg').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const other = $$('#typeSeg button').find(b => b.dataset.type !== current.type); other.click(); other.focus();
  });

  $('#logoInput').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 1.5e6) { toast(t('logoTooBig')); return; }
    const rd = new FileReader();
    rd.onload = () => {
      if (f.type === 'image/svg+xml') { profile.logo = rd.result; renderLogo(); refresh(); return; }
      const img = new Image();
      img.onload = () => { // downscale to keep storage small
        const s = Math.min(1, 400 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        profile.logo = c.toDataURL(f.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', .85); renderLogo(); refresh();
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(f); e.target.value = '';
  };
  $('#logoClear').onclick = () => { profile.logo = ''; renderLogo(); refresh(); };

  $('#btnNewQuote').onclick = () => createDoc('quote');
  $('#btnNewInvoice').onclick = () => createDoc('invoice');
  $('#btnDuplicate').onclick = () => duplicateDoc(current);
  $('#btnConvert').onclick = () => convertToInvoice(current);
  $('#btnPrint').onclick = () => {
    const was = $('#editorMode').classList.contains('show-preview');
    $('#editorMode').classList.add('show-preview');
    const prevTitle = document.title; document.title = `${current.number} ${current.client.name || ''}`.trim();
    setTimeout(() => { window.print(); document.title = prevTitle; if (!was) $('#editorMode').classList.remove('show-preview'); }, 50);
  };
  $('#btnLang').onclick = () => { lang = lang === 'en' ? 'fr' : 'en'; store.set('sm.lang', lang); applyLang(); fillEditor(); refresh(); if ($('#docsDlg').open) renderDocList(); };

  // mobile tabs
  const setTab = prev => {
    $('#editorMode').classList.toggle('show-preview', prev);
    $('#tabEdit').setAttribute('aria-selected', String(!prev)); $('#tabPreview').setAttribute('aria-selected', String(prev));
  };
  $('#tabEdit').onclick = () => setTab(false);
  $('#tabPreview').onclick = () => setTab(true);

  // share
  $('#btnShare').onclick = makeShareLink;
  $('#copyShare').onclick = async () => toast((await copyText($('#shareUrl').value)) ? t('copied') : $('#shareUrl').value);
  $('#importBtn').onclick = async () => { if (await importSigned($('#importUrl').value)) $('#importUrl').value = ''; };

  // sign here
  const sdPad = SigPad($('#sdCanvas'));
  $('#btnSignHere').onclick = () => { $('#sdName').value = current.client.name || ''; $('#sdErr').textContent = ''; sdPad.clear(); $('#signDlg').showModal(); requestAnimationFrame(sdPad.size); };
  $('#sdClear').onclick = () => sdPad.clear();
  $('#sdCancel').onclick = () => $('#signDlg').close();
  $('#sdOk').onclick = () => {
    const name = $('#sdName').value.trim();
    if (!name) { $('#sdErr').textContent = t('needName'); return; }
    if (sdPad.isEmpty()) { $('#sdErr').textContent = t('needSig'); return; }
    current.signature = { name, img: sdPad.data(), date: today(), at: new Date().toISOString(), here: true };
    current.status = 'accepted';
    $('#signDlg').close(); fillEditor(); refresh(); toast(t('imported'));
  };

  // drawer
  $('#btnDocs').onclick = () => { renderDocList(); $('#docsDlg').showModal(); $('#docSearch').focus(); };
  $('#docsClose').onclick = () => $('#docsDlg').close();
  $('#docsDlg').addEventListener('click', e => { if (e.target === $('#docsDlg')) $('#docsDlg').close(); });
  $('#docSearch').oninput = renderDocList; $('#docFilter').onchange = renderDocList;
  $('#docList').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const doc = docs.find(d => d.id === b.closest('li').dataset.id); if (!doc) return;
    const a = b.dataset.act;
    if (a === 'open') { openDoc(doc); $('#docsDlg').close(); }
    if (a === 'dup') { duplicateDoc(doc); $('#docsDlg').close(); }
    if (a === 'conv') { convertToInvoice(doc); $('#docsDlg').close(); }
    if (a === 'paid') { doc.status = 'paid'; doc.paidAmount = calc(doc).total; if (doc === current) fillEditor(); saveNow(); refresh(); renderDocList(); }
    if (a === 'del') deleteDoc(doc);
  });
  $('#btnWipe').onclick = () => { $('#docsDlg').close(); $('#wipeDlg').showModal(); $('#wipeCancel').focus(); };
  $('#wipeCancel').onclick = () => $('#wipeDlg').close();
  $('#wipeBackup').onclick = () => $('#exportJson').click();
  $('#wipeOk').onclick = () => {
    clearTimeout(saveTimer);
    try { Object.keys(localStorage).filter(k => k.startsWith('sm.')).forEach(k => localStorage.removeItem(k)); } catch {}
    try { sessionStorage.setItem('sm.wiped', '1'); } catch {}
    wiping = true;
    location.replace(baseUrl());
  };
  $('#exportJson').onclick = () => download(`soumission-sauvegarde-${today()}.json`, JSON.stringify({ app: 'soumission', v: 1, profile, docs }, null, 2), 'application/json');
  $('#importJson').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 20e6) { toast(t('restoreBad')); e.target.value = ''; return; }
    f.text().then(txt => {
      const data = JSON.parse(txt);
      if (!data || data.app !== 'soumission' || !Array.isArray(data.docs)) throw new Error();
      profile = cleanProfile(data.profile, profile);
      const ids = new Set(docs.map(d => d.id));
      data.docs.slice(0, 5000).map(cleanDoc).filter(Boolean).forEach(d => {
        if (!ids.has(d.id)) docs.push(d); else { const i = docs.findIndex(x => x.id === d.id); docs[i] = d; if (current.id === d.id) current = d; }
      });
      docs.sort((a, b) => (b.created || 0) - (a.created || 0));
      openDoc(docs[0]); renderDocList(); toast(t('restored'));
    }).catch(() => toast(t('restoreBad')));
    e.target.value = '';
  };
  $('#exportCsv').onclick = () => {
    const head = ['type', 'number', 'date', 'due', 'status', 'client', 'project', 'subtotal', 'discount', 'gst_hst', 'qst_pst', 'total', 'paid', 'balance'];
    const rows = docs.map(d => {
      const c = calc(d);
      const g = c.taxes[0] ? c.taxes[0].amount : 0, q = c.taxes[1] ? c.taxes[1].amount : 0;
      return [d.type, d.number, d.date, d.due, effectiveStatus(d), d.client.name, d.project, c.sub, c.discount, g, q, c.total, d.type === 'invoice' ? c.paid : 0, d.type === 'invoice' ? c.balance : 0];
    });
    const csv = [head, ...rows].map(r => r.map(v => { let s = String(v ?? ''); if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(',')).join('\r\n');
    download(`soumission-${today()}.csv`, '\ufeff' + csv, 'text/csv');
  };
}
function download(name, text, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------------- boot ---------------- */
async function boot() {
  const h = location.hash;
  if (h.startsWith('#d=')) { if (await startClientMode(h.slice(3))) return; }
  $$('input[data-f], input[data-p], #sdName, #cmName').forEach(el => { if (el.type !== 'number' && el.type !== 'date' && el.type !== 'color') el.maxLength = 200; });
  $$('textarea[data-f], textarea[data-p]').forEach(el => { el.maxLength = 5000; });
  applyLang();
  bindEditor();
  fillEditor();
  refresh();
  saveNow();
  if (firstRun) $('#secBiz').open = true;
  try { if (sessionStorage.getItem('sm.wiped')) { sessionStorage.removeItem('sm.wiped'); toast(t('wiped')); } } catch {}
  window.addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); });
  if (h.startsWith('#s=')) { await importSigned(h); history.replaceState(null, '', baseUrl()); }
  window.addEventListener('hashchange', async () => { if (location.hash.startsWith('#s=')) { await importSigned(location.hash); history.replaceState(null, '', baseUrl()); } });
}
boot();
})();

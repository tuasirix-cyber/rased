// دالة Vercel: تتحقق من رمز الدخول ثم تستدعي Claude. المفتاح يبقى في إعدادات Vercel ولا يظهر في الصفحة.
const crypto = require('crypto');
let kv = null; try { kv = require('./_kv.js'); } catch (e) { kv = null; }
async function logEv(user, list) {
  try {
    if (!kv || !kv.ok()) return;
    const now = Date.now();
    for (let i = 0; i < list.length && i < 8; i++) {
      const it = list[i] || {}; const n = String(it.name || it.read || '').slice(0, 80); if (!n) continue;
      await kv.cmd(['LPUSH', 'rased:log', JSON.stringify({ t: now, u: user, n: n, s: it.status || 'unknown' })], 1200);
    }
    await kv.cmd(['LTRIM', 'rased:log', 0, 9999], 1200);
  } catch (e) { }
}
var DB=[{"e":"ALFENTANIL","a":"ألفنتانيل","t":"رابيفين","x":"Rapifen","n":"N","s":"أ","u":"مسكن قوي للألم ومساعد في التخدير للعمليات"},{"e":"ALPHACETYLMETHADOL","a":"ألفا سيتيل ميثادول","t":"أورلام","x":"Orlaam","n":"N","s":"أ","u":"علاج إدمان الأفيونات"},{"e":"CODEINE","a":"كودايين","t":"كودين، نيو كوديون، سلفوليبتول، توسيكود","x":"","n":"N","s":"ب","u":"تهدئة السعال الجاف الشديد"},{"e":"DEXTROPROPOXYPHENE","a":"دكستروبروبوكسيفين","t":"بروبوكسيفين، ديستروبروكسيفين","x":"Darvon","n":"N","s":"ب","u":"مسكن للألم الخفيف وتخدير موضعي ومضاد للسعال"},{"e":"DIHYDROCODEINE","a":"ثنائي هيدروكودايين","t":"تريزكس، زيرلوكس، بانلور","x":"Panlor, DF118","n":"N","s":"ج","u":"مسكن للألم بعد العمليات ومضاد للسعال"},{"e":"DIPHENOXYLATE","a":"ثنائي فينوكسيلات","t":"لوموتيل، لونوكس","x":"Lomotil","n":"N","s":"أ","u":"يوقف الإسهال المفاجئ أو المتكرر"},{"e":"ETORPHINE","a":"إيتورفين","t":"","x":"","n":"N","s":"","u":"مخدر قوي يُستخدم للحيوانات الكبيرة وليس للبشر"},{"e":"FENTANYL","a":"فنتانيل","t":"دوروجيسك، ايفانتيل، فينتانيل","x":"Duragesic","n":"N","s":"أ","u":"مسكن قوي جداً للألم ومساعد في التخدير"},{"e":"HYDROCODONE","a":"هيدروكودون","t":"هايسنقلا، زوهيدرو، فانتريلا","x":"Hysingla, Vicodin","n":"N","s":"أ","u":"مسكن للألم المتوسط والشديد ومضاد للسعال"},{"e":"HYDROMORPHONE","a":"هيدرومورفون","t":"ديلوديد","x":"Dilaudid","n":"N","s":"أ","u":"مسكن للألم المتوسط إلى الشديد"},{"e":"LEVOMETHORPHAN","a":"ليفوميتورفان","t":"","x":"","n":"N","s":"أ","u":"سُحب من السوق ولا يوجد له استخدام طبي حالياً"},{"e":"LEVORPHANOL","a":"ليفورفانول","t":"ليفودرومورات","x":"Levo-Dromoran","n":"N","s":"أ","u":"مسكن للألم"},{"e":"METHADONE","a":"ميثادون","t":"دولوفين","x":"Dolophine","n":"N","s":"أ","u":"مسكن للألم وعلاج إدمان الهيروين والأفيونات"},{"e":"MORPHINE","a":"مورفين","t":"مسكونتين، أورامورف، سيفريدول","x":"MS Contin, Oramorph","n":"N","s":"أ","u":"مسكن للألم الشديد والمزمن، وألم الجلطة القلبية وآلام الولادة"},{"e":"OXYCODONE","a":"أوكسيكودون","t":"أوكسينورم، إندورم، أوكسيار، أوكسيكتا، أوكسيكونتن، روكسيكودون","x":"OxyContin, Percocet, Oxynorm","n":"N","s":"أ","u":"مسكن للألم المتوسط إلى الشديد"},{"e":"OXYMORPHONE","a":"أوكسيمورفون","t":"نومورفان","x":"Numorphan, Opana","n":"N","s":"أ","u":"مسكن للألم الشديد"},{"e":"PETHIDINE","a":"بيثيدين","t":"ديميرول","x":"Demerol, Dolantin","n":"N","s":"أ","u":"مسكن للألم المتوسط والشديد: ولادة وأسنان ومغص وعمليات"},{"e":"REMIFENTANIL","a":"ريميفنتانيل","t":"ألتيفا","x":"Ultiva","n":"N","s":"أ","u":"مسكن ومساعد تخدير أثناء العمليات"},{"e":"SUFENTANIL","a":"سوفنتانيل","t":"سوفينتا، سوفينتانيل","x":"Sufenta","n":"N","s":"أ","u":"مساعد تخدير ومخدر أولي في العمليات الكبرى"},{"e":"TRAMADOL","a":"ترامادول","t":"ترمادول، تامول، ترامال، سوبر امادول، مابرون","x":"Tramal, Contramal","n":"N","s":"هـ","u":"مسكن للألم المتوسط إلى الشديد"},{"e":"ALPRAZOLAM","a":"ألبرازولام","t":"زاناكس، البراكس، ريستولام، برازين، زولام","x":"Xanax, Alprax","n":"P","s":"د","u":"علاج القلق ونوبات الهلع والاكتئاب المصاحب للقلق"},{"e":"AMPHETAMINE","a":"أمفيتامين","t":"","x":"","n":"P","s":"","u":"منشط عصبي يعالج فرط الحركة والخدار، ويُساء استخدامه كثيراً","b":1,"m":"مؤثر عقلي في الجدول الرسمي. الأمفيتامين كمادة أو حبوب بغير ترخيص ممنوع"},{"e":"AMOBARBITAL","a":"أموباربيتال","t":"أميتال صوديوم","x":"Amytal","n":"P","s":"ج","u":"علاج الأرق"},{"e":"BARBITURIC ACID","a":"حمض الباربيتوريك","t":"","x":"","n":"P","s":"","u":"أصل كيميائي لأدوية المهدئات (الباربيتورات)"},{"e":"BENZHEXOL","a":"بنزهكسول","t":"أرتين","x":"Artane","n":"P","s":"","u":"علاج أعراض الشلل الرعاش"},{"e":"BIPERIDINE","a":"بايبيريدين","t":"أكينيتون","x":"Akineton","n":"P","s":"هـ","u":"علاج الشلل الرعاش"},{"e":"BROMAZEPAM","a":"برومازيبام","t":"ليكسوتانيل، كايتيل، ليكسوميل، نوفيبام، اكامون، كالميام","x":"Lexotanil","n":"P","s":"د","u":"علاج القلق قصير المدى"},{"e":"BUPRENORPHINE","a":"بوبرينورفين","t":"سبيوتكس","x":"Subutex, Suboxone","n":"P","s":"ج","u":"علاج أعراض انسحاب الأفيون"},{"e":"BUTORPHANOL","a":"بيوترفانول","t":"","x":"Stadol","n":"P","s":"هـ","u":"مسكن للألم وآلام الولادة ومساعد تخدير"},{"e":"CHLORAL HYDRATE","a":"كلورال هيدرات","t":"أكواكلورال","x":"","n":"P","s":"هـ","u":"علاج القلق والتوتر واضطرابات النوم"},{"e":"CHLORDIAZEPOXIDE","a":"كلورديازيبوكسيد","t":"ليبريوم","x":"Librium","n":"P","s":"د","u":"علاج نوبات الخوف والهلع والقرحة الهضمية واضطرابات النوم"},{"e":"CHLORMETHIAZOLE","a":"كلورميثيازول","t":"همينفرين، ديسترانيورين","x":"Heminevrin","n":"P","s":"هـ","u":"علاج ومنع أعراض انسحاب الكحول الحادة"},{"e":"CLOBAZAM","a":"كلوبازام","t":"أونفي","x":"Onfi","n":"P","s":"د","u":"علاج نوبات التشنج (متلازمة لينوكس غاستو)"},{"e":"CLONAZEPAM","a":"كلونازيبام","t":"ريفوتريل، كلوزيبام، اموتريل، كلونا","x":"Rivotril, Klonopin","n":"P","s":"د","u":"علاج الصرع ونوبات الهلع ومتلازمة الفم الحارق"},{"e":"CLORAZEPATE","a":"كلورازيبات","t":"ترانكسين، كلوريكسان، ترانوكسان","x":"Tranxene","n":"P","s":"د","u":"علاج القلق وأعراض انسحاب الكحول ومساعد في الصرع"},{"e":"DEXAMFETAMINE","a":"ديكسامفيتامين","t":"ديكسيدرين","x":"Dexedrine, Dexamphetamine","n":"P","s":"د","u":"منشط: علاج فرط الحركة وتشتت الانتباه والخدار"},{"e":"DIAZEPAM","a":"ديازيبام","t":"فاليوم، ستيدون، فالينيل، كالميام، نيوريل","x":"Valium","n":"P","s":"د","u":"علاج القلق وانسحاب الكحول وتشنج العضلات والصرع"},{"e":"EPHEDRINE","a":"إيفيدرين","t":"","x":"Ephedrine","n":"P","s":"هـ","u":"مزيل احتقان الأنف والجيوب"},{"e":"ETHANOL","a":"إيثانول","t":"","x":"","n":"P","s":"","u":"كحول طبي ومذيب (الكحول المسكر للشرب ممنوع)"},{"e":"FENOZOLE","a":"فينوزول","t":"","x":"","n":"P","s":"","u":"مادة مدرجة في جدول المؤثرات العقلية"},{"e":"FLURAZEPAM","a":"فلورازيبام","t":"دالمان","x":"Dalmane","n":"P","s":"د","u":"علاج الأرق والتوتر"},{"e":"KETAMINE","a":"كيتامين","t":"كيتالار","x":"Ketalar","n":"P","s":"هـ","u":"مخدر للعمليات وتخدير قبل البدء"},{"e":"LORAZEPAM","a":"لورازيبام","t":"لورانس، تيميستا، أتيفان","x":"Ativan","n":"P","s":"د","u":"علاج القلق قصير المدى"},{"e":"MEPROBAMATE","a":"ميبروبامات","t":"ميلتون، إكوانيل، كويفت","x":"Equanil","n":"P","s":"د","u":"علاج القلق قصير المدى"},{"e":"METHOHEXITAL","a":"ميثوهيكسيتال","t":"بريفايتل صوديوم","x":"Brevital","n":"P","s":"هـ","u":"مخدر وريدي للتخدير العميق"},{"e":"METHYLPHENIDATE","a":"ميثيل فينيديت","t":"ريتالين، كونسرتا","x":"Ritalin, Concerta","n":"P","s":"ب","u":"علاج فرط الحركة وتشتت الانتباه"},{"e":"MIDAZOLAM","a":"ميدازولام","t":"دورميكوم، ميداثيتك، أبنوديس","x":"Dormicum","n":"P","s":"د","u":"مهدئ قبل العمليات والفحوصات وللعناية المركزة"},{"e":"MODAFINIL","a":"مودافينيل","t":"بروفيجيل","x":"Provigil","n":"P","s":"هـ","u":"علاج النعاس المفرط (الخدار) وزيادة اليقظة"},{"e":"NALBUPHINE","a":"نالبوفين","t":"نوباين","x":"Nubain","n":"P","s":"هـ","u":"مسكن للألم وتنويم أثناء العمليات"},{"e":"NITRAZEPAM","a":"نيترازيبام","t":"نيترافيت، موجادون، إنسوما","x":"Mogadon","n":"P","s":"د","u":"علاج الأرق قصير المدة"},{"e":"NOREPHEDRINE","a":"نورإيفيدرين","t":"","x":"","n":"P","s":"","u":"مادة تدخل في مزيلات الاحتقان وكابتات الشهية"},{"e":"OXAZEPAM","a":"أوكسازيبام","t":"سيراكس، سيريباكس","x":"Serax","n":"P","s":"د","u":"علاج القلق وأعراض انسحاب الكحول"},{"e":"PEMOLINE","a":"بيمولين","t":"سيلرت","x":"Cylert","n":"P","s":"د","u":"علاج الإرهاق وفرط الحركة وتشتت الانتباه"},{"e":"PENTAZOCINE","a":"بنتازوسين","t":"تالوين، فورترال","x":"Talwin, Fortral","n":"P","s":"ج","u":"مسكن للألم المتوسط والشديد ومساعد تخدير"},{"e":"PENTOBARBITAL","a":"بنتوباربيتال","t":"نيمبوتال","x":"Nembutal","n":"P","s":"ج","u":"مهدئ ومنوم قصير المدة وللسيطرة على التشنجات الطارئة"},{"e":"PHENOBARBITAL","a":"فينوباربيتال","t":"سومينالتا، غاردينال، فينوكسال، كالمينال","x":"Luminal","n":"P","s":"د","u":"علاج الصرع والتشنجات المستمرة"},{"e":"PHENPROBAMATE","a":"فينبروباميت","t":"اكستاكول، جامافلكس، كويفلكس","x":"","n":"P","s":"هـ","u":"مزيل للقلق ومرخي للعضلات"},{"e":"PREGABALIN","a":"بريجابالين","t":"بريقابالين، ليريكا، بريجاديكس، ليرجابا، نيرفاكس، غابريكا","x":"Lyrica","n":"P","s":"هـ","u":"علاج ألم الأعصاب (السكر والحبل الشوكي) وألم الليف العضلي"},{"e":"PRIMIDONE","a":"بريميدون","t":"ميسولين","x":"Mysoline","n":"P","s":"هـ","u":"علاج التشنجات العصبية"},{"e":"TEMAZEPAM","a":"تيمازيبام","t":"ريستوريل","x":"Restoril","n":"P","s":"د","u":"علاج الأرق"},{"e":"THIOPENTAL","a":"ثيوبنتال","t":"","x":"Pentothal","n":"P","s":"هـ","u":"مخدر قبل العمليات ومضاد للتشنج وخفض ضغط الدماغ"},{"e":"TRANYLCYPROMINE","a":"ترانيلسيبرومين","t":"بارنات","x":"Parnate","n":"P","s":"هـ","u":"مضاد للاكتئاب"},{"e":"ZOLPIDEM","a":"زولبيديم","t":"أمبين، زولبيميست، إنترميزو","x":"Ambien, Stilnox","n":"P","s":"د","u":"علاج الأرق قصير المدى"},{"e":"GABAPENTIN","a":"جابابنتين","t":"جابنتين، نيورونتين، نيوروبلكس، جابانت، جابين، نوليكس، كونفنتين","x":"Neurontin","n":"P","s":"هـ","u":"علاج الصرع وألم الأعصاب (الهربس والسكر) والقلق"}];
function norm(s){return String(s||'').toLowerCase().replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^a-z0-9ء-ي]+/g,' ').replace(/\s+/g,' ').trim()}
DB.push({"e":"ESZOPICLONE","a":"إيزوبيكلون","t":"نايت كالم، لونيستا","x":"Night Calm, Lunesta","n":"U","s":"","u":"علاج الأرق وصعوبة النوم"});
DB.push({"e":"BARSHASHA","a":"برشاشا","t":"برشاشا، بارشاشا، همدرد برشاشا","x":"Barshasha, Hamdard Barshasha","n":"U","s":"","b":1,"m":"منع: يحتوي حسب مصادر على الأفيون. تأكد من الملصق والجدول الرسمي","u":"خلطة عشبية تقليدية للزكام والسعال والأرق"});
DB.push({"e":"METHAMPHETAMINE","a":"ميثامفيتامين","t":"شبو، كريستال، آيس","x":"Shabu, Crystal meth, Ice","n":"U","s":"","b":1,"m":"مخدر ممنوع التداول","u":"لا استخدام مرخص شائع"});
DB.push({"e":"FENETHYLLINE","a":"فينيثيلين","t":"كبتاجون، كابتاجون","x":"Captagon, Captagone","n":"U","s":"","b":1,"m":"منشط ممنوع التداول (حبوب الكبتاجون)","u":"لا استخدام مرخص"});
DB.push({"e":"HEROIN","a":"هيروين","t":"هيروين، هروين، ديامورفين","x":"Heroin, Diamorphine","n":"U","s":"","b":1,"m":"مخدر ممنوع التداول","u":"لا استخدام مرخص"});
DB.push({"e":"COCAINE","a":"كوكايين","t":"كوكايين، كوكاين","x":"Cocaine, Crack cocaine","n":"U","s":"","b":1,"m":"مخدر ممنوع التداول","u":"لا استخدام مرخص شائع"});
DB.push({"e":"HASHISH","a":"حشيش","t":"حشيش، حشيشة، ماريجوانا، مرجوانا، بانجو","x":"Hashish, Marijuana","n":"U","s":"","b":1,"m":"مخدر ممنوع التداول","u":"لا استخدام مرخص"});
DB.push({"e":"MDMA","a":"إكستاسي","t":"إكستاسي، اكستاسي، إكستازي","x":"MDMA, Ecstasy","n":"U","s":"","b":1,"m":"مؤثر عقلي ممنوع التداول","u":"لا استخدام مرخص"});
DB.push({"e":"LSD","a":"إل إس دي","t":"ال اس دي","x":"LSD","n":"U","s":"","b":1,"m":"مؤثر عقلي ممنوع التداول","u":"لا استخدام مرخص"});
DB.push({"e":"KHAT","a":"القات","t":"قات، قات يمني","x":"Khat, Qat, Catha edulis","n":"U","s":"","b":1,"m":"نبات ممنوع التداول","u":"لا استخدام مرخص"});
DB.push({"e":"SYNTHETIC CANNABINOIDS","a":"القنب الصناعي","t":"ستروكس، سبايس","x":"Strox, Synthetic cannabinoids","n":"U","s":"","b":1,"m":"مادة مخدرة صناعية ممنوعة التداول","u":"لا استخدام مرخص"});
var EXTRA={TRAMADOL:'TRAMAL,RYZOLT,ULTRAM,TRAMACET,ANADOL,ZALDIAR,TRAMADIC',ALPRAZOLAM:'XANAX,PRANAX,ALPRAX,ACTAZOLAM,PRAZOL,ZOLAM',DIAZEPAM:'VALIUM,DIAZEM,STESOLID,NERVIUM,DIASTAT',NITRAZEPAM:'ALODORM,DUMOLID,MOGADON',BROMAZEPAM:'LEXOTAN,LEXOTANIL',CODEINE:'PANADEINE',MORPHINE:'MSCONTIN,ORAMORPH',METHYLPHENIDATE:'RITALIN,RITALINE',CLONAZEPAM:'KLONOPIN,REVOTRIL',CHLORDIAZEPOXIDE:'BRALIX,POXIDIUM,LIBRAX',MODAFINIL:'BRAVAMAX,PROVIGIL',MIDAZOLAM:'DOMICUM,DORMICUM',KETAMINE:'TEKAM',PHENOBARBITAL:'EPILAN',BENZHEXOL:'AKISOL',PREGABALIN:'NERVAX,ZEGA,PREGADEX,LYRICA,NEUROGAB,LYRGABA'};
DB.forEach(function(d){var k=String(d.e||'').toUpperCase();if(EXTRA[k])d.t=(d.t?d.t+'،':'')+EXTRA[k]});
var IDX=DB.map(function(d){var al=[d.e,d.a].concat((d.t||'').split(/[،,]/),(d.x||'').split(/[،,]/)).map(norm).filter(function(a){return a.length>=3});return{d:d,al:al}});
function lookup(text){var q=norm(text),out=[];if(q.length<3)return out;var p=' '+q+' ';
  IDX.forEach(function(it){if(it.al.some(function(a){return p.indexOf(' '+a+' ')>-1||(q.length>=5&&a.indexOf(q)===0)}))out.push(it.d)});return out}
function schedText(h){if(h.m)return h.m;if(h.n==='U')return 'مقيد: يلزم التحقق من الجدول الرسمي';return (h.n==='N'?'مخدر – الجدول الأول':'مؤثر عقلي – الجدول الثاني')+(h.s?' فئة ('+h.s+')':'')}
function fix(r,hits){r=(r&&typeof r==='object')?r:{};
  if(['banned','restricted','allowed','unknown'].indexOf(r.status)<0)r.status='unknown';
  if(r.status==='allowed'&&!(r.src==='table')&&/يلزم التحقق|يلزم التأكد|التحقق منه|تأكد من تسجيل|غير مسجل|غير ظاهر/.test(String(r.reason||'')+' '+String(r.inspector||'')))r.status='unknown';
  if(hits.length){
    if(r.status==='allowed'||r.status==='unknown')r.status='restricted';
    if(hits.some(function(h){return h.b}))r.status='banned';
    r.src=hits.every(function(h){return h.n==='U'})?'list':'table';
    r.sched=hits.map(function(h){return (hits.length>1?h.a+': ':'')+schedText(h)}).join('\n');
    if(!r.uses)r.uses=hits[0].u;
    if(!r.name)r.name=hits.map(function(h){return h.a+' ('+h.e+')'}).join(' / ');
  }
  return r}

const GUIDE = '\n\nدليل الأشكال الميدانية (من دليل مديرية مكافحة المخدرات بمنطقة الرياض، الإصدار الأول). استخدمه للتعرف على المواد من الصور:\n- حبوب كبتاجون/أمفيتامين: أقراص بيضاء مستديرة غالباً، عليها نقش جمل أو نقش متعرج أو خط فاصل (تصنف banned).\n- حبوب الياباا: أقراص برتقالية صغيرة مستديرة منقوشة بحرف R أو WY (ميثامفيتامين، banned).\n- الحشيش: قطع بنية داكنة أو سوداء ملفوفة بالبلاستيك، أو سجائر ملفوفة بورق أبيض (banned).\n- الهيروين: كبسولات صغيرة بيضاوية بلون زيتي أو أخضر مغلفة (غالباً للبلع) أو مسحوق (banned).\n- الكوكايين: مسحوق أبيض في أكياس شفافة صغيرة أو خطوط (banned).\n- الشبو (الكريستال): بلورات بيضاء شفافة كالشظايا (banned).\n- الماريجوانا: أوراق وأزهار نبات القنب الخضراء (banned).\n- الأفيون: كتل سوداء لزجة (banned).\n- القات: أغصان وأوراق خضراء مائلة للبني في حزم (banned).\n- أدوات مرافقة تدل على التعاطي: ولاعة، مقص، ورق لف سجائر، غليون أو أنبوب تدخين، معلقة، مطحنة تبغ (اذكرها في inspector).\n- عقاقير الجدول الرسمي بعبواتها (restricted) وأسماؤها التجارية: ترامادول (Tramal, Ultram, Ryzolt, Tramacet, Zaldiar, Anadol)، ألبرازولام (Xanax, Pranax, Alprax)، ديازيبام (Valium, Diazem, Stesolid)، نيترازيبام (Mogadon, Dumolid)، بروميزيبام (Lexotan)، كلونازيبام (Klonopin, Rivotril)، كلورديازيبوكسايد (Librax, Bralix)، ميدازولام (Dormicum)، فينوباربيتال (Epilan)، كيتامين (Tekam)، مورفين (MS Contin)، كودايين، ميثيل فينيدايت (Ritalin)، مودافينيل (Provigil, Bravamax)، بينزهيكسول (Akisol)، بريقابالين (Lyrica, Nervax, Zega, Pregadex, Neurogab, Lyrgaba).\nإذا طابق شكل الحبة أو العبوة شيئاً من هذا فاذكر ذلك، لكن لا تجزم بنوع الحبة المفردة إلا بنقش أو عبوة واضحة.\n\nنقوش حبوب معروفة من الدليل نفسه (للمطابقة البصرية فقط، لا تجزم بها إلا إذا قرأت النقش بوضوح): قرص بيضاوي برتقالي مائل للأحمر بنقش 93 و225 = ترامادول. قرص أزرق مستدير بنقش 10 وDAN 5620 = ديازيبام. قرص أزرق مستدير بنقش 15 وحرف M، وقرص وردي بنقش M و30 = مورفين. كبسولة فيروزية بنقش V 2732 = كلورديازيبوكسايد. كبسولة صفراء بنقش NVR R40 = ميثيل فينيدايت (ريتالين). كبسولة زرقاء وصفراء بنقش WATSON 956 = كودايين. قرص أزرق بنقش V 2531 أو أقراص بنقش M C = كلونازيبام. قرص وردي بنقش ROCHE 2 = بروميزيبام. قرص أبيض بنقش TYLENOL 3 = كودايين. عند المطابقة ضع status=restricted وconf=medium على الأكثر، واكتب في reason أن النقش يطابق ما ورد في دليل مكافحة المخدرات وأنه تقدير بصري يلزمه فحص مخبري، ولا تكتب أنه مطابق لجدول رسمي.';
function rules(hits){
  var t='أنت خبير فحص لمفتشي المنافذ في السعودية. يُعطى لك اسم منتج أو وصفه (دواء، مخدر، مسكر، مكمل، مادة، أداة...). عرّف ما هو ثم صنّفه.\n'+
  'التصنيف (status):\n'+
  'banned = ممنوع دخوله أو تداوله: كل المخدرات غير الدوائية (حشيش، ماريجوانا، هيروين، كوكايين، كبتاجون، شبو/ميثامفيتامين، إكستاسي، LSD، أفيون، قات، فطر مخدر، بي سي بي، GHB، قنب صناعي مثل سبايس وK2، وأي مخدر شوارع)، المسكرات (خمر، بيرة، نبيذ، ويسكي، فودكا، وكل مشروب مسكر)، لحم الخنزير ومشتقاته (بيكون، هام، سجق، شحم أو جيلاتين خنزير)، الألعاب والأدوات الجنسية، المنشطات الجنسية والمكملات المغشوشة أو غير المسجلة، وأي بضاعة معروف منع دخولها السعودية (مثل المواد الإباحية والأسلحة).\n'+
  'restricted = مقيد: المنتجات العشبية والتقليدية والمكملات المستوردة غير المعروف تسجيلها لدى هيئة الغذاء والدواء (مثل الخلطات العشبية الهندية والباكستانية واليونانية)، وأدوية النوم والمهدئات (مثل زولبيديم وزوبيكلون وإيزوبيكلون)، والمسكنات الأفيونية القوية، والمنشطات الدوائية، حتى لو لم تظهر في الجدول أدناه، وكل ما ورد في الجدول الرسمي أدناه (أدوية مخدرة ومؤثرات عقلية لا تصرف إلا بوصفة مقيدة ويلزم لدخولها وصفة أو تصريح)، والمضادات الحيوية، وأدوية ضعف الانتصاب المسجلة (بوصفة)، وأي دواء له قيد فعلي معروف أو ضوابط كمية.\n'+
  'allowed = مسموح (عادي): باقي الأدوية والمكملات والفيتامينات وأدوية البرد والمفاصل والسكر والمعدة وأي منتج عادي. إن كان يُباع بوصفة فقط ولا يندرج ضمن أدوية النوم والمهدئات والمسكنات القوية والمنشطات فاذكر ذلك في الملاحظة دون أن تجعله مقيداً.\n'+
  'unknown = لم تتعرف عليه أو لم تتأكد.\n'+
  'مهم: صحح الأخطاء الإملائية، وافهم الاسم التجاري والعلمي بالعربي والإنجليزي. لا تخمن؛ إن شككت فأعد unknown. الكحول المسكر ممنوع حتى لو ورد الإيثانول في الجدول (الإيثانول الطبي فقط مقيد).\n'+
  'الكتابة بعربية بسيطة جداً: كل حقل جملة قصيرة واحدة (التفاصيل جملتان كحد أقصى)، بلا كلام زائد.\n'+
  'أي منتج أو خلطة تحتوي على الأفيون أو المورفين (حتى لو كانت عشبية أو تقليدية أو كانت الجرعة صغيرة) حالتها banned، وما يحتوي على الكودايين حالته restricted على الأقل. إن ظهرت في المكونات كلمات مثل أفيون أو Afyun أو Papaver somniferum أو opium أو morphine فهذا banned.\n'+
  'لا تضع allowed إلا إذا كنت متأكداً أن المنتج شائع ومعروف ومسجل. وإن ذكرت في تفاصيلك أن التسجيل أو التركيبة يلزم التحقق منها فالحالة ليست allowed.\n'+
  'قاعدة صارمة: أنت أداة معلومات مساعدة وليس جهة قرار. لا تصدر أي أمر أو توجيه بإجراء للمفتش أبداً (ممنوع قول: اسمح، امنع، صادر، احجز، أوقف، أرسل، سجّل مخالفة، أو ما شابه). صف حالة المنتج والمعلومة النظامية فقط، مثل: يتطلب وصفة طبية، أو مدرج في جدول المؤثرات، أو يلزم التحقق من الجهة المختصة. القرار والإجراء للمفتش وفق الأنظمة.\n'+
  'أعد JSON فقط بلا أي نص آخر: {"status":"banned|restricted|allowed|unknown","name":"اسم المنتج + المادة الفعالة","uses":"يستخدم لـ...","reason":"تفاصيل مبسطة: ليش هذا التصنيف","inspector":"ملاحظة معلوماتية قصيرة للمفتش (حقيقة أو ما يُتحقق منه) دون أي أمر أو توجيه بإجراء"}\n';
  if(hits.length)t+='\nمطابقة من الجدول الرسمي لهذا المنتج (اعتمد عليها):\n'+hits.map(function(h){return h.e+' | '+h.a+' | '+schedText(h)+' | '+h.u}).join('\n')+'\n';
  t+='\nالجدول الرسمي كاملاً (الاسم الإنجليزي|العربي|الأسماء التجارية|النوع):\n'+DB.map(function(d){return d.e+'|'+d.a+'|'+d.t+(d.x?'، '+d.x:'')+'|'+(d.n==='N'?'مخدر':'مؤثر عقلي')}).join('\n');
  return t+GUIDE;
}

function same(a, b) { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); }
function who(code) {
  const us = (process.env.USERS || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  for (const it of us) { if (code && it.indexOf(':') > 0 && same(it, code)) return it.slice(0, it.indexOf(':')); }
  const list = (process.env.ACCESS_CODES || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  for (const it of list) {
    const i = it.indexOf(':'), c = i < 0 ? it : it.slice(0, i), n = i < 0 ? 'user' : it.slice(i + 1);
    if (code && same(c, code)) return n;
  }
  return null;
}
async function ask(content, mt) {
  const ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 25000);
  try {
    if (process.env.GEMINI_API_KEY) {
      const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : content;
      const parts = blocks.map(function (b) {
        return b.type === 'image' ? { inline_data: { mime_type: b.source.media_type, data: b.source.data } } : { text: b.text };
      });
      const models = [process.env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'].filter(function (m, k, a) { return m && a.indexOf(m) === k; });
      let last = 'none';
      for (let k = 0; k < models.length; k++) {
        const model = models[k];
        const gc = { maxOutputTokens: (mt || 1500) + 3000, temperature: 0.1 };
        if (model.indexOf('2.5') > -1) gc.thinkingConfig = { thinkingBudget: 0 };
        const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
          method: 'POST', signal: ctl.signal,
          headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY, 'content-type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: gc })
        });
        if (!r.ok) {
          let tx = ''; try { tx = (await r.text()).slice(0, 300); } catch (e) {}
          last = model + ' ' + r.status;
          console.error('GEMINI_ERR', model, r.status, tx);
          if (r.status === 401 || r.status === 403 && /API key|API_KEY/i.test(tx)) break;
          continue;
        }
        const j = await r.json();
        const c = (j.candidates || [])[0];
        const t = ((c && c.content && c.content.parts) || []).map(function (p) { return p.text || ''; }).join('');
        if (t) return t;
        console.error('GEMINI_EMPTY', model, JSON.stringify(j).slice(0, 200));
      }
      throw new Error('gemini ' + last);
    }
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', signal: ctl.signal,
      headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY || '', 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: process.env.MODEL || 'claude-sonnet-5-5', max_tokens: mt || 1500, messages: [{ role: 'user', content: content }] })
    });
    if (!r.ok) throw new Error('api ' + r.status);
    const j = await r.json();
    return (j.content || []).map(function (b) { return b.text || ''; }).join('');
  } finally { clearTimeout(tm); }
}
function parse(t) { try { const m = String(t).match(/\{[\s\S]*\}/); return m ? JSON.parse(m[0]) : null; } catch (e) { return null; } }
function out(code, obj) { return { statusCode: code, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, body: JSON.stringify(obj) }; }

const PILL = '\n\nإذا كانت الصورة لحبوب أو أقراص أو كبسولات بدون عبوة: (1) اقرأ أي نقش أو رمز أو شعار أو رقم على الحبة (imprint) وانظر اللون والشكل والخط الفاصل. (2) حدد أرجح نوع بناءً على النقش المعروف، وإن لم يوجد نقش واضح فلا تخمن. (3) ضع في look وصف الحبة بجملة قصيرة، وفي conf درجة ثقتك: high فقط إذا النقش واضح ومعروف، وإلا medium أو low. (4) الأقراص المنقوشة المعروفة بكبتاجون أو الأمفيتامين أو الإكستاسي أو أي حبة شارع بلا ترخيص تُصنَّف banned. إن طابقت دواء من الجدول الرسمي فهي restricted. إن كانت دواء عادياً معروفاً النقش فهي allowed. (5) إن كانت الثقة low أو لا يوجد نقش يمكن قراءته فأعد status=unknown. وإذا كان النقش بخط غير لاتيني أو غير مقروء فاكتب في look وصف الحبة بدقة (اللون والشكل ونوع الخط) وفي reason جملة مثل: كبسولة بنقش غير لاتيني تشبه الكبسولات الدوائية، لا يمكن تحديد المادة بصرياً. (6) في inspector اكتب دائماً أن الحبة بدون عبوة تقدير بصري فقط ويلزم فحص مخبري للتأكيد قبل أي إجراء نظامي، ولا تصدر أي أمر أو قرار بإجراء.';

const BATCH = '\n\nهذه الصورة قد تحتوي عدة أصناف مضبوطة معاً (علب، زجاجات، حبوب، مواد، منتجات). افصل كل صنف ظاهر واضح بشكل مستقل (حتى 8 أصناف كحد أقصى، الأهم أولاً). لكل صنف اقرأ ما عليه أو صفه ثم صنّفه بنفس قواعد التصنيف أعلاه. تجاهل الأغراض العادية غير المتعلقة (طاولة، ورق، يد). تجاهل صيغة JSON الفردية أعلاه، وأعد JSON فقط بهذه الصيغة: {"items":[{"read":"ما قرأته أو وصف قصير","lang":"لغة النص إن لم تكن عربية أو إنجليزية","tr":"ترجمة عربية قصيرة للنص المهم","name":"اسم الصنف","status":"banned|restricted|allowed|unknown","reason":"جملة قصيرة جداً","inspector":"ملاحظة معلوماتية قصيرة دون أمر","pill":true أو false,"conf":"high|medium|low"}]}. للحبوب بلا عبوة: لا تجزم إلا بنقش واضح وإلا status=unknown وconf=low. اجعل كل حقل جملة قصيرة جداً لتسرّع الرد.';

const MULTI = '\n\nإذا ظهر في الصورة عدة أصناف مختلفة بوضوح (من 2 إلى 8 أصناف، مثل علب أو زجاجات أو حبوب مختلفة معاً) فأعد بدلاً من الصيغة الفردية JSON بهذه الصيغة فقط: {"items":[{"read":"ما قرأته أو وصف قصير","lang":"لغة النص إن لم تكن عربية أو إنجليزية","tr":"ترجمة عربية قصيرة للنص المهم","name":"اسم الصنف","status":"banned|restricted|allowed|unknown","reason":"جملة قصيرة جداً","inspector":"ملاحظة معلوماتية قصيرة دون أمر","pill":true أو false,"conf":"high|medium|low"}]} مع الأهم أولاً، وتجاهل الأغراض غير المتعلقة. وإذا كان في الصورة صنف واحد فقط فأعد الصيغة الفردية المعتادة.';
const core = async function (ev) {
  if (ev.httpMethod !== 'POST') return out(405, { error: 'method' });
  let b;
  try { b = JSON.parse(ev.isBase64Encoded ? Buffer.from(ev.body || '', 'base64').toString('utf8') : (ev.body || '{}')); } catch (e) { return out(400, { error: 'bad' }); }
  const user = who(String(b.code || ''));
  if (!user) return out(401, { error: 'code' });
  if (b.action === 'ping') return out(200, { ok: true, name: user });

  if (b.action === 'batch') {
    const img = String(b.image || '');
    if (!img || img.length > 5000000) return out(400, { error: 'image' });
    console.log(JSON.stringify({ user: user, action: 'batch', at: new Date().toISOString() }));
    try {
      const raw = parse(await ask([
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img } },
        { type: 'text', text: rules([]) + BATCH }
      ], 2500));
      const list = (raw && Array.isArray(raw.items)) ? raw.items.slice(0, 8) : [];
      const items = list.map(function (it) {
        const h = lookup(String((it && it.read) || '') + ' ' + String((it && it.name) || ''));
        return fix(it, h);
      });
      await logEv(user, items);
      return out(200, { items: items });
    } catch (e) { return out(502, { error: 'ai' }); }
  }

  let hits = [], content, withRead = false;
  if (b.action === 'check') {
    const text = String(b.text || '').trim().slice(0, 300);
    if (!text) return out(400, { error: 'empty' });
    hits = lookup(text);
    content = rules(hits) + '\n\nالمنتج المطلوب فحصه: ' + text;
  } else if (b.action === 'image') {
    const img = String(b.image || '');
    if (!img || img.length > 5000000) return out(400, { error: 'image' });
    withRead = true;
    content = [
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: img } },
      { type: 'text', text: rules([]).replace('"inspector":"ملاحظة معلوماتية قصيرة للمفتش (حقيقة أو ما يُتحقق منه) دون أي أمر أو توجيه بإجراء"}', '"inspector":"ملاحظة معلوماتية قصيرة للمفتش (حقيقة أو ما يُتحقق منه) دون أي أمر أو توجيه بإجراء","read":"ما قرأته حرفياً من الصورة (اسم العبوة أو الرمز المنقوش على الحبة أو وصف قصير جداً)","pill":"true إذا كانت الصورة حبوباً أو أقراصاً أو كبسولات بدون عبوة، وإلا false","look":"وصف الحبة: اللون والشكل والحجم والخط والنقش","lang":"لغة النص على العبوة إن لم تكن العربية أو الإنجليزية (مثل: الصينية)، وإلا اتركه فارغاً","tr":"ترجمة عربية قصيرة للنص المهم على العبوة (الاسم، المادة الفعالة، الاستخدام) إن كانت لغته غير العربية، وإلا اتركه فارغاً","conf":"high|medium|low"}') + PILL + MULTI + '\n\nقد تكون العبوة بأي لغة (صينية، كورية، يابانية، تايلندية، هندية، روسية، تركية، فارسية، أوردية، فرنسية، وغيرها): اقرأ النص بلغته الأصلية، واستخرج الاسم التجاري والمادة الفعالة، ثم صنّف حسب المادة الفعالة لا حسب اللغة.\n\nالمنتج في الصورة المرفقة: اقرأ ما عليه أو صفه ثم صنّفه.' }
    ];
  } else return out(400, { error: 'action' });

  console.log(JSON.stringify({ user: user, action: b.action, at: new Date().toISOString() }));
  try {
    let r = parse(await ask(content, withRead ? 2500 : 1500)) || { status: 'unknown', reason: 'ما قدرت أقرأ الصورة بوضوح. صوّرها أقرب وبإضاءة أفضل وحاول مرة ثانية.' };
    if (withRead && r && Array.isArray(r.items)) {
      if (r.items.length > 1) {
        const many = r.items.slice(0, 8).map(function (it) { return fix(it, lookup(String((it && it.read) || '') + ' ' + String((it && it.name) || ''))); });
        await logEv(user, many);
        return out(200, { items: many });
      }
      r = r.items[0] || { status: 'unknown', reason: 'ما قدرت أقرأ الصورة بوضوح. صوّرها أقرب وبإضاءة أفضل وحاول مرة ثانية.' };
    }
    if (withRead) hits = lookup((r.read || '') + ' ' + (r.name || ''));
    const fin = fix(r, hits);
    await logEv(user, [{ name: fin.name || fin.read || (b.action === 'check' ? String(b.text || '') : ''), status: fin.status }]);
    return out(200, { result: fin });
  } catch (e) {
    if (hits.length) { const f2 = fix({}, hits); await logEv(user, [{ name: f2.name || (b.action === 'check' ? String(b.text || '') : ''), status: f2.status }]); return out(200, { result: f2 }); }
    return out(502, { error: 'ai' });
  }
};

module.exports = async function (req, res) {
  let body = req.body;
  if (body && typeof body === 'object') body = JSON.stringify(body);
  const r = await core({ httpMethod: req.method, body: body || '', isBase64Encoded: false });
  res.status(r.statusCode).setHeader('content-type', r.headers['content-type']).setHeader('cache-control', 'no-store').send(r.body);
};

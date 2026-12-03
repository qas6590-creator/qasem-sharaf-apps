const cfg = window.APP_CONFIG;
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const desc = {
  fa: { hadi: 'همراه معنوی شما برای ذکر، قرآن، زیارت، دعا و یادآوری‌های هوشمند.', prayercounter: 'شمارشگر هوشمند رکعت‌ها و سجده‌ها با حالت تمرکز.', tasbihcounter: 'شمارش ذکر و صلوات با هماهنگی آیفون و اپل‌واچ.', mafiarole: 'مدیریت نقش‌ها، زمان‌سنج و رویدادهای بازی مافیا.', fiqhyar: 'جست‌وجوی منبع‌محور احکام و پرسش‌های فقهی آیت‌الله سیستانی.', photofix: 'تغییر اندازه، چرخش و ذخیرهٔ سریع عکس‌ها.', nirova: 'همراه خصوصی تمرین برای برنامهٔ قدرت، پیشرفت و ریکاوری.', stringpicture: 'تبدیل عکس‌ها به الگوهای دقیق هنر نخ و میخ.', haramguide: 'راهنمای جامع اماکن مقدس اسلامی و مقصدهای زیارتی.', azango: 'اوقات شرعی دقیق، جهت قبله و یادآوری‌های روزانه برای عبادت.' },
  ar: { hadi: 'رفيقك الروحي للذكر والقرآن والزيارات والأدعية والتذكيرات الذكية.', prayercounter: 'عداد ذكي للركعات والسجدات مع وضع التركيز.', tasbihcounter: 'تتبع الأذكار والصلوات مع مزامنة الآيفون وآبل ووتش.', mafiarole: 'إدارة الأدوار والمؤقت والأحداث في لعبة المافيا.', fiqhyar: 'بحث موثق في الأحكام والأسئلة الفقهية للسيد السيستاني.', photofix: 'تغيير حجم الصور وتدويرها وحفظها بسرعة.', nirova: 'رفيق تدريب خاص لبرامج القوة والتقدم والاستشفاء.', stringpicture: 'تحويل الصور إلى أنماط دقيقة لفن الخيط والمسامير.', haramguide: 'دليل شامل للأماكن الإسلامية المقدسة ووجهات الزيارة.', azango: 'أوقات صلاة دقيقة واتجاه القبلة وتذكيرات يومية هادفة.' },
  sv: { hadi: 'Din andliga följeslagare för dhikr, Koranen, ziyarat, böner och smarta påminnelser.', prayercounter: 'En smart räknare för böner och prostrationer med fokusläge.', tasbihcounter: 'Följ dhikr och salawat med synkronisering mellan iPhone och Apple Watch.', mafiarole: 'Hantera roller, timer och händelser i Mafia-spelet.', fiqhyar: 'Källbaserad sökning efter islamiska regler och frågor från Ayatollah Sistani.', photofix: 'Ändra storlek, rotera och spara foton snabbt.', nirova: 'En privat träningspartner för styrka, framsteg och återhämtning.', stringpicture: 'Förvandla foton till detaljerade mönster för strängkonst.', haramguide: 'En komplett guide till islamiska heliga platser och pilgrimsresor.', azango: 'Exakta bönetider, Qibla-riktning och genomtänkta dagliga påminnelser.' }
};
const tr = {
  en: { home: 'Home', apps: 'Apps', support: 'Support', privacy: 'Privacy Policy', heroTitle: 'Small ideas.<br><em>Useful apps.</em>', heroLead: 'Explore a collection of thoughtful applications designed to make everyday life easier, calmer and more creative.', explore: 'Explore apps ↗', contact: 'Get in touch →', applications: 'Applications', letsTalk: 'Let’s talk.', supportLead: 'Questions, feedback, or ideas? I’d love to hear from you.', appStore: 'App Store ↗', openApp: 'Open app ↗' },
  fa: { home: 'خانه', apps: 'برنامه‌ها', support: 'پشتیبانی', privacy: 'حریم خصوصی', heroTitle: 'ایده‌های کوچک.<br><em>برنامه‌های کاربردی.</em>', heroLead: 'مجموعه‌ای از برنامه‌های کاربردی برای ساده‌تر و آرام‌تر کردن زندگی روزمره.', explore: 'مشاهده برنامه‌ها ↗', contact: 'ارتباط با ما →', applications: 'برنامه‌ها', letsTalk: 'با ما در تماس باشید.', supportLead: 'سؤال، پیشنهاد یا بازخورد دارید؟ خوشحال می‌شویم بشنویم.', appStore: 'مشاهده در App Store ↗', openApp: 'باز کردن برنامه ↗' },
  ar: { home: 'الرئيسية', apps: 'التطبيقات', support: 'الدعم', privacy: 'الخصوصية', heroTitle: 'أفكار صغيرة.<br><em>تطبيقات مفيدة.</em>', heroLead: 'مجموعة من التطبيقات العملية التي تجعل الحياة اليومية أسهل وأكثر هدوءاً.', explore: 'استكشف التطبيقات ↗', contact: 'تواصل معنا →', applications: 'التطبيقات', letsTalk: 'لنتحدث.', supportLead: 'لديك سؤال أو اقتراح؟ يسعدنا سماعك.', appStore: 'فتح في App Store ↗', openApp: 'فتح التطبيق ↗' },
  sv: { home: 'Hem', apps: 'Appar', support: 'Support', privacy: 'Integritet', heroTitle: 'Små idéer.<br><em>Användbara appar.</em>', heroLead: 'Utforska genomtänkta appar som gör vardagen enklare, lugnare och mer kreativ.', explore: 'Utforska appar ↗', contact: 'Kontakta oss →', applications: 'Applikationer', letsTalk: 'Låt oss prata.', supportLead: 'Frågor, feedback eller idéer? Hör gärna av dig.', appStore: 'Öppna i App Store ↗', openApp: 'Öppna appen ↗' }
};
let lang = localStorage.lang || 'en';
const key = (id) => id.replaceAll('-', '');
function card(a) {
  const d = desc[lang]?.[key(a.id)] || a.description;
  const direct = a.appLink ? `<a class="button small secondary" href="${esc(a.appLink)}">${tr[lang].openApp}</a>` : '';
  return `<article class="app-card"><div class="app-media"><img src="${esc(a.icon)}" alt="${esc(a.name)} icon" loading="lazy"></div><div class="app-body"><span class="tag">${esc(a.category)}</span><h3>${esc(a.name)}</h3><p>${esc(d)}</p><div class="card-actions">${direct}<a class="button small primary" href="${esc(a.appStoreUrl)}" target="_blank" rel="noopener">${tr[lang].appStore}</a></div></div></article>`;
}
function render() { document.querySelector('#app-grid').innerHTML = cfg.apps.map(card).join(''); }
function setLang(v) {
  lang = tr[v] ? v : 'en';
  const t = tr[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = ['fa', 'ar'].includes(lang) ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((e) => { if (t[e.dataset.i18n]) e.innerHTML = t[e.dataset.i18n]; });
  localStorage.lang = lang;
  if (language) language.value = lang;
  render();
}
const language = document.querySelector('#language');
if (language) language.addEventListener('change', (e) => setLang(e.target.value));
setLang(lang);
const tg = document.querySelector('#telegram');
if (tg && cfg.telegramUrl) { tg.hidden = false; tg.href = cfg.telegramUrl; tg.target = '_blank'; }
document.querySelectorAll('.theme').forEach((b) => b.onclick = () => { document.documentElement.classList.toggle('light'); localStorage.theme = document.documentElement.classList.contains('light') ? 'light' : 'dark'; });
if (localStorage.theme === 'light') document.documentElement.classList.add('light');

const TEL = '905064311761';
const ISLER = {
  elektrik: ['Avize, lamba montajı', 'Priz, anahtar değişimi', 'Armatür montajı', 'LED aydınlatma', 'Elektrik arızası'],
  su: ['Musluk tamiri', 'Rezervuar tamiri', 'Klozet sorunu', 'Su armatürü değişimi', 'Su tesisatı tamiri'],
  kapi: ['Kapı ayarı, tamiri', 'Kilit değişimi', 'Menteşe tamiri', 'Pencere ayarı', 'Sineklik montajı', 'Kulp değişimi'],
  mobilya: ['Dolap, gardırop kurulumu', 'Kitaplık, raf', 'Masa, sandalye', 'TV ünitesi', 'Dolap kapağı ayarı', 'Çekmece tamiri'],
  duvar: ['Delik, çatlak tamiri', 'Alçıpan onarımı', 'Sıva tamiri', 'Silikon, derz'],
  isik: ['Spot lamba montajı', 'Dış aydınlatma', 'Bahçe, balkon aydınlatması', 'Sensörlü aydınlatma'],
  tv: ['TV askı aparatı', 'Ayna montajı', 'Tablo asma', 'Duvar rafı']
};
const secilen = [];
const notEl = document.getElementById('not'), panel = document.getElementById('isler-sec');
const gonder = [document.getElementById('gonder'), document.getElementById('gonder-alt')];
const sayac = document.getElementById('sayac');

const mesaj = () => secilen.length
  ? `Merhaba Komşum Usta, evde şu işler var:\n${secilen.map((s, i) => `${i + 1}. ${s}`).join('\n')}\nKeşif için ne zaman gelebilirsiniz?`
  : 'Merhaba Komşum Usta, evde küçük bir iş için keşif istiyorum.';

const ciz = () => {
  const fazla = secilen.length > 9 ? secilen.length - 8 : 0;
  notEl.innerHTML = secilen.slice(0, fazla ? 8 : 9).map(s => `<li><span>${s}</span><button type="button" data-sil="${s}" aria-label="${s} işini sil"><svg class="ik"><use href="#i-x"/></svg></button></li>`).join('')
    + (fazla ? `<li class="fazla">+${fazla} iş daha</li>` : '');
  document.getElementById('alt-yazi').textContent = secilen.length ? `Listeyi gönder (${secilen.length})` : 'Listeyi gönder';
  gonder.forEach(a => { a.href = `https://wa.me/${TEL}?text=${encodeURIComponent(mesaj())}`; });
  sayac.textContent = secilen.length ? `${secilen.length} iş, ücretsiz keşif` : 'Ücretsiz keşif';
  document.querySelectorAll('[data-is]').forEach(b => b.setAttribute('aria-pressed', secilen.includes(b.dataset.is)));
};
const degistir = s => {
  const i = secilen.indexOf(s);
  i < 0 ? secilen.push(s) : secilen.splice(i, 1);
  ciz();
};
const dugme = s => `<button type="button" class="is" data-is="${s}" aria-pressed="false"><svg class="ik"><use href="#i-plus"/></svg>${s}</button>`;

const katlar = document.querySelectorAll('.kat [role=tab]');
const katGoster = k => {
  katlar.forEach(b => { const s = b.dataset.k === k; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
  panel.innerHTML = ISLER[k].map(dugme).join('');
  ciz();
};
katlar.forEach((b, i) => {
  b.addEventListener('click', () => katGoster(b.dataset.k));
  b.addEventListener('keydown', e => {
    const y = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!y) return;
    e.preventDefault();
    const s = katlar[(i + y + katlar.length) % katlar.length];
    s.focus(); katGoster(s.dataset.k);
  });
});
document.querySelectorAll('.kart').forEach(k => k.addEventListener('click', () => katGoster(k.dataset.k)));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-is],[data-sil]');
  if (b) degistir(b.dataset.is || b.dataset.sil);
});
katGoster('elektrik');

const menuAc = document.querySelector('.menu-ac'), menu = document.getElementById('menu');
menuAc.addEventListener('click', () => menuAc.setAttribute('aria-expanded', menu.classList.toggle('acik')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('acik'); menuAc.setAttribute('aria-expanded', false); } });

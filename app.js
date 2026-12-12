const TEL = '905064311761';
const ISLER = {
  elektrik: ['Avize, lamba montajı', 'Priz, anahtar değişimi', 'Armatür montajı', 'LED aydınlatma', 'Elektrik arızası'],
  su: ['Musluk tamiri', 'Rezervuar tamiri', 'Klozet sorunu', 'Su armatürü değişimi', 'Su tesisatı tamiri'],
  mobilya: ['Dolap, gardırop kurulumu', 'Kitaplık, raf', 'Masa, sandalye', 'TV ünitesi', 'Dolap kapağı ayarı', 'Çekmece tamiri'],
  kapi: ['Kapı ayarı, tamiri', 'Kilit değişimi', 'Menteşe tamiri', 'Pencere ayarı', 'Sineklik montajı', 'Kulp değişimi'],
  isik: ['Spot lamba montajı', 'Dış aydınlatma', 'Bahçe, balkon aydınlatması', 'Sensörlü aydınlatma'],
  duvar: ['Delik, çatlak tamiri', 'Alçıpan onarımı', 'Sıva tamiri', 'Silikon, derz'],
  tv: ['TV askı aparatı', 'Ayna montajı', 'Tablo asma', 'Duvar rafı']
};
const secilen = [];
const wa = m => `https://wa.me/${TEL}?text=${encodeURIComponent(m)}`;
const mesaj = () => secilen.length
  ? `Merhaba Komşum Usta, evde şu işler var:\n${secilen.map((s, i) => `${i + 1}. ${s}`).join('\n')}\nKeşif için ne zaman gelebilirsiniz?`
  : 'Merhaba Komşum Usta, evde küçük bir iş için keşif istiyorum.';

document.querySelectorAll('.kart').forEach(k => {
  k.querySelector('ul').innerHTML = ISLER[k.dataset.k].map(s =>
    `<li><label><input type="checkbox" value="${s}"><span>${s}</span></label></li>`).join('');
});

const listeDugme = document.getElementById('liste-dugme');
const guncelle = () => {
  const n = secilen.length, href = wa(mesaj());
  ['gonder', 'gonder-alt', 'liste-dugme'].forEach(id => { document.getElementById(id).href = href; });
  listeDugme.hidden = !n;
  document.getElementById('liste-yazi').textContent = `Listeyi gönder (${n})`;
  document.getElementById('alt-yazi').textContent = n ? `Listeyi gönder (${n})` : 'WhatsApp';
  document.getElementById('gonder-yazi').textContent = n ? `${n} işlik listeyi gönder` : 'WhatsApp’tan yaz';
};
document.addEventListener('change', e => {
  const c = e.target;
  if (c.type !== 'checkbox') return;
  const i = secilen.indexOf(c.value);
  if (c.checked && i < 0) secilen.push(c.value);
  if (!c.checked && i >= 0) secilen.splice(i, 1);
  guncelle();
});
guncelle();

const menuAc = document.querySelector('.menu-ac'), menu = document.getElementById('menu');
menuAc.addEventListener('click', () => menuAc.setAttribute('aria-expanded', menu.classList.toggle('acik')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('acik'); menuAc.setAttribute('aria-expanded', false); } });

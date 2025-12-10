// === Hero Slider ===
let slides=document.querySelectorAll('.slide'); let currentSlide=0;
const next=document.querySelector('.next'); const prev=document.querySelector('.prev');
function showSlide(i){ slides.forEach(s=>s.classList.remove('active')); slides[i].classList.add('active'); }
function nextSlide(){ currentSlide=(currentSlide+1)%slides.length; showSlide(currentSlide); }
function prevSlide(){ currentSlide=(currentSlide-1+slides.length)%slides.length; showSlide(currentSlide); }
next.addEventListener('click',nextSlide); prev.addEventListener('click',prevSlide);
setInterval(nextSlide,5000);

// === Popup Budaya Hari Ini & Info Umum ===
function setupPopup(buttonSelector, popupId, titleId, textId){
  const popup=document.getElementById(popupId);
  const title=document.getElementById(titleId);
  const text=document.getElementById(textId);
  const close=popup.querySelector('.close');

  document.querySelectorAll(buttonSelector).forEach(btn=>{
    btn.addEventListener('click', ()=>{
      title.innerText=btn.dataset.title || "Info";
      text.innerText=btn.dataset.content || "Konten tidak tersedia";
      popup.style.display='flex';
      setTimeout(()=>{popup.classList.add('show');},10);
    });
  });

  close.addEventListener('click', ()=>{
    popup.classList.remove('show');
    setTimeout(()=>{popup.style.display='none';},300);
  });

  window.addEventListener('click', e=>{ if(e.target===popup){ popup.classList.remove('show'); setTimeout(()=>{popup.style.display='none';},300); } });
}

// Popups umum
setupPopup('.btn-popup','popup','popup-title','popup-text');

// Budaya Hari Ini Random
const budayaBtn=document.getElementById('showPopup');
budayaBtn.addEventListener('click', ()=>{
  const budayaArray=[
    "Batik Cirebon memiliki motif Megamendung yang terkenal.",
    "Tari Topeng Cirebon menceritakan kisah legenda lokal.",
    "Empal Gentong adalah kuliner khas yang unik dari Cirebon.",
    "Keraton Kasepuhan adalah pusat budaya dan sejarah kota Cirebon."
  ];
  const idx=Math.floor(Math.random()*budayaArray.length);
  const popup=document.getElementById('popup');
  const title=document.getElementById('popup-title');
  const text=document.getElementById('popup-text');
  title.innerText="Budaya Hari Ini";
  text.innerText=budayaArray[idx];
  popup.style.display='flex';
  setTimeout(()=>{popup.classList.add('show');},10);
});

// === Popup khusus (Tari, Kuliner, Wisata) ===
function setupPopupWithImg(buttonSelector,popupId,titleId,imgId,descId){
  const popup=document.getElementById(popupId);
  const title=document.getElementById(titleId);
  const img=document.getElementById(imgId);
  const desc=document.getElementById(descId);
  const close=popup.querySelector('.close');

  document.querySelectorAll(buttonSelector).forEach(btn=>{
    btn.addEventListener('click', ()=>{
      title.innerText=btn.dataset.title;
      img.src=btn.dataset.img;
      img.alt=btn.dataset.title;
      desc.innerText=btn.dataset.desc;
      popup.style.display='flex';
      setTimeout(()=>{popup.classList.add('show');},10);
    });
  });

  close.addEventListener('click', ()=>{
    popup.classList.remove('show');
    setTimeout(()=>{popup.style.display='none';},300);
  });

  window.addEventListener('click', e=>{ if(e.target===popup){ popup.classList.remove('show'); setTimeout(()=>{popup.style.display='none';},300); } });
}

// Tari
setupPopupWithImg('.btn-tari','tari-popup','tari-title','tari-img','tari-desc');
// Kuliner
setupPopupWithImg('.btn-kuliner','kuliner-popup','kuliner-title','kuliner-img','kuliner-desc');
// Wisata
setupPopupWithImg('.btn-wisata','wisata-popup','wisata-title','wisata-img','wisata-desc');

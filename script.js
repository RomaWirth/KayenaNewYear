/* ===== НАСТРОЙКИ: меняйте здесь ===== */

// Фото для слайдера на главном экране (путь к файлу или base64).
// Чтобы добавить фото, положите его в папку photos и добавьте строку в список.
const HERO_PHOTOS = [
  {src:"photos/hero2.jpg"},
  {src:"photos/hero1.jpg"}
];
const SLIDE_SECONDS = 5; // как часто листать само, 0 = не листать

// Галерея: title и date/place (подписи), text (воспоминание), src (ссылка на фото или base64)
const MOMENTS = [
  {title:"Наш первый диалог", meta:"", text:"Как сейчас помню, как я просто сидел никого не трогал, и тут мне высказывают недовольство цветами и баннером моего профиля ахаха", src:"photos/moment3.png", alt:"Скриншот личных сообщений", spoiler:true},
  {title:"Наши поигрульки", meta:"", text:"Я обожаю с тобой играть и проводить время, в какую бы игру не играли, или аниме/фильм мы не смотрели, с тобой никогда не заскучаю", src:"photos/moment2.png", alt:"Существо из игры на фиолетовом фоне", spoiler:true},
  {title:"Хейтер", meta:"", text:"Ну, и как же не вспомнить Лесю, которая меня нереально хейтила ахаха. Я думаю она всё ещё меня недолюбливает)", src:"photos/moment1.png", alt:"Скриншот переписки", spoiler:true},
  // Карточка со слайдером: список картинок в slides. Спойлер: spoiler:true (убрать: false)
  {title:"Милости", meta:"", text:"Все наши бесчисленные миленькие моменты, которые у нас были 🤗", slides:["photos/pic1.png","photos/pic2.png","photos/pic3.png","photos/pic4.png", "photos/pic5.png"], alt:"Фото из слайдера", spoiler:true}
];

// Купоны: title и text. Можно менять и добавлять
const COUPONS = [
  {id:"tea",   title:"Весь день только для нас двоих", text:"Целый день бронируешь только под наши посиделки без посторонних"},
  {id:"talk",  title:"Сыворотка правды", text:"Один вопрос на абсолютно любую тему, на который я должен ответить только правду"},
  {id:"slow",  title:"Помощник по вызову", text:"Я знаю как тебе иногда впадлу что-то делать или фармить, поэтому вот купон на любое что-нибудь, что тебе будет впадлу делать"},
  {id:"wish",  title:"Одно маленькое желание", text:"Я исполню одно небольшое желание. Ты загадываешь, я делаю"}
];
/* ===== конец настроек ===== */

// Слайдер на главном экране
(function(){
  const sl=document.getElementById('slider'),track=document.getElementById('track'),dots=document.getElementById('dots');
  if(!HERO_PHOTOS.length){track.innerHTML='<div class="empty">Здесь будет фото.<br>Добавь его в HERO_PHOTOS в script.js.</div>';sl.querySelectorAll('.nav,.dots').forEach(e=>e.hidden=true);return}
  let i=0,timer;
  HERO_PHOTOS.forEach((p,n)=>{
    track.insertAdjacentHTML('beforeend','<img src="'+p.src+'" alt="'+(p.alt||'Фото')+'"'+(n?' loading="lazy"':'')+'>');
    const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Фото '+(n+1));d.onclick=()=>go(n,true);dots.appendChild(d);
  });
  if(HERO_PHOTOS.length<2)sl.querySelectorAll('.nav,.dots').forEach(e=>e.hidden=true);
  function go(n,manual){
    i=(n+HERO_PHOTOS.length)%HERO_PHOTOS.length;
    track.style.transform='translateX(-'+i*100+'%)';
    [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
    if(manual)start();
  }
  function start(){clearInterval(timer);if(SLIDE_SECONDS>0&&HERO_PHOTOS.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>go(i+1),SLIDE_SECONDS*1000)}
  sl.querySelector('.prev').onclick=()=>go(i-1,true);
  sl.querySelector('.next').onclick=()=>go(i+1,true);
  sl.addEventListener('mouseenter',()=>clearInterval(timer));
  sl.addEventListener('mouseleave',start);
  let x0=null;
  sl.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  sl.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1),true);x0=null});
  go(0);start();
})();

// Появление при скролле
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
const watch=()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));

// Галерея и лайтбокс
const gal=document.getElementById('gal'),lb=document.getElementById('lb'),lbBox=document.getElementById('lbBox');
const SPOILER='<div class="spoiler" aria-hidden="true"><span>Нажми, чтобы открыть</span></div>';
const photo=(m,plain)=>m.src?'<div class="ph"><img alt="'+(m.alt||m.title)+'" src="'+m.src+'">'+(m.spoiler&&!plain?SPOILER:'')+'</div>':'<div class="ph">Место для фото</div>';
const sliderHTML=m=>'<div class="ph sl"><div class="track">'+m.slides.map(s=>'<img alt="'+(m.alt||m.title)+'" src="'+s+'">').join('')+'</div><button class="nav prev" type="button" aria-label="Назад">&#8249;</button><button class="nav next" type="button" aria-label="Вперёд">&#8250;</button><div class="dots"></div>'+(m.spoiler?SPOILER:'')+'</div>';
function initCardSlider(root,n){
  const track=root.querySelector('.track'),dots=root.querySelector('.dots');let i=0;
  const go=k=>{i=(k+n)%n;track.style.transform='translateX(-'+i*100+'%)';[...dots.children].forEach((d,q)=>d.classList.toggle('on',q===i))};
  for(let k=0;k<n;k++){const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Фото '+(k+1));d.onclick=()=>go(k);dots.appendChild(d)}
  root.querySelector('.prev').onclick=()=>go(i-1);root.querySelector('.next').onclick=()=>go(i+1);
  let x0=null;
  root.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  root.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));x0=null});
  go(0);
}
MOMENTS.forEach(m=>{
  const isSl=!!(m.slides&&m.slides.length);
  const b=document.createElement(isSl?'div':'button');
  b.className='shot rv'+(m.spoiler?' hid':'');
  if(!isSl)b.type='button';
  b.innerHTML=(isSl?sliderHTML(m):photo(m))+'<b>'+m.title+'</b><span>'+m.meta+'</span>';
  if(isSl){
    initCardSlider(b.querySelector('.sl'),m.slides.length);
    b.tabIndex=0;
    if(m.spoiler){b.setAttribute('role','button');b.setAttribute('aria-label','Открыть: '+m.title)}
    b.addEventListener('keydown',e=>{if(e.target===b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();b.click()}});
  }
  b.addEventListener('click',e=>{
    if(b.classList.contains('hid')){b.classList.remove('hid');b.removeAttribute('role');return}  // первый клик снимает спойлер
    if(e.target.closest('.nav,.dots'))return;   // стрелки и точки слайдера листают, а не открывают
    lbBox.innerHTML=(isSl?sliderHTML({...m,spoiler:false}):photo(m,true))+'<h3>'+m.title+'</h3><p>'+(m.meta?m.meta+'. ':'')+m.text+'</p><button class="btn ghost" type="button" id="lbX">Закрыть</button>';
    if(isSl)initCardSlider(lbBox.querySelector('.sl'),m.slides.length);
    lb.classList.add('open');document.getElementById('lbX').onclick=close;document.getElementById('lbX').focus();
  });
  gal.appendChild(b);
});
const close=()=>lb.classList.remove('open');
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

// Купоны (состояние хранится в браузере, если доступно)
const KEY='kaena-coupons';let saved={};
try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}};
const cps=document.getElementById('cps');
function render(c){
  const el=document.getElementById('cp-'+c.id),s=saved[c.id];
  el.classList.toggle('used',!!s);
  el.querySelector('.stat').textContent=s?'Отмечено. Сделай скриншот и отправь мне. '+s.date:'';
}
COUPONS.forEach(c=>{
  const d=document.createElement('article');d.className='cp rv';d.id='cp-'+c.id;
  d.innerHTML='<h3>'+c.title+'</h3><p>'+c.text+'</p><div class="stat"></div><button class="btn act" type="button">Активировать</button><button class="btn ghost rst" type="button">Сбросить</button>';
  d.querySelector('.act').onclick=()=>{saved[c.id]={date:new Date().toLocaleDateString('ru-RU')};persist();render(c)};
  d.querySelector('.rst').onclick=()=>{delete saved[c.id];persist();render(c)};
  cps.appendChild(d);render(c);
});
watch();

// Снегопад (очень лёгкий)
const cv=document.getElementById('snow'),ctx=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,flakes=[],on=!reduce,raf;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;flakes=Array.from({length:Math.round(W/16)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.6,v:Math.random()*.5+.25,p:Math.random()*6}))}
function tick(){
  ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(168,90,114,.28)';
  flakes.forEach(f=>{f.y+=f.v;f.p+=.01;f.x+=Math.sin(f.p)*.3;if(f.y>H){f.y=-4;f.x=Math.random()*W}
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill()});
  raf=requestAnimationFrame(tick);
}
const btn=document.getElementById('snowBtn');
function setSnow(v){on=v;btn.textContent=v?'Выключить снег':'Включить снег';cancelAnimationFrame(raf);if(v)tick();else ctx.clearRect(0,0,W,H)}
btn.onclick=()=>setSnow(!on);
addEventListener('resize',size);size();setSnow(on);

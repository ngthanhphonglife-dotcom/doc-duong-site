const H=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],em=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ngôn ngữ
const nn=v=>{H.lang=v;try{localStorage.setItem('dd-nn',v)}catch{}$$('[data-nn]').forEach(s=>s.value=v);$$('.ma').forEach(b=>b.textContent=v.toUpperCase());document.title=$('title').dataset[v];$$('option[data-vi]').forEach(o=>o.textContent=o.dataset[v])};
nn(H.lang);$$('[data-nn]').forEach(s=>s.onchange=e=>nn(e.target.value));
// thực đơn trên điện thoại
const mn=$('#mn'),me=$('#menu'),mo=o=>{me.classList.toggle('on',o);document.body.classList.toggle('khoa',o);mn.setAttribute('aria-expanded',o)};
mn.onclick=()=>mo(!me.classList.contains('on'));addEventListener('keydown',e=>{if(e.key=='Escape'&&me.classList.contains('on')){mo(false);mn.focus()}});matchMedia('(min-width:1041px)').onchange=()=>mo(false);
// phim nền: đứng yên khi máy xin bớt chuyển động, nghỉ khi cuộn qua
const nen=$('.hero video');if(nen){if(em){nen.removeAttribute('autoplay');nen.pause()}else new IntersectionObserver(([e])=>e.isIntersecting?nen.play().catch(()=>{}):nen.pause()).observe(nen);
 $('#xp').onclick=()=>{const v=$('#phim video');v.play().catch(()=>{})};$('#phim video').onplay=()=>nen.pause()}
// hành trình: kéo hình thì xe chạy theo, chạm tên thì hình chạy tới
const tr=$('.truot');if(tr){const S=[...tr.children],B=$$('.duong button'),D=$('.duong');let c=0;
 const o=i=>S[i].offsetLeft-(tr.clientWidth-S[i].offsetWidth)/2,xem=()=>{const b=o(1)-o(0),k=Math.max(0,Math.min(S.length-1,(tr.scrollLeft-o(0))/b));D.style.setProperty('--k',k/(S.length-1));const j=Math.round(k);if(j!=c){B[c].removeAttribute('aria-current');B[c=j].setAttribute('aria-current','true')}};
 tr.addEventListener('scroll',xem,{passive:true});addEventListener('resize',xem);const toi=i=>tr.scrollTo({left:o(i),behavior:em?'auto':'smooth'});B.forEach((b,i)=>b.onclick=()=>toi(i));
 S.forEach((s,i)=>s.onclick=()=>i!=c&&toi(i));tr.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();toi(Math.max(0,Math.min(S.length-1,c+d)))}}}
// xem hình lớn
const X=$('#xem');if(X){const A=$$('[data-anh]'),I=X.querySelector('img'),C=X.querySelector('p');let i=0,x0=null;const ve=k=>{i=(k+A.length)%A.length;const a=A[i];I.src=a.querySelector('img').currentSrc||a.href;const m=new Image;m.onload=()=>{if(A[i]==a)I.src=m.src};m.src=a.href;I.alt=a.querySelector('img').alt;C.innerHTML=a.parentNode.querySelector('figcaption').innerHTML};
 A.forEach((a,k)=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();ve(k);X.showModal()});X.querySelector('.dong').onclick=()=>X.close();X.querySelector('.lui').onclick=()=>ve(i-1);X.querySelector('.toi').onclick=()=>ve(i+1);X.onclose=()=>A[i].focus({preventScroll:false});
 X.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)ve(i+d)};I.onpointerdown=e=>x0=e.clientX;I.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>45)ve(i+(e.clientX<x0?1:-1));x0=null};I.draggable=false}
// góp ý, chép liên kết
const f=$('#fb');if(f)f.onsubmit=e=>{e.preventDefault();location.href='mailto:ngthanhphong.life@gmail.com?subject='+encodeURIComponent('Dọc Đường Có Quán · '+$('#kd').value)+'&body='+encodeURIComponent($('#ms').value)};
const s=$('#sh');if(s)s.onclick=async()=>{const u=new URL('.',location.href).href;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)return await navigator.share({url:u,title:'Dọc Đường Có Quán'});await navigator.clipboard.writeText(u);const c=s.innerHTML;s.textContent=s.dataset[H.lang];setTimeout(()=>s.innerHTML=c,2000)}catch{}};

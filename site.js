const H=document.documentElement,$=s=>document.querySelector(s);const nn=v=>{H.lang=v;try{localStorage.setItem('dd-nn',v)}catch{}$('#nn').value=v;document.title=$('title').dataset[v];document.querySelectorAll('option[data-vi]').forEach(o=>o.textContent=o.dataset[v])};
nn(H.lang);$('#nn').onchange=e=>nn(e.target.value);$('#mn').onclick=()=>{const o=$('nav').classList.toggle('on');$('#mn').setAttribute('aria-expanded',o)};
const len=$('#len');addEventListener('scroll',()=>len.classList.toggle('on',scrollY>600),{passive:true});len.onclick=()=>scrollTo({top:0});
const v=$('.hero video');if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}
const f=$('#fb');if(f)f.onsubmit=e=>{e.preventDefault();location.href='mailto:ngthanhphong.life@gmail.com?subject='+encodeURIComponent('Dọc Đường Có Quán · '+$('#kd').value)+'&body='+encodeURIComponent($('#ms').value)};
const s=$('#sh');if(s)s.onclick=async()=>{try{await navigator.clipboard.writeText(new URL('.',location.href).href);s.textContent=s.dataset[H.lang]}catch{}};

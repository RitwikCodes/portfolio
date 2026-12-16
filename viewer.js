for(const trigger of document.querySelectorAll('.open-study')){
 const panel=document.getElementById(trigger.dataset.panel);
 const pages=Array.from(panel.querySelectorAll('figure'));
 const [prev,next]=panel.querySelectorAll('.controls button');
 let index=0;
 function show(n){
  index=Math.min(pages.length-1,Math.max(n,0));
  pages.forEach((page,i)=>page.hidden=index!==i);
  prev.disabled=index===0;next.disabled=index===pages.length-1;
  panel.querySelector('output').textContent=(index+1)+' / '+pages.length;
 }
 trigger.onclick=()=>{show(0);panel.showModal();panel.scrollTop=0};
 panel.querySelector('.dismiss').onclick=()=>panel.close();
 panel.onclick=e=>{if(e.target===panel)panel.close()};
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 panel.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};
}

(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 for(const area of document.querySelectorAll('header,#contact')){
  const layer=area.querySelector('.field');
  let frame=0;
  const reset=()=>{
   cancelAnimationFrame(frame);
   for(const key of ['--px','--py','--dx','--dy'])layer.style.removeProperty(key)
  };
  area.addEventListener('pointermove',event=>{
   if(still.matches||event.pointerType==='touch')return;
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const box=area.getBoundingClientRect();
    const x=event.clientX-box.left,y=event.clientY-box.top;
    layer.style.setProperty('--px',x+'px');
    layer.style.setProperty('--py',y+'px');
    layer.style.setProperty('--dx',((x/box.width-.5)*48)+'px');
    layer.style.setProperty('--dy',((y/box.height-.5)*68)+'px')
   })
  },{passive:true});
  area.addEventListener('pointerleave',reset);
  still.addEventListener('change',reset)
 }
})();

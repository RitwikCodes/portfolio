(()=>{
const restoreProject=()=>{
  if(location.hash==='#bdms'&&document.getElementById('bdms').hidden){
   document.querySelector('#filters button').click();
   document.getElementById('bdms').scrollIntoView();
  }
 };
 window.addEventListener('hashchange',restoreProject);
 document.querySelector('#timeline a[href="#bdms"]').addEventListener('click',()=>{
  if(document.getElementById('bdms').hidden)document.querySelector('#filters button').click();
 });
 restoreProject();
})();

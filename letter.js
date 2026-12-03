(function(){
 const button=document.getElementById('openLetter');
 const paper=document.getElementById('letterPaper');
 const finalGarden=document.getElementById('finalGarden');
 if(!button||!paper)return;
 button.addEventListener('click',()=>{
   const open=paper.classList.toggle('is-open');
   paper.setAttribute('aria-hidden',String(!open));
   button.innerHTML=open?'Cerrar la carta <span>×</span>':'Abrir la carta <span>↗</span>';
   if(open){finalGarden.classList.add('show');setTimeout(()=>paper.scrollIntoView({behavior:'smooth',block:'center'}),150);}
   else{finalGarden.classList.remove('show');}
 });
})();

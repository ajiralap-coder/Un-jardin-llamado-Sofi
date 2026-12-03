(function(){
 const $=(s,root=document)=>root.querySelector(s);
 const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
 const intro=$('#introScreen');
 $('#enterButton')?.addEventListener('click',()=>{intro.classList.add('is-hidden');document.body.classList.add('entered');setTimeout(()=>$('#comienzo').scrollIntoView({behavior:'smooth'}),350);});

 const modal=$('#memoryModal');
 window.openSofiModal=(eyebrow,title,text)=>{
   $('#modalEyebrow').textContent=eyebrow;$('#modalTitle').textContent=title;$('#modalText').textContent=text;
   modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 };
 function closeModal(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
 $$('[data-close-modal]').forEach(el=>el.addEventListener('click',closeModal));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

 $$('.memory-card').forEach(card=>card.addEventListener('click',()=>{
   const item=window.SOFI_DATA.memories[card.dataset.memory];if(item)window.openSofiModal(item.eyebrow,item.title,item.text);
 }));
 $$('.future-item').forEach(item=>item.addEventListener('click',()=>{
   $('#futureReveal').textContent=item.dataset.future;
   $$('.future-item').forEach(x=>x.classList.remove('selected'));item.classList.add('selected');
 }));

 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
 $$('.reveal').forEach(el=>revealObserver.observe(el));

 const petalLayer=$('#petalLayer');
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   let count=0;const makePetal=()=>{
     if(count>18){const old=petalLayer.firstElementChild;if(old)old.remove();count--;}
     const p=document.createElement('span');p.className='petal';p.style.left=(Math.random()*100)+'%';p.style.animationDuration=(12+Math.random()*12)+'s';p.style.animationDelay=(Math.random()*2)+'s';p.style.opacity=(.2+Math.random()*.25).toFixed(2);petalLayer.appendChild(p);count++;
     p.addEventListener('animationend',()=>{p.remove();count--;});
   };
   for(let i=0;i<7;i++)setTimeout(makePetal,i*550);
   setInterval(makePetal,2100);
 }

 // Navegación por teclado entre secciones con PageDown / PageUp nativos; no se interceptan teclas.
})();

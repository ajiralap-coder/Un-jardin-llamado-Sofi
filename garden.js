(function(){
  const root=document.getElementById('gardenFlowers');
  if(!root||!window.SOFI_DATA)return;
  const ns='http://www.w3.org/2000/svg';
  window.SOFI_DATA.tulips.forEach((item,index)=>{
    const button=document.createElement('button');
    button.type='button';button.className='garden-tulip';
    button.setAttribute('aria-label','Abrir tulipán: '+item.title);
    button.dataset.tulip=String(index);
    const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 100 260');svg.setAttribute('aria-hidden','true');
    const stem=document.createElementNS(ns,'path');stem.setAttribute('class','tulip-stem');stem.setAttribute('d','M50 250 C48 195 56 145 50 92');svg.appendChild(stem);
    const leaf1=document.createElementNS(ns,'path');leaf1.setAttribute('class','tulip-leaf');leaf1.setAttribute('d','M50 183 C17 150 4 173 20 194 C31 207 44 197 50 183Z');svg.appendChild(leaf1);
    const leaf2=document.createElementNS(ns,'path');leaf2.setAttribute('class','tulip-leaf');leaf2.setAttribute('d','M51 158 C76 128 98 137 86 159 C77 174 62 169 51 158Z');svg.appendChild(leaf2);
    const bloom=document.createElementNS(ns,'path');bloom.setAttribute('class','tulip-bloom');bloom.setAttribute('d','M18 95 C10 63 24 42 40 63 C45 30 65 29 70 62 C88 39 101 62 88 91 C77 119 32 120 18 95Z');svg.appendChild(bloom);
    button.appendChild(svg);button.addEventListener('click',()=>window.openSofiModal('EL JARDÍN GUARDA UN DETALLE',item.title,item.text));root.appendChild(button);
  });
})();

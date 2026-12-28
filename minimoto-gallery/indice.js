(()=>{
 const q=s=>document.querySelector(s), make=(tag,cls,label)=>{
  const el=document.createElement(tag);el.className=cls;if(label)el.textContent=label;return el
 }
 const nav=q('#primary-nav'),toggle=q('.menu-toggle'),people=q('#artists-open'),archive=q('#index-open')
 const lang=document.documentElement.lang.slice(0,2),closeText={es:'Cerrar',en:'Close',zh:'关闭'}[lang]
 const panel=make('dialog','mm-panel');panel.id='mm-panel'
 panel.setAttribute('aria-label',nav.getAttribute('aria-label'))
 panel.innerHTML='<div class="mm-bar"><div class="mm-tabs"></div><button class="mm-exit" autofocus>×</button></div><div class="mm-split"><figure><img alt=""><figcaption><span></span><b>● ● ●</b></figcaption></figure><div class="mm-rows"></div></div>'
 document.body.append(panel)
 const tabs=q('.mm-tabs'),rows=q('.mm-rows'),img=q('.mm-split img'),cap=q('.mm-split figcaption span'),exit=q('.mm-exit')
 exit.setAttribute('aria-label',closeText);exit.onclick=()=>panel.close()
 const covers=['./assets/aspersion-07.svg','./assets/andrea-angulo-01.jpg','./assets/minimoto-about-2026.webp','./assets/aspersion-04.svg','./assets/el-cielo-installation.jpg']
 const pages=[toggle,people,archive].filter(Boolean)
 const number=i=>String(i+1).padStart(2,'0')
 const work=id=>projects.find(p=>p.id===id)
 function row(label,sub,src,link){
  const i=rows.children.length,wrap=make('div','mm-unit'),btn=make(link?'a':'button','mm-line')
  if(link)btn.href=link
  const txt=make('span','mm-name',label)
  if(sub)txt.append(make('small','',sub))
  btn.append(make('sup','',number(i)),txt,make('span','mm-arrow','↗'))
  wrap.append(btn);rows.append(wrap)
  function show(){
   if(wrap.classList.contains('mm-active'))return
   rows.querySelector('.mm-active')?.classList.remove('mm-active');wrap.classList.add('mm-active')
   img.src=src;cap.textContent=number(i)+' / '+label
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{clipPath:'inset(0 0 90% 0)'},{clipPath:'inset(0)'}],{duration:270,easing:'ease-out'})
  }
  btn.onpointerenter=show;btn.onfocus=show;if(!i)show()
  return btn
 }
 function display(k,selected){
  rows.replaceChildren();rows.scrollTop=0;panel.dataset.mode=k
  Array.from(tabs.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===k)))
  if(k===0){
   const languages=make('div','mm-lang')
   Array.from(nav.children).forEach((item,i)=>{
    if(item.lang){languages.append(item.cloneNode(true));return}
    const btn=row(item.textContent,'',covers[i%covers.length],item.getAttribute('href'))
    btn.onclick=()=>{if(item.tagName==='A')panel.close();else {display(pages.indexOf(item));tabs.children[pages.indexOf(item)].focus()}}
   })
   rows.append(languages)
  }else if(k===2){
   projects.forEach(p=>{
    const btn=row(p.title,p.artist+'  /  '+p.year,p.images[0].src)
    btn.onclick=()=>{panel.close();openProject(p)}
   })
  }else{
   const list=q('#artists-list')
   list.querySelectorAll('article').forEach((article,i)=>{
    const name=article.querySelector('h3').textContent
    const ids=Array.from(article.querySelectorAll('[data-artist-project]'))
    const project=work(ids.at(-1)?.dataset.artistProject)
    const btn=row(name,article.querySelector('header p').textContent+'  /  '+(project?.title||'MiniMoto'),project?.images[0].src||covers[2])
    const bio=make('div','mm-bio');bio.hidden=true;bio.id='mm-bio-'+i
    bio.append(article.querySelector('.artist-entry-professional-copy p').cloneNode(true))
    ids.forEach(old=>{
     const go=make('button','',old.textContent+' →')
     go.onclick=()=>{panel.close();openProject(work(old.dataset.artistProject))}
     bio.append(go)
    })
    const contact=article.querySelector('a').cloneNode(true);contact.textContent=contact.textContent.replace('↗','→');bio.append(contact);btn.after(bio)
    btn.setAttribute('aria-controls',bio.id);btn.setAttribute('aria-expanded','false')
    btn.lastChild.textContent='+'
    btn.onclick=()=>{
     const expand=bio.hidden
     rows.querySelectorAll('[aria-expanded=true]').forEach(other=>{other.nextElementSibling.hidden=true;other.setAttribute('aria-expanded','false');other.lastChild.textContent='+'})
     if(expand){bio.hidden=false;btn.setAttribute('aria-expanded','true');btn.lastChild.textContent='−';btn.focus();btn.parentElement.scrollIntoView({block:'nearest'})}
    }
    if(name===selected)requestAnimationFrame(()=>{btn.click();btn.scrollIntoView({block:'start'})})
   })
   rows.append(make('p','mm-note',list.querySelector('.artists-professional-intro').textContent))
  }
 }
 function open(k,name){
  if(!panel.open)panel.showModal()
  display(k,name);toggle.setAttribute('aria-expanded','true')
 }
 panel.onclose=()=>toggle.setAttribute('aria-expanded','false')
 pages.forEach((item,k)=>{
  const tab=make('button','',item.textContent);tab.onclick=()=>display(k);tabs.append(tab)
  item.setAttribute('aria-controls',panel.id);item.setAttribute('aria-haspopup','dialog')
  item.addEventListener('click',e=>{e.stopImmediatePropagation();open(k)},true)
 })
 document.querySelectorAll('[data-open-artists]').forEach(el=>el.addEventListener('click',e=>{
  e.stopImmediatePropagation();open(1,el.querySelector('span')?.textContent)
 },true))
 document.documentElement.classList.add('mm-ready')
})()

;(()=>{
 const d=document.querySelector('#project-dialog')
 if(!d)return
 const q=s=>d.querySelector(s),card=q('#dialog-card'),im=q('#dialog-image'),aside=q('.expanded-project-aside'),lang=document.documentElement.lang.slice(0,2)
 const labels=({es:['Ficha y documentación','Ampliar imagen','Cerrar proyecto'],en:['Details and documentation','Enlarge image','Close project'],zh:['作品资料','放大图片','关闭项目']})[lang]
 const details=document.createElement('details'),summary=document.createElement('summary')
 summary.textContent=labels[0];aside.before(details);details.append(summary,aside)
 const b=document.createElement('button');b.type='button';b.className='mm-expand';b.textContent='⤢';b.setAttribute('aria-label',labels[1]);q('.expanded-project-visual').append(b)
 const close=q('.dialog-close')
 let y=0,x=0,t=0
 function zoom(on){
 if(on)y=card.scrollTop
 d.classList.toggle('zoom',on);card.scrollTop=on?0:y
 close.setAttribute('aria-label',on?({es:'Volver a la ficha',en:'Back to project',zh:'返回作品'})[lang]:labels[2])
 if(d.open)(on?close:b).focus({preventScroll:true})
 }
 b.onclick=()=>zoom(true)
 im.onclick=()=>zoom(!d.classList.contains('zoom'))
 const back=e=>{if(d.classList.contains('zoom')){e.preventDefault();e.stopImmediatePropagation();zoom(false)}}
 close.addEventListener('click',back,true)
 d.addEventListener('cancel',back)
 d.addEventListener('close',()=>{details.open=false;zoom(false);card.scrollTop=0})
 q('#image-count').setAttribute('aria-live','polite')
 im.addEventListener('touchstart',e=>{x=e.touches[0].clientX;t=e.touches[0].clientY},{passive:true})
 im.addEventListener('touchend',e=>{const p=e.changedTouches[0],dx=p.clientX-x;if(Math.abs(dx)>Math.max(55,Math.abs(p.clientY-t)))q(dx<0?'.gallery-next':'.gallery-prev').click()},{passive:true})
})()

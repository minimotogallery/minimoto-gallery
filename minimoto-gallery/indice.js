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
 const tr=(es,en,zh)=>({es,en,zh})[lang]||es
 const css=make('style','',`
 #mm-panel[data-mode="1"]{--hot:#a7baff}
 .mm-kit{color:inherit;margin:0 0 12px;min-width:0}
 #mm-panel .mm-kit{background:#151513;position:sticky;top:-2vh;padding:10px 0;z-index:3}
 .mm-kit label{display:flex;align-items:center;gap:12px;border-bottom:1px solid currentColor}
 .mm-kit input{width:100%;min-width:0;background:transparent;border:none;color:inherit;padding:12px 3px;font:inherit;font-size:16px}
 .mm-kit input::placeholder{color:inherit;opacity:.76}
 .mm-kit output{font:13px monospace;white-space:nowrap}
 .mm-facets{display:flex;flex-wrap:wrap;gap:2px 12px;padding-top:6px}
 .artist-lines .mm-kit .mm-facets button,#mm-panel .mm-kit .mm-facets button{display:inline-flex!important;align-items:center;width:auto!important;min-height:38px;padding:4px 0;border:none;background:none;color:inherit;font:500 14px/1.2 Arial,sans-serif;letter-spacing:normal;text-transform:none;cursor:pointer}
 .mm-kit button[aria-pressed=true]{box-shadow:inset 0 -2px currentColor}
 .artist-lines .mm-kit button[aria-pressed=true]{color:#193ed5!important}
 #mm-panel .mm-kit button[aria-pressed=true]{color:var(--hot)!important}
 #mm-panel .mm-unit[hidden],.artist-lines [data-open-artists][hidden]{display:none!important}
 .mm-kit p{font-size:16px;line-height:1.45;margin:14px 0}
 #mm-panel .mm-unit{scroll-margin-top:var(--kit,125px)}
 @media(max-width:700px){#mm-panel .mm-kit{position:static}#mm-panel .mm-unit{scroll-margin-top:0}.mm-facets{gap:0 10px}}
 `)
 document.head.append(css)
 const groups=[['',tr('Todo','All','全部')],['MM-005',tr('Aspersión','Spray painting','喷绘')],['MM-002','La Justa'],['MM-001','Blanca'],['MM-006','MiniEXPANDEDMind']]
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 function directory(root,items,old){
  if(!items.length)return
  const kit=make('div','mm-kit'),label=make('label'),input=make('input'),total=make('output'),facets=make('div','mm-facets')
  const empty=make('p','',tr('Sin coincidencias. Borra la búsqueda o elige Todo.','No matches. Clear the search or select All.','没有匹配项。请清除搜索或选择全部。'))
  input.type='search';input.placeholder=tr('Nombre, proyecto o función','Name, project or role','姓名、项目或角色');input.setAttribute('aria-label',input.placeholder)
  total.setAttribute('aria-live','polite');label.append(input,total);kit.append(label,facets,empty)
  if(old)old.replaceWith(kit);else root.prepend(kit)
  const data=Array.from(q('#artists-list').querySelectorAll('article')).map((a,i)=>{
   const ids=Array.from(a.querySelectorAll('[data-artist-project]'),b=>b.dataset.artistProject)
   const extra={'Atlas Parlor':'clausura closing cierre 现场','simple and dirty':'apertura opening inauguración','VLDP':'vibracion libre de particulas'}
   return [items[i],ids,norm([a.innerText,a.textContent,extra[a.querySelector('h3').textContent],...ids.map(id=>work(id)?.title)].join(' '))]
  })
  let group=''
  function refresh(){
   const terms=norm(input.value.trim()).split(/\s+/)
   let n=0,first
   for(const [el,ids,key] of data){
    el.hidden=!!((group&&!ids.includes(group))||!terms.every(t=>key.includes(t)))
    if(!el.hidden){n++;first??=el}
   }
   total.textContent=n+' / '+data.length;empty.hidden=n!==0
   for(const b of facets.children)b.setAttribute('aria-pressed',String(b.value===group))
   if(root===rows){
    rows.scrollTop=0;rows.style.setProperty('--kit',kit.offsetHeight+12+'px')
    img.style.visibility=n?'':'hidden'
    if(first)first.querySelector('.mm-line').onpointerenter()
    else{cap.textContent='0 / '+data.length;rows.querySelector('.mm-active')?.classList.remove('mm-active')}
   }
  }
  for(const [id,title] of groups){
   const b=make('button','',title);b.type='button';b.value=id
   b.onclick=()=>{group=id;if(!id)input.value='';refresh()};facets.append(b)
  }
  input.oninput=refresh;refresh()
 }
 const home=q('.artist-lines')
 if(home&&home.querySelector('.mm-find'))directory(home,home.querySelectorAll('[data-open-artists]'),home.querySelector('.mm-find'))
 function display(k,selected){
  img.style.visibility=""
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
     go.onclick=()=>{
      const y=rows.scrollTop
      panel.close();openProject(work(old.dataset.artistProject))
      q('#project-dialog').addEventListener('close',()=>{
       panel.showModal();toggle.setAttribute('aria-expanded','true')
       rows.scrollTop=y;go.focus({preventScroll:true})
      },{once:true})
     }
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
   directory(rows,rows.querySelectorAll('.mm-unit'))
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

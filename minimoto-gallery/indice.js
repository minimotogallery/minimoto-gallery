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
 function row(label,sub,src,link,key){
  const i=rows.children.length,wrap=make('div','mm-unit'),btn=make(link?'a':'button','mm-line')
  if(link)btn.href=link
  const txt=make('span','mm-name',label)
  if(sub)txt.append(make('small','',sub))
  btn.append(make('sup','',number(i)),txt,make('span','mm-arrow','↗'))
  wrap.append(btn);rows.append(wrap)
  function show(){
   if(wrap.classList.contains('mm-active'))return
   rows.querySelector('.mm-active')?.classList.remove('mm-active');wrap.classList.add('mm-active')
   img.dataset.mmKey=key||'';img.src=files[key]||src;img.alt=files[key]?meta[key].caption:label;cap.textContent=files[key]?img.alt:number(i)+' / '+label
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
 const files={},meta={},profiles={}
 const group=tr('Vista de sala','Installation view','展览现场'),program=tr('Programa','Programme','活动海报'),doc=tr('Registro de la acción','Performance documentation','表演现场')
 const add=(id,key,caption,names=[])=>{
   meta[key]={id,caption}
   for(const name of names)profiles[name]=key
 }
 const mind='MM-006',just='MM-002',juan='MM-005',par='MM-001'
 const artistsByCard=['Gala Bannana','Andreas Palfinger','Danny Choi','Lena Kuzmich','Melle Nieling','Sima Kim','Jo Ahyung','Cymoonv','Ru Kim']
 const pieces=['','Hybrid Exoskeleton III-F','','Screensaver','Operating Room','','','i luv the way you care about my gardens (2022)','']
 artistsByCard.forEach((name,i)=>{
  const n=[4,9,0,5,7,8,null,2,3][i]
  add(mind,n===null?'res_5':'r2_'+n,[name,pieces[i],n===null?tr('Imagen de perfil','Profile image','个人资料图'):'MiniEXPANDEDMind'].filter(Boolean).join(' · '))
 })
 artistsByCard.forEach((name,i)=>add(mind,'art_'+i,name+' · '+tr('Ficha de artista','Artist card','艺术家卡片')+' · MiniEXPANDEDMind',[name]))
 add(mind,'feed_6','MiniEXPANDEDMind · '+program,['simple and dirty'])
 add(mind,'feed_5','Virtualidad en expansión · '+program,['VLDP'])
 add(mind,'feed_1','MiniEXPANDEDMind · '+tr('Visita guiada','Guided tour','导览'),['Paloma Hurtado'])
 add(mind,'feed_0','Atlas Parlor · '+tr('Clausura','Closing event','闭幕活动'),['Atlas Parlor'])
 ;[22,0,7,21,3,10,23,20].forEach((n,i)=>add(just,'just_'+n,'La Justa · '+doc+' '+number(i)+' · José Flores',[({22:'Joel Blanco',21:'Diego Lobenal',20:'Euphorigkeit',3:'Pau Torrijos'})[n]].filter(Boolean)))
 ;[14,9,0,6,7,18,3].forEach((n,i)=>{
  const who=n===14?'':[9,6,18].includes(n)?'Andrea Angulo':'Jose Casas'
  add(par,'parr_'+n,[who,'Centro Párraga',group+' '+number(i)].filter(Boolean).join(' · '),[0,9].includes(n)?[who]:[])
 })
 add(juan,'juan_6','Pintura por aspersión · '+tr('Partitura','Score','乐谱')+' · Joaquín Ruiz',['Juan Sánchez'])
 add(juan,'juan_3','Pintura por aspersión · '+group+' · Joaquín Ruiz',['Cristina Luna Rodríguez'])
 add(juan,'juan_5','Pintura por aspersión · '+tr('Activación','Activation','互动现场')+' · Joaquín Ruiz')
 const style=make('style','',`
 .artist-lines [data-open-artists] span:first-child{display:flex;align-items:center;gap:clamp(8px,1vw,20px)}
 .artist-lines img.mm-thumb{position:static;width:clamp(38px,5vw,76px);height:auto;aspect-ratio:1;object-fit:contain;flex:none;margin:5px 0}
 #mm-panel[data-mode="1"] .mm-split>figure img{object-fit:contain}
 #mm-panel .mm-bio .mm-photo{display:block;width:100%;padding:0 0 1em;text-align:left;font:12px/1.45 monospace;color:inherit;background:none;border:0;cursor:zoom-in}
 #mm-panel .mm-photo img{display:block;position:static;width:100%;height:auto;max-height:34vh;object-fit:contain;object-position:left;margin-bottom:8px}
 .mm-route{display:block;color:inherit;text-decoration:none;font:12px/1.4 monospace;margin:20px 0}
 .mm-route img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;margin-bottom:8px}
 .mm-route:hover,.mm-route:focus-visible{text-decoration:underline}
 .mm-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:2vw 4vw}
 @media(max-width:640px){.mm-strip{grid-template-columns:1fr}}
 `)
 document.head.append(style)
 const live=typeof projects!=='undefined'
 function photo(key,cls){
  const pic=make('img',cls);pic.alt=cls==='mm-thumb'?'':meta[key].caption;pic.dataset.mmKey=key
  if(files[key])pic.src=files[key];else pic.hidden=true
  return pic
 }
 function jump(id,key){
   const p=work(id);openProject(p)
   activeImageIndex=Math.max(0,p.images.findIndex(x=>x.key===key||x.src===key));renderDialogImage()
 }
 function route(key,title){
   const a=make('a','mm-route');a.href='./index.html?foto='+key+'#'+meta[key].id
   a.append(photo(key,''),make('span','',title+' ↗'))
   if(live)a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();jump(meta[key].id,key)}}
   return a
 }
 const strip=make('div','mm-strip')
 ;[['juan_5','Pintura por aspersión · Joaquín Ruiz'],['just_22','La Justa · José Flores'],['parr_14','Andrea Angulo × Jose Casas · Centro Párraga']].forEach(([key,title],i)=>{
  const a=route(key,title)
  if(live)strip.append(a);else document.querySelectorAll('.about-principle')[i]?.append(a)
 })
 if(live){
  q('.about-home')?.before(strip)
  document.querySelectorAll('.artist-lines [data-open-artists] span:first-child').forEach(el=>{
   const key=profiles[el.textContent.trim()];if(key)el.prepend(photo(key,'mm-thumb'))
  })
  document.querySelectorAll('.hero-visual img,.material-strip img').forEach(pic=>{
   pic.tabIndex=0;pic.setAttribute('role','button');pic.style.cursor='zoom-in'
   pic.onclick=()=>jump(juan,pic.getAttribute('src'))
   pic.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pic.click()}}
  })
  work(just).status='La Justa · 03.10.2026'
  const stamp=q('[data-project-id="MM-002"] .project-head span:nth-child(2)')
  if(stamp)stamp.textContent=work(just).status
  const socials=[['C3BQGsaI1NX',program],['C4d6g3rKVy6',tr('Visita guiada','Guided tour','导览')],['C4v95fiKPNV','Atlas Parlor']]
  work(mind).body+='<p>'+socials.map(([code,label],i)=>'<a target="_blank" rel="noopener" href="https://www.instagram.com/miniexpmind/'+(i===1?'reel':'p')+'/'+code+'/">'+label+' ↗</a>').join(' · ')+'</p>'
  if(projects.some(p=>'#'+p.id===location.hash))jump(location.hash.slice(1),'')
 }
 const linkedKey=new URLSearchParams(location.search).get('foto')
 async function loadPhotos(pack){
  const response=await fetch('./assets/'+pack+'.json')
  if(!response.ok)return
  const batch=await response.json();Object.assign(files,batch)
  document.querySelectorAll('[data-mm-key]').forEach(pic=>{
   const key=pic.dataset.mmKey
   if(batch[key]){pic.src=batch[key];pic.hidden=false;if(pic===img){pic.alt=meta[key].caption;cap.textContent=pic.alt}}
  })
  if(!live)return
  for(const p of projects){
   const extra=Object.keys(meta).filter(k=>batch[k]&&(meta[k].id===p.id||
    (p.id===par+'/A'&&meta[k].caption.startsWith('Andrea Angulo'))||
    (p.id===par+'/B'&&meta[k].caption.startsWith('Jose Casas'))))
    .map(key=>({key,src:files[key],alt:meta[key].caption,caption:meta[key].caption}))
   if(!extra.length)continue
   const current=activeProject===p?p.images[activeImageIndex]:null
   if(p.id===just){
    p.images.unshift(...extra)
    const cover=q('[data-project-id="MM-002"] img')
    if(cover){cover.src=extra[0].src;cover.alt=extra[0].alt}
   }else p.images.push(...extra)
   if(current){const linked=p.images.findIndex(x=>x.key===(linkedKey||'just_22'));activeImageIndex=(location.hash==='#'+p.id&&current===p.images.find(x=>!x.key)&&linked>=0)?linked:p.images.indexOf(current);renderDialogImage()}
  }
 }
 ;(live?['ediciones','justa','parraga','programa','obras']:['justa','parraga','programa']).forEach(pack=>loadPhotos(pack).catch(console.error))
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
    const btn=row(name,article.querySelector('header p').textContent+'  /  '+(project?.title||'MiniMoto'),project?.images[0].src||covers[2],null,profiles[name])
    const bio=make('div','mm-bio');bio.hidden=true;bio.id='mm-bio-'+i
    const key=profiles[name]
    if(key){
     const preview=make('button','mm-photo')
     preview.append(photo(key,''),make('span','',meta[key].caption+' ↗'))
     preview.onclick=()=>{
      const y=rows.scrollTop
      panel.close();jump(meta[key].id,key)
      q('#project-dialog').addEventListener('close',()=>{
       panel.showModal();toggle.setAttribute('aria-expanded','true');rows.scrollTop=y;preview.focus({preventScroll:true})
      },{once:true})
     }
     bio.append(preview)
    }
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
    const contact=Array.from(article.querySelectorAll('a')).at(-1).cloneNode(true);contact.textContent=contact.textContent.replace('↗','→');bio.append(contact);btn.after(bio)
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

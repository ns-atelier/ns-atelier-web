'use strict';
// Tests run the actual catalog script in a minimal synthetic DOM; no network or real user data.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../assets/catalogo.js'),'utf8');
class El {
  constructor(tag='div',cls='') {
    this.tag=tag;this.className=cls;this.dataset={};this.attrs={};this.children=[];this.handlers={};this.hidden=false;this.textContent='';this.value='';this.style={setProperty(){}};
    this.classList={add:(c)=>{if(!this.className.split(' ').includes(c))this.className+=' '+c;},remove:(c)=>{this.className=this.className.split(' ').filter(x=>x!==c).join(' ')},contains:(c)=>this.className.split(' ').includes(c),toggle:(c,b)=>{b?this.classList.add(c):this.classList.remove(c)}};
  }
  setAttribute(k,v){this.attrs[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  hasAttribute(k){return this.getAttribute(k)!==null}
  removeAttribute(k){delete this.attrs[k]}
  addEventListener(k,f){(this.handlers[k]??=[]).push(f)}
  fire(k,extra={}){const ev={target:this,preventDefault(){},stopPropagation(){},...extra}; for(const f of this.handlers[k]||[])f(ev);}
  matches(sel){return sel.split(',').some(s=>{s=s.trim(); if(s.startsWith('.'))return this.classList.contains(s.slice(1));if(s==='[data-quote-design]')return this.dataset.quoteDesign!==undefined;if(s==='img[data-cover-src]')return this.tag==='img'&&this.dataset.coverSrc!==undefined;return this.tag===s;});}
  querySelectorAll(s){return this.children.flatMap(e=>[...(e.matches(s)?[e]:[]),...e.querySelectorAll(s)])}
  querySelector(s){return this.querySelectorAll(s)[0]||null}
  closest(s){return this.matches(s)?this:this.parentElement?.closest(s)||null}
  append(...nodes){for(const el of nodes){el.remove();this.children.push(el);el.parentElement=this;}}
  replaceChildren(...nodes){for(const el of this.children)el.parentElement=null;this.children=[];this.append(...nodes);}
  remove(){if(this.parentElement){const p=this.parentElement;p.children=p.children.filter(c=>c!==this);this.parentElement=null;}}
  replaceWith(el){const p=this.parentElement;const i=p.children.indexOf(this);p.children[i]=el;el.parentElement=p;this.parentElement=null;}
  before(el){const p=this.parentElement;const i=p.children.indexOf(this);p.children.splice(i,0,el);el.parentElement=p;}
  cloneNode(){const e=new El(this.tag,this.className);e.dataset={...this.dataset};e.attrs={...this.attrs};e.append(...this.children.map(c=>c.cloneNode()));return e;}
  focus(){this.focused=true}
}
function fixture(opts={}){
 const ids=['catalogGrid','catalogStatus','catalogRetry','catalogSearchWrap','catalogSearch','catalogFilters','catalogCount','catalogFavorites','catalogFavoriteCount','catalogFavoriteNotice','catalogSort','catalogReset','viewMode3d','viewModeGrid','catalog3dShell','catalog3dStage','catalog3dTrack','catalog3dPrev','catalog3dNext','catalog3dMeta','catalog3dDots'];
 const el=Object.fromEntries(ids.map(id=>[id,new El()]));
 const card=new El('article','design-card'),media=new El('div','design-media'),body=new El('div','design-body'),actions=new El('div','design-actions');
 media.append(new El('img'));actions.append(new El('a','btn-primary'));const quote=new El('a');quote.dataset.quoteDesign='';actions.append(quote);body.append(new El('h3'),new El('p'),actions);card.append(media,body);
 const cache=opts.cache||new Map(), win=new El(),request={ok:true,items:[
 {id:'boda-luna',nombre:'Luna 10',descripcion:'Jardín de rosas',categoria:'Boda'},
 {id:'grado-abc',nombre:'Ábaco',descripcion:'Birrete dorado',categoria:'Graduación'},
 {id:'boda-rosa',nombre:'Luna 2',descripcion:'Jardín de rosas',categoria:'Boda'}
 ]};
 const localStorage={getItem:k=>{if(opts.block)throw Error('disabled');return cache.get(k)||null;},setItem:(k,v)=>{if(opts.block)throw Error('disabled');cache.set(k,v)}};
 const sessionStorage={getItem:()=>null,setItem(){},removeItem(){}};
 const document={getElementById:id=>el[id]||null,querySelector:s=>s==='#catalogCardTemplate'?{content:{querySelector:()=>card}}:null,querySelectorAll:()=>[],createElement:t=>new El(t)};
 Object.assign(win,{nsSiteUrl:p=>p,consultarPanel:async()=>request});
 const ctx=vm.createContext({document,window:win,localStorage,sessionStorage,URL,location:{href:'https://example.invalid/catalogo'},console,Date,Intl});
 vm.runInContext(source,ctx);
 return new Promise(resolve=>setImmediate(()=>resolve({el,win,cache,request,grid:()=>el.catalogGrid.children.map(c=>c.dataset.modelId),fav:()=>el.catalogGrid.children.map(c=>c.querySelector('.catalog-favorite')),track:()=>el.catalog3dTrack.children.map(c=>c.dataset.modelId)})));
}
test('published catalogue order and both actions retained',async()=>{let x=await fixture();assert.deepEqual(x.grid(),['boda-luna','grado-abc','boda-rosa']);assert.equal(x.fav()[0].getAttribute('aria-pressed'),'false');assert.equal(x.el.catalogGrid.children[0].querySelector('.btn-primary').href,'inv/?demo=boda-luna');});
test('save favorites, filter, clear, reload',async()=>{let x=await fixture();x.fav()[0].fire('click');assert.equal(x.fav()[0].getAttribute('aria-pressed'),'true');assert.equal(x.el.catalogFavoriteCount.textContent,'(1)');x.el.catalogFavorites.fire('click');assert.deepEqual(x.grid(),['boda-luna']);x.el.catalogReset.fire('click');assert.equal(x.grid().length,3);let y=await fixture({cache:x.cache});assert.equal(y.fav()[0].getAttribute('aria-pressed'),'true');});
test('remove last favorite in filtered view',async()=>{let x=await fixture();x.fav()[0].fire('click');x.el.catalogFavorites.fire('click');x.fav()[0].fire('click');assert.deepEqual(x.grid(),[]);assert.match(x.el.catalogStatus.textContent,/no tienes favoritos/);assert.equal(x.el.catalogFavorites.focused,true);});
test('multiple words independent of order/accent',async()=>{let x=await fixture();x.el.catalogSearch.value='ROSAS jardín';x.el.catalogSearch.fire('input');assert.deepEqual(x.grid(),['boda-luna','boda-rosa']);x.el.catalogSearch.value='abaco';x.el.catalogSearch.fire('input');assert.deepEqual(x.grid(),['grado-abc']);});
test('natural A-Z and Z-A, reset original order',async()=>{let x=await fixture();x.el.catalogSort.value='az';x.el.catalogSort.fire('change');assert.deepEqual(x.grid(),['grado-abc','boda-rosa','boda-luna']);x.el.catalogSort.value='za';x.el.catalogSort.fire('change');assert.deepEqual(x.grid(),['boda-luna','boda-rosa','grado-abc']);x.el.catalogReset.fire('click');assert.deepEqual(x.grid(),['boda-luna','grado-abc','boda-rosa']);});
test('category and favorites combine',async()=>{let x=await fixture();x.fav()[0].fire('click');x.fav()[1].fire('click');x.el.catalogFavorites.fire('click');let cat=x.el.catalogFilters.children.find(c=>c.dataset.category==='bodas');x.el.catalogFilters.fire('click',{target:cat});assert.deepEqual(x.grid(),['boda-luna']);});
test('storage unavailable: still works in session',async()=>{let x=await fixture({block:true});x.fav()[1].fire('click');x.el.catalogFavorites.fire('click');assert.deepEqual(x.grid(),['grado-abc']);assert.match(x.el.catalogFavoriteNotice.textContent,/solo durante esta visita/);});
test('invalid/a hidden stale favorite never creates a card',async()=>{let x=await fixture({cache:new Map([['ns-atelier-catalog-favorites-v1',JSON.stringify(['no-publicado','boda-rosa',2,'../../secret'])]])});x.el.catalogFavorites.fire('click');assert.deepEqual(x.grid(),['boda-rosa']);assert.equal(x.el.catalogFavoriteCount.textContent,'(1)');});
test('cross-tab storage event updates favorites',async()=>{let x=await fixture();x.win.fire('storage',{key:'ns-atelier-catalog-favorites-v1',newValue:'["grado-abc"]'});x.el.catalogFavorites.fire('click');assert.deepEqual(x.grid(),['grado-abc']);});
test('3D uses same favorites and sort, neighboring card does not toggle',async()=>{let x=await fixture();x.el.viewMode3d.fire('click');assert.deepEqual(x.track(),['boda-luna','grado-abc','boda-rosa']);const cards=x.el.catalog3dTrack.children;cards[1].querySelector('.catalog-favorite').fire('click');assert.equal(x.el.catalogFavoriteCount.textContent,'(0)');cards[0].querySelector('.catalog-favorite').fire('click');assert.equal(x.el.catalogFavoriteCount.textContent,'(1)');x.el.catalogFavorites.fire('click');assert.deepEqual(x.track(),['boda-luna']);x.el.viewModeGrid.fire('click');assert.deepEqual(x.grid(),['boda-luna']);});

// Native DOM contract fixture for controls; it does not claim browser layout verification.
export class Element {
 constructor(tag,doc){this.tagName=tag.toUpperCase();this.ownerDocument=doc;this.children=[];this.attrs={};this.dataset={};this.listeners={};this._text='';this.value='';this.open=false;this.checked=false;this.hidden=false;this.className='';this.classList={add:(...names)=>{this.className=[...new Set([...this.className.split(' ').filter(Boolean),...names])].join(' ');},remove:(...names)=>{this.className=this.className.split(' ').filter(x=>!names.includes(x)).join(' ');},toggle:(name,on)=>{const c=new Set(this.className.split(' ').filter(Boolean));if(on)c.add(name);else c.delete(name);this.className=[...c].join(' ');}};}
 set id(v){this.attrs.id=String(v);}get id(){return this.attrs.id;}
 set textContent(v){this._text=String(v);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 append(...nodes){for(const n of nodes){if(this.tagName==='SELECT'&&!this.children.length)this.value=n.value||n.textContent;this.children.push(n);n.parent=this;}}
 prepend(...nodes){this.children.unshift(...nodes);for(const n of nodes)n.parent=this;}
 replaceChildren(...nodes){this.children=[];this._text='';this.append(...nodes);}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=v;if(k==='class')this.className=v;if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;if(k==='value')this.value=v;if(k==='hidden')this.hidden=true;}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(type,fn){(this.listeners[type]||=[]).push(fn);}
 dispatch(type,event={}){for(const fn of this.listeners[type]||[])fn({target:this,preventDefault(){},...event});}
 showModal(){this.open=true;this.setAttribute('open','');}
 close(){if(this.open){this.open=false;this.removeAttribute('open');this.dispatch('close');}}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);}
 reset(){for(const input of this.querySelectorAll('input'))input.value=input.attrs.value||'';for(const area of this.querySelectorAll('textarea'))area.value=area.textContent;for(const select of this.querySelectorAll('select')){const option=select.children.find(o=>Object.hasOwn(o.attrs,'selected'))||select.children[0];select.value=option?(option.attrs.value??option.textContent):'';}}
 click(){if(!this.disabled)this.dispatch('click');}focus(){this.ownerDocument.activeElement=this;}
 querySelectorAll(selector){const found=[];for(const c of this.children){if(c.matches(selector))found.push(c);found.push(...c.querySelectorAll(selector));}return found;}
 querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
 matches(selector){if(selector[0]==='.')return selector.slice(1).split('.').every(c=>this.className.split(' ').includes(c));const m=selector.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);if(m)return m[2]===undefined?Object.hasOwn(this.attrs,m[1]):this.attrs[m[1]]===m[2];if(selector==='input[type="number"]')return this.tagName==='INPUT'&&this.type==='number';if(selector==='details[open]')return this.tagName==='DETAILS'&&this.open;return this.tagName===selector.toUpperCase();}
}
export function documentFixture(html){
 const doc={createElement:tag=>new Element(tag,doc),createElementNS:(_,tag)=>new Element(tag,doc)};
 const root=new Element('document',doc),stack=[root],voids=new Set(['meta','link','input','img','br','hr']);
 for(const token of html.match(/<[^>]+>|[^<]+/g)||[]){
  if(token.startsWith('</')){if(stack.length>1)stack.pop();continue;}if(token.startsWith('<!'))continue;
  if(token.startsWith('<')){const tag=token.match(/^<([\w-]+)/)?.[1];if(!tag)continue;const node=doc.createElement(tag);for(const m of token.matchAll(/([\w-]+)(?:="([^"]*)")?/g)){if(m.index<=tag.length+1)continue;node.setAttribute(m[1],m[2]||'');}stack.at(-1).append(node);if(!voids.has(tag))stack.push(node);}else stack.at(-1)._text+=token;
 }
 doc.querySelectorAll=s=>root.querySelectorAll(s);doc.querySelector=s=>root.querySelector(s);doc.getElementById=id=>root.querySelector(`[id="${id}"]`);doc.body=doc.querySelector('body');for(const select of doc.querySelectorAll('select')){const option=select.children.find(o=>Object.hasOwn(o.attrs,'selected'))||select.children[0];select.value=option?(option.attrs.value??option.textContent):'';}return doc;
}


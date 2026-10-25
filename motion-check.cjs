// Integration and lifecycle checks; no network or file writes.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const vendor='assets/js/vendor/motion-14.6.0.js',source=fs.readFileSync(vendor);
assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf');
for(const file of ['index.html','servicii.html','clinica.html','echipa.html','contact.html','build-site.cjs']){
 const text=fs.readFileSync(file,'utf8'),tag='<script defer src="'+vendor+'"></script>';
 assert.equal(text.split(tag).length,2);assert(text.includes(tag+'<script defer src="assets/js/script.js"></script>'));
}
const distribution={performance,queueMicrotask,requestAnimationFrame(){throw Error('Unexpected animation during library load')}};
vm.createContext(distribution);vm.runInContext(source.toString('utf8'),distribution);
assert.equal(typeof distribution.Motion.animateMini,'function');
class Node{
 constructor(kind='p'){
  this.kind=kind;this.events={};this.attrs={};this.children=[];this.styles=new Map();this.classes=new Set();
  this.style={getPropertyValue:k=>this.styles.get(k)||'',getPropertyPriority:()=>'',setProperty:(k,v)=>this.styles.set(k,v),removeProperty:k=>this.styles.delete(k)};
  this.classList={add:k=>this.classes.add(k),remove:k=>this.classes.delete(k),contains:k=>this.classes.has(k),toggle:(k,v)=>v?this.classes.add(k):this.classes.delete(k)};
 }
 addEventListener(k,f){(this.events[k]??=[]).push(f)}emit(k,e={}){for(const f of this.events[k]||[])f(e)}
 setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]}
 contains(n){return n===this||this.children.includes(n)}focus(){this.focused=true}
 closest(){return null}matches(query){return query.split(',').some(s=>s.trim()===this.kind)}
 querySelector(){return null}getBoundingClientRect(){return{top:10,height:200}}
 animate(keyframes,options){return this.makeAnimation(keyframes,options,'native')}
}
function setup({reduced=false,hidden=false,motion=true,throws=false}={}){
 const document=new Node(),preference=new Node(),header=new Node(),menu=new Node(),nav=new Node();
 const title=new Node('h1'),photo=new Node('img'),icon=new Node('span');
 const parent=new Node();parent.children=[title,photo,icon];[title,photo,icon].forEach(n=>n.parentElement=parent);
 const answer=new Node(),details=new Node('details');details.querySelector=()=>answer;
 const animations=[],observers=[];
 const makeAnimation=(node,keyframes,options,engine)=>{
  let resolve;const finished=new Promise(r=>resolve=r);
  Object.entries(keyframes).forEach(([key,value])=>node.styles.set(key,String(value[0])));
  const control={node,keyframes,options,engine,finished,cancelled:false,cancel(){this.cancelled=true},resolve};animations.push(control);return control;
 };
 for(const n of [title,photo,icon,nav,answer])n.makeAnimation=(k,o,e)=>makeAnimation(n,k,o,e);
 nav.querySelectorAll=()=>[];document.hidden=hidden;preference.matches=reduced;
 document.querySelector=s=>({'.header':header,'.menu-toggle':menu,'#navigation':nav}[s]||null);
 document.querySelectorAll=s=>s==='.faq details'?[details]:s.startsWith('main h1, main h2')?[title]:s.startsWith('main img:not')?[photo]:s==='.line-icon, .steps article>span'?[icon]:s.startsWith('main h1,main h2')?[title,photo]:[];
 class Observer{constructor(callback){this.callback=callback;this.targets=new Set();observers.push(this)}observe(n){this.targets.add(n)}unobserve(n){this.targets.delete(n)}}
 const window={IntersectionObserver:Observer};
 if(motion)window.Motion={animateMini(n,k,o){if(throws)throw Error('Test engine failure');return makeAnimation(n,k,o,'Motion')}};
 const context={window,document,Element:Node,IntersectionObserver:Observer,matchMedia:s=>s.includes('reduce')?preference:{matches:false,addEventListener(){}},innerWidth:1440,innerHeight:900,scrollY:0,addEventListener(){},setTimeout:f=>f(),requestAnimationFrame:()=>1,cancelAnimationFrame(){},Promise};
 vm.runInNewContext(fs.readFileSync('assets/js/script.js','utf8'),context);
 return{document,preference,menu,nav,title,photo,icon,details,answer,animations,observers,context,window};
}
(async()=>{
 const normal=setup();normal.observers[0].callback([normal.title,normal.photo,normal.icon].map(target=>({target,isIntersecting:true})));
 assert.equal(normal.animations.length,3);assert(normal.animations.every(a=>a.engine==='Motion'));
 assert(normal.animations[0].keyframes.transform[0].includes('34px'));assert(normal.animations[1].keyframes.transform[0].includes('1.065'));
 normal.document.emit('focusin',{target:normal.title});assert(normal.animations[0].cancelled);assert.equal(normal.title.styles.size,0);
 normal.preference.matches=true;normal.preference.emit('change');assert(normal.animations.every(a=>a.cancelled));assert.equal(normal.photo.styles.size,0);
 const deferred=setup({hidden:true});deferred.observers[0].callback([{target:deferred.title,isIntersecting:true}]);assert.equal(deferred.animations.length,0);
 deferred.document.hidden=false;deferred.document.emit('visibilitychange');assert.equal(deferred.animations.length,1,'Hidden entrances resume');
 const reduced=setup({reduced:true});reduced.observers[0].callback([{target:reduced.title,isIntersecting:true}]);assert.equal(reduced.animations.length,0);
 reduced.preference.matches=false;reduced.preference.emit('change');assert.equal(reduced.animations.length,1,'Enabling motion resumes pending entrances');
 const fallback=setup({motion:false});fallback.observers[0].callback([{target:fallback.title,isIntersecting:true}]);assert.equal(fallback.animations[0].engine,'native');
 const failed=setup({throws:true});failed.observers[0].callback([{target:failed.title,isIntersecting:true}]);assert.equal(failed.animations[0].engine,'native');assert.equal(failed.window.veloraMotion.fallbacks,1);assert.equal(failed.window.veloraMotion.lastError,'Test engine failure');
 const interactive=setup();interactive.menu.emit('click');assert.equal(interactive.animations.length,1);interactive.menu.emit('click');assert(interactive.animations[0].cancelled);
 interactive.details.open=true;interactive.details.emit('toggle');assert.equal(interactive.animations.length,2);
 interactive.details.open=false;interactive.details.emit('toggle');assert(interactive.animations[1].cancelled);
 const complete=setup();complete.observers[0].callback([{target:complete.title,isIntersecting:true}]);complete.animations[0].resolve();await Promise.resolve();await Promise.resolve();assert.equal(complete.title.styles.size,0);
 console.log('PASS: local Motion Mini API, five-page loading, visible entrances, scroll compatibility, lifecycle cleanup, hidden-tab and reduced-motion resume, focus, menu, FAQ, and native fallback.');
})().catch(error=>{console.error(error);process.exitCode=1});
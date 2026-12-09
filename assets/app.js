(function(){
var COL=['var(--pink)','var(--ivy)','var(--navy)','var(--orange)','var(--plum)','var(--gold)','var(--teal)'];
var main=document.getElementById('main'),toast=document.getElementById('toast'),DB=null,cache={},tt;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ic(k){return window.ICONS[k]||''}
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},3200)}
function crumbs(parts){var h='<nav aria-label="You are here"><ol class="crumbs">';parts.forEach(function(p,i){h+='<li>'+(i?ic('_right'):'')+(p[1]?'<a href="'+p[1]+'">'+esc(p[0])+'</a>':'<span aria-current="page">'+esc(p[0])+'</span>')+'</li>'});return h+'</ol></nav>'}
function tile(o){var inner='<span class="disc '+(o.cls||'')+'">'+o.icon+'</span><span class="name">'+esc(o.name)+'</span>'+(o.meta?'<span class="meta">'+o.meta+'</span>':'');
  return '<li>'+(o.href?'<a class="tile" style="--c:'+o.c+'" href="'+o.href+'">'+inner+'</a>':'<div class="tile soon" style="--c:'+o.c+'">'+inner+'</div>')+'</li>'}
function home(){var ev=DB.themes.filter(function(t){return t.everyday}),ready=DB.themes.filter(function(t){return t.versions.length&&!t.everyday&&!t.combos}),cb=DB.themes.filter(function(t){return t.combos}),h=crumbs([['All themes']])+'<h1>Team Email Signatures</h1><p class="lede">Pick the occasion, pick the design, find your name, click to copy.</p>';
  h+='<h2>Ready now</h2><ul class="grid big">';if(ev.length){ev.forEach(function(t){h+=tile({href:'#/'+t.slug,c:'var(--deep)',icon:ic(t.name),name:t.name,meta:'<span class="pill">Your standard signature</span>'})});}
  cb.forEach(function(t){h+=tile({href:'#/'+t.slug,c:'var(--ivy)',icon:ic(t.name),name:t.name,meta:'<span class="pill">'+t.people.length+' joint signature'+(t.people.length>1?'s':'')+'</span>'})});
  if(ready.length){ready.forEach(function(t){h+=tile({href:'#/'+t.slug,c:'var(--xmas)',icon:ic(t.name),name:t.name,meta:'<span class="pill">'+t.versions.length+' designs</span>'})})}h+='</ul>';
  h+='<h2>The year ahead</h2><ul class="grid">';
  DB.themes.forEach(function(t,i){if(t.everyday||t.combos)return;h+=t.versions.length?tile({href:'#/'+t.slug,c:COL[i%COL.length],icon:ic(t.name),name:t.name,meta:'<span>'+esc(t.month)+'</span><span class="pill">'+t.versions.length+' designs</span>'}):tile({c:COL[i%COL.length],icon:ic(t.name),name:t.name,meta:'<span>'+esc(t.month)+'</span><span class="pill soon">Coming soon</span>'})});
  return h+'</ul>'}
function theme(t){var h=crumbs([['All themes','#/'],[t.name]])+'<h1>'+esc(t.name)+'</h1><p class="lede">'+t.versions.length+' designs. Choose the one that feels like you.</p><ul class="grid big">';
  t.versions.forEach(function(v,i){h+=tile({href:'#/'+t.slug+'/'+v.slug,c:COL[i%COL.length],cls:'art',icon:'<img src="'+v.img+'" alt="">',name:v.name,meta:esc(v.blurb)})});return h+'</ul>'}
function folk(t){return t.people||DB.people}
function version(t,v){var one=t.versions.length===1,h=crumbs(one?[['All themes','#/'],[t.name]]:[['All themes','#/'],[t.name,'#/'+t.slug],[v.name]])+'<h1>'+esc(one?t.name:v.name)+'</h1><p class="lede">'+(t.combos?'Pick your team to open its joint signature.':'Find your name to open your signature.')+'</p><ul class="grid">';
  folk(t).forEach(function(p,i){h+=tile({href:'#/'+t.slug+'/'+v.slug+'/'+p.slug,c:COL[i%COL.length],cls:p.avatar?'face':'',icon:p.avatar?'<img src="'+p.avatar+'" alt="">':ic('_envelope'),name:p.name,meta:esc(p.note)})});return h+'</ul>'}
function sigPage(t,v,p,html){var one=t.versions.length===1,h=crumbs(one?[['All themes','#/'],[t.name,'#/'+t.slug],[p.name]]:[['All themes','#/'],[t.name,'#/'+t.slug],[v.name,'#/'+t.slug+'/'+v.slug],[p.name]]);
  h+='<div class="sig-head"><div><h1>'+esc(p.name)+'</h1><p class="lede" style="margin:0">'+(one?esc(t.name)+' signature':esc(t.name)+', '+esc(v.name))+(p.note?' ('+esc(p.note)+')':'')+'</p></div><button class="copy'+(t.everyday?' plain':'')+'" id="copy" type="button">'+ic('_copy')+'<span>Click to copy</span></button></div>';
  h+='<div class="cols"><div><div class="paper"><p class="lab">Your signature</p><div id="sig">'+html+'</div></div><p class="hint">On a phone the preview scrolls sideways. The copy button still takes the whole signature.</p>';
  if(!one){h+='<h2>Try another design</h2><ul class="swap">';t.versions.forEach(function(x){h+='<li><a href="#/'+t.slug+'/'+x.slug+'/'+p.slug+'"'+(x.slug===v.slug?' aria-current="page"':'')+'>'+esc(x.name)+'</a></li>'});h+='</ul>'}
  h+='</div><aside class="how"><h2>Add it to Gmail</h2><ol><li>Click the <b>Click to copy</b> button.</li><li>In Gmail, click the cog (top right), then <b>See all settings</b>.</li><li>On the General tab, scroll to <b>Signature</b> and click <b>Create new</b>. Name it '+esc(t.combos?p.name:t.name)+'.</li><li>Click in the box on the right and paste (Ctrl+V, or Cmd+V on a Mac).</li><li>Under <b>Signature defaults</b>, choose it for new emails and for replies.</li><li>Scroll down and click <b>Save Changes</b>, then send yourself a test.</li></ol><p>'+(t.everyday?'This is your standard signature. Come back here any time you need a fresh copy.':t.combos?'This is a joint signature for the whole team. Your own everyday signature stays saved, so you can switch between them under Signature defaults.':'Your everyday signature stays saved. Choose it again under Signature defaults when the season ends.')+'</p></aside></div>';
  return h}
function copySig(){var el=document.getElementById('sig'),btn=document.getElementById('copy');
  function ok(){btn.classList.add('done');btn.innerHTML=ic('_check')+'<span>Copied</span>';say('Copied. Now paste it into your Gmail signature.');setTimeout(function(){if(document.body.contains(btn)){btn.classList.remove('done');btn.innerHTML=ic('_copy')+'<span>Click to copy</span>'}},4000)}
  function old(){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);var d=false;try{d=document.execCommand('copy')}catch(e){}if(d){s.removeAllRanges();ok()}else say('Signature selected. Press Ctrl+C (or Cmd+C) to copy.')}
  if(navigator.clipboard&&window.ClipboardItem){navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([el.innerHTML],{type:'text/html'}),'text/plain':new Blob([el.innerText],{type:'text/plain'})})]).then(ok,old)}else old()}
function getSig(v){if(cache[v.data])return Promise.resolve(cache[v.data]);return fetch(v.data).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){cache[v.data]=j;return j})}
function find(a,s){for(var i=0;i<a.length;i++)if(a[i].slug===s)return a[i]}
function show(h,title){main.innerHTML=h;document.title=(title?title+' | ':'')+'Team Email Signatures | Ènvoque Property';window.scrollTo(0,0);main.focus({preventScroll:true})}
function route(){var p=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  if(!p.length)return show(home());
  var t=find(DB.themes,p[0]);if(!t||!t.versions.length){location.hash='#/';return}
  if(p.length===1)return show(t.versions.length===1?version(t,t.versions[0]):theme(t),t.name);
  var v=find(t.versions,p[1]);if(!v){location.hash='#/'+t.slug;return}
  if(p.length===2)return show(version(t,v),v.name);
  var who=find(folk(t),p[2]);if(!who){location.hash='#/'+t.slug+'/'+v.slug;return}
  getSig(v).then(function(j){show(sigPage(t,v,who,j[who.slug]),who.name+', '+v.name);document.getElementById('copy').addEventListener('click',copySig)},function(){show('<p class="err">That signature could not be loaded. Please refresh and try again.</p>')})}
fetch('data/index.json').then(function(r){return r.json()}).then(function(j){DB=j;window.addEventListener('hashchange',route);route()},function(){main.innerHTML='<p class="err">The signature library could not be loaded. Please refresh.</p>'});
})();

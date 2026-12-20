const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const modal=q('dialog'),input=q('input')
q('#find').onclick=()=>{modal.showModal();input.focus()}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q('#find').click()}})
input.oninput=()=>{let n=0;for(const a of all('dialog a')){a.hidden=!(a.textContent+a.dataset.content).toLowerCase().includes(input.value.trim().toLowerCase());if(!a.hidden)n++}q('dialog p').hidden=!!n}
if(q('#focusbtn'))q('#focusbtn').onclick=e=>e.target.textContent=document.body.classList.toggle('focus')?'退出专注':'专注阅读'
if(q('#rows')){
const btns=all('.filters button:not(#sort)'),rows=all('.row')
function filter(b){btns.forEach(x=>x.classList.toggle('on',x===b));const t=q('select')?.value;for(const r of rows)r.hidden=(b!==btns[0]&&b.textContent!==r.dataset.kind)||(!!t&&r.dataset.filter!==t);q('#empty').hidden=rows.some(r=>!r.hidden)}
btns.forEach(b=>b.onclick=()=>filter(b));filter(btns[0])
if(q('select'))q('select').onchange=()=>filter(q('.filters .on'))
if(q('#sort'))q('#sort').onclick=e=>{rows.reverse().forEach(r=>q('#rows').append(r));e.target.textContent=e.target.textContent.endsWith('↓')?'按日期 ↑':'按日期 ↓'}
}
q('[aria-current]')?.scrollIntoView?.({inline:'nearest',block:'nearest'})

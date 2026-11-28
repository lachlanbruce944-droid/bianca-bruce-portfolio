const profile = window.PORTFOLIO;
if (profile.bio) document.querySelector('#bio').textContent = profile.bio;
const grid = document.querySelector('#projects');
const templates = [
 {title:'Design & exploration',category:'design',description:'This collection is ready for Bianca’s industrial design work: research, sketches, prototypes and final outcomes.',className:'design'},
 {title:'Ideas, clearly presented',category:'presentation',description:'This collection is ready for presentations, with a brief, Bianca’s role and the thinking behind each story.',className:'presentation'},
 {title:'Learning & credentials',category:'certificate',description:'This collection is ready for certificates and professional learning. Verified issuer details and dates will accompany each item.',className:'certificate'}
];
const items = profile.projects.length ? profile.projects : templates;
const dialog = document.querySelector('dialog');
function render(filter='all') {
 grid.replaceChildren();
 for (const item of items.filter(p=>filter==='all'||p.category===filter)) {
  const button = document.createElement('button'); button.className='project '+(item.className||item.category);
  const visual=document.createElement('span');visual.className='project-art';visual.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.className='project-meta';label.textContent=profile.projects.length?'View project':'Collection · coming soon';
  const title=document.createElement('h3');title.textContent=item.title;
  button.append(visual,label,title);button.addEventListener('click',()=>{
   document.querySelector('#dialog-category').textContent=item.category;
   document.querySelector('#dialog-title').textContent=item.title;
   document.querySelector('#dialog-description').textContent=item.description;
   dialog.showModal();
  });grid.append(button);
 }
 if (!grid.children.length) {const p=document.createElement('p');p.textContent='Work in this collection is coming soon.';grid.append(p);}
}
render();
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render(b.dataset.filter);}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const timeline=document.querySelector('#timeline');
if (!profile.experience.length) {const p=document.createElement('p');p.className='empty';p.textContent='The full story is coming soon. In the meantime, explore Bianca’s professional profile on LinkedIn.';timeline.append(p);}
for (const job of profile.experience) {const row=document.createElement('article');row.className='timeline-row';const date=document.createElement('span');date.textContent=job.dates;const content=document.createElement('div');const title=document.createElement('h3');title.textContent=job.role;const company=document.createElement('p');company.textContent=job.company;const detail=document.createElement('p');detail.textContent=job.description;content.append(title,company,detail);row.append(date,content);timeline.append(row);}
document.querySelector('#perspective').addEventListener('input',e=>{document.querySelector('.tunnel')?.style.setProperty('--turn',`${e.target.value}deg`);});
if (profile.walkthrough) {const video=document.createElement('video');video.src=profile.walkthrough;video.controls=true;video.playsInline=true;video.preload='none';video.setAttribute('aria-label','Stock walkthrough visual study');const study=document.querySelector('.study');study.removeAttribute('aria-hidden');study.replaceChildren(video);document.querySelector('#perspective').hidden=true;document.querySelector('label[for=perspective]').hidden=true;}

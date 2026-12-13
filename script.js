(function(){
  const cfg=window.SITE_CONFIG||{};
  const map={app:cfg.appUrl,apk:cfg.apkUrl,repo:cfg.repoUrl||'https://github.com/nizarhansu0/ders',youtube:cfg.youtubeUrl};
  document.querySelectorAll('[data-link]').forEach(el=>{
    const key=el.getAttribute('data-link'),url=map[key];
    if(url){
      el.href=url;el.target='_blank';el.rel='noopener noreferrer';
      el.classList.add('is-ready');el.removeAttribute('aria-disabled');
      const note=el.querySelector('i');if(note)note.textContent='Bağlantıyı aç ↗';
    }else{
      el.removeAttribute('href');el.setAttribute('aria-disabled','true');
      el.classList.add('is-unavailable');
      const note=el.querySelector('i');if(note)note.textContent='Henüz yayınlanmadı';
    }
  });
  document.querySelectorAll('[data-short]').forEach(el=>{
    const url=cfg[el.getAttribute('data-short')];
    if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer';}
    else{el.removeAttribute('href');el.setAttribute('aria-disabled','true');}
  });
  const video=cfg.introVideoId,videoBox=document.getElementById('tanitim-video');
  if(video && /^[A-Za-z0-9_-]{11}$/.test(video)){
    videoBox.innerHTML='<iframe title="Evde Egzersiz Asistanı tanıtım videosu" src="https://www.youtube-nocookie.com/embed/'+video+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
  }
  const metrics=[
    ['Gemini v1',cfg.metrics?.geminiV1Average,cfg.metrics?.geminiV1Seconds],
    ['Gemini v2',cfg.metrics?.geminiV2Average,cfg.metrics?.geminiV2Seconds],
    ['Claude',cfg.metrics?.claudeAverage,cfg.metrics?.claudeSeconds]
  ];
  document.querySelectorAll('.metric-row').forEach((row,i)=>{
    const [,avg,sec]=metrics[i]||[];
    if(avg!==''&&avg!=null&&sec!==''&&sec!=null)row.querySelector('strong').textContent=avg+' / '+sec+' sn';
  });
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
  menu?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));
  });
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');
  }));
})();
// 換風格：五個頁面互相切換。放在頁面最上面一條細細的列，不浮在內容上。
{
  const S=[['index.html','拱門'],['s-card.html','價目卡'],['s-sun.html','光影'],['s-sign.html','招牌'],['s-book.html','預約卡']];
  const here=(location.pathname.split('/').pop()||'index.html');
  const bar=document.createElement('nav');
  bar.setAttribute('aria-label','換風格');
  bar.style.cssText='display:flex;align-items:center;gap:4px;overflow-x:auto;padding:0 max(12px,calc((100vw - 1280px)/2 + 18px));background:#1C1E1C;color:#C9CCC6;font:500 14px/1 "Noto Sans TC",system-ui,sans-serif;letter-spacing:.04em;white-space:nowrap;scrollbar-width:none';
  bar.innerHTML='<span style="padding-right:10px">示範・換風格</span>'+S.map(([f,n])=>
    `<a href="${f}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:${f===here?'#fff':'#C9CCC6'};text-decoration:${f===here?'underline':'none'};text-underline-offset:6px;text-decoration-thickness:2px"${f===here?' aria-current="page"':''}>${n}</a>`).join('');
  document.body.prepend(bar);
}

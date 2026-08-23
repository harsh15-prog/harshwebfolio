document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dot = document.querySelector(".cursor-dot"), outline = document.querySelector(".cursor-outline");
  if (!reducedMotion && matchMedia("(pointer: fine)").matches) {
    let x=0,y=0,rx=0,ry=0;
    addEventListener("mousemove", e => { x=e.clientX; y=e.clientY; dot.style.transform=`translate(${x}px,${y}px)`; });
    const animate=()=>{rx+=(x-rx)*.18;ry+=(y-ry)*.18;outline.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(animate)};animate();
  } else { dot?.remove(); outline?.remove(); }
  const terminal=document.getElementById("heroTerminal");
  terminal?.addEventListener("mousemove",e=>{const r=terminal.getBoundingClientRect();terminal.style.setProperty("--x",`${e.clientX-r.left}px`);terminal.style.setProperty("--y",`${e.clientY-r.top}px`)});
  const writer=document.getElementById("typewriter"), phrases=["Harsh.","a web builder.","a data learner."];
  if(reducedMotion) writer.textContent=phrases[0]; else {let p=0,c=0,d=false;const type=()=>{const t=phrases[p];writer.textContent=t.slice(0,c);if(!d&&c<t.length)c++;else if(d&&c>0)c--;else if(!d){d=true;return setTimeout(type,1600)}else{d=false;p=(p+1)%phrases.length}setTimeout(type,d?45:90)};type()}
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("active");revealObserver.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(item=>revealObserver.observe(item));
  const links=[...document.querySelectorAll(".nav-links a")], navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")===`#${e.target.id}`))}),{rootMargin:"-35% 0px -55% 0px"});
  document.querySelectorAll("main section, main header").forEach(s=>navObserver.observe(s));
  const filters=[...document.querySelectorAll(".filter-button")], cards=[...document.querySelectorAll(".project-card")], empty=document.querySelector(".filter-empty");
  filters.forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.filter;filters.forEach(x=>x.classList.toggle("active",x===b));let visible=0;cards.forEach(card=>{const show=f==="all"||card.dataset.category===f;card.hidden=!show;if(show)visible++});empty.hidden=visible!==0}));
  document.querySelectorAll("[data-modal]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.modal).showModal()));
  document.querySelectorAll(".case-modal").forEach(m=>{m.querySelector(".modal-close").addEventListener("click",()=>m.close());m.addEventListener("click",e=>{if(e.target===m)m.close()})});
  const counterObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;e.target.querySelectorAll("[data-count]").forEach(c=>{const n=Number(c.dataset.count);if(reducedMotion){c.textContent=n;return}let v=0;const tick=()=>{c.textContent=++v;if(v<n)requestAnimationFrame(tick)};tick()});counterObserver.unobserve(e.target)}),{threshold:.45});
  document.querySelectorAll(".metric-grid").forEach(g=>counterObserver.observe(g));
});
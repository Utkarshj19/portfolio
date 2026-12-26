const links = window.DRIVE_LINKS || {videos:{},evidence:{}};
const modal = document.querySelector(".video-modal");
if (modal) {
  const frame = modal.querySelector(".video-frame");
  const iframe = frame.querySelector("iframe");
  const title = modal.querySelector(".modal-title");
  const driveOpen = modal.querySelector(".drive-open");
  const videoNames = {b2b:"B2B Account Intelligence",sitescout:"SiteScout",eyecapsule:"EyeCapsule Learning Platform"};
  function openVideo(key) {
    const url = (links.videos || {})[key] || "";
    title.textContent = videoNames[key] || "Project walkthrough";
    modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
    const id = extractDriveId(url);
    if (id) {
      iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
      driveOpen.href = `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
      driveOpen.style.display="inline"; frame.classList.add("has-video");
    } else {
      iframe.src=""; driveOpen.removeAttribute("href"); driveOpen.style.display="none"; frame.classList.remove("has-video");
      const msg = modal.querySelector(".video-placeholder p");
      if(msg) msg.textContent = "Video link not added yet. Paste the Google Drive share URL in drive-links.js.";
    }
  }
  function closeVideo(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");iframe.src="";document.body.style.overflow="";}
  document.querySelectorAll("[data-project]").forEach(b=>b.addEventListener("click",()=>openVideo(b.dataset.project)));
  modal.querySelector(".modal-close").addEventListener("click",closeVideo);
  modal.querySelector(".modal-backdrop").addEventListener("click",closeVideo);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeVideo();});
}
function extractDriveId(value) {
  if(!value) return "";
  const match = value.match(/\/d\/([a-zA-Z0-9_-]+)/) || value.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : "";
}
document.querySelectorAll("[data-evidence]").forEach(a=>{
  const url=(links.evidence || {})[a.dataset.evidence] || "";
  if(url.trim()){a.href=url.trim();a.classList.add("is-configured");}
  else {a.href="#";a.classList.add("is-pending");a.addEventListener("click",e=>{e.preventDefault();alert("This document link has not been added yet. Add its Google Drive URL in drive-links.js.");});}
});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
if(toggle && nav) toggle.addEventListener("click",()=>nav.classList.toggle("show"));
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const filter=btn.dataset.filter;
  document.querySelectorAll(".detail-project").forEach(card=>card.hidden=!(filter==="all"||card.dataset.category===filter));
}));

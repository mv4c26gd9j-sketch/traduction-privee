const tabs=[...document.querySelectorAll(".tab")];
const title=document.querySelector("#mode-title");
const help=document.querySelector("#mode-help");
tabs.forEach(tab=>tab.addEventListener("click",()=>{
  tabs.forEach(t=>t.classList.toggle("active",t===tab));
  if(tab.dataset.mode==="conversation"){
    title.textContent="Conversation à deux";
    help.textContent="Le mode conversation permettra aux deux personnes de parler à tour de rôle.";
  }else{
    title.textContent="Traduction avec bouton";
    help.textContent="Tu déclencheras le micro uniquement au moment où tu souhaites parler.";
  }
}));
document.querySelector("#swap").addEventListener("click",()=>{
  const a=document.querySelector("#source"),b=document.querySelector("#target");
  const old=a.value;a.value=b.value;b.value=old;
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
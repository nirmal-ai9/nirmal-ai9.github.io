const toast = document.querySelector("#toast");
let toastTimer;
function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2400);
}
document.querySelector("#surpriseBtn").addEventListener("click",()=>{
  const surprises = [
    "Achievement unlocked: You found the button. Legendary.",
    "Debugging tip: the bug is always in the last place you look.",
    "Loading creativity... 999% complete.",
    "Plot twist: this portfolio is also a side quest.",
    "Nirmal.exe has entered build mode."
  ];
  notify(surprises[Math.floor(Math.random()*surprises.length)]);
});
document.querySelector("#chest").addEventListener("click",()=>{
  const results = [
    "You found 64 diamonds. Just kidding. Have 64 new ideas. 💎",
    "Inside: one extremely suspicious bug. 🐛",
    "A note says: keep building. The world needs more weird ideas. ✨",
    "LEGENDARY LOOT: +100 creativity XP. 🟩"
  ];
  const result = document.querySelector("#chestResult");
  result.textContent = results[Math.floor(Math.random()*results.length)];
  document.querySelector("#chest").querySelector("span").textContent = "✨";
});
const reveal = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      reveal.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".project,.achievement,.stat,.intro-main,.intro-side").forEach(el=>reveal.observe(el));

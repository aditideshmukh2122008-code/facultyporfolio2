const r=document.documentElement;
try{const t=localStorage.getItem('th');if(t)r.dataset.theme=t}catch(e){}
document.getElementById('theme').onclick=()=>{const n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('th',n)}catch(e){}};
const tabs=document.querySelectorAll('.tabs button');
tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('#events .card').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.k!==b.dataset.f)});
document.getElementById('f').onsubmit=e=>{e.preventDefault();document.getElementById('ok').hidden=false;e.target.reset()};
const backToTop = document.getElementById("backToTop");
// Show button when scrolling down
window.onscroll = function () {
    if (document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};

// Scroll smoothly to top
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

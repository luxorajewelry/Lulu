const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("nav");
if(menuBtn&&nav){menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));}
function copyPromo(){
  navigator.clipboard.writeText("LUXORA20");
  document.getElementById("copyText").textContent="Promo berhasil dicopy ♡";
}
const form=document.getElementById("contactForm");
if(form){form.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("name").value;
  document.getElementById("formMessage").textContent=⁠ Thank you, ${name}! Pesan kamu sudah diterima ♡ ⁠;
  form.reset();
});}
const filterButtons=document.querySelectorAll(".filter");
const productCards=document.querySelectorAll(".product-grid .card");
filterButtons.forEach(button=>button.addEventListener("click",()=>{
  filterButtons.forEach(btn=>btn.classList.remove("active-filter"));
  button.classList.add("active-filter");
  const filter=button.dataset.filter;
  productCards.forEach(card=>{
    const type=card.querySelector(".product-type").textContent;
    card.classList.toggle("hidden",filter!=="All"&&!type.includes(filter));
  });
}));

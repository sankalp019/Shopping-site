const products = [
 {name:'Silk Column Dress',price:18900,image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80'},
 {name:'Structured Leather Tote',price:43400,image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80'},
 {name:'Campaign Tailored Look',price:0,image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=300&q=80'}
];
let bag = JSON.parse(localStorage.getItem('elora-bag') || '[]');
const drawer=document.getElementById('bag-drawer'), overlay=document.getElementById('overlay');
function money(n){return '₹'+n.toLocaleString('en-IN')}
function renderBag(){
 const count=bag.reduce((s,p)=>s+p.qty,0);
 document.getElementById('bag-count').textContent=count;
 document.getElementById('drawer-count').textContent='('+count+')';
 const items=document.getElementById('bag-items');
 if(!bag.length){items.innerHTML='<p class="empty-bag">Your bag is currently empty.</p>'}
 else{items.innerHTML=bag.map((p,i)=>'<div class="bag-row"><img src="'+p.image+'" alt=""><div><h3>'+p.name+'</h3><p>'+(p.price?money(p.price):'Look details on request')+'</p><p>Quantity: '+p.qty+'</p><button data-remove="'+i+'">REMOVE</button></div></div>').join('')}
 const total=bag.reduce((s,p)=>s+p.price*p.qty,0);
 document.getElementById('subtotal').textContent=money(total);
 localStorage.setItem('elora-bag',JSON.stringify(bag));
}
function openBag(){drawer.classList.add('open');overlay.classList.add('open');drawer.setAttribute('aria-hidden','false')}
function closeBag(){drawer.classList.remove('open');overlay.classList.remove('open');drawer.setAttribute('aria-hidden','true')}
document.querySelectorAll('.bag-toggle').forEach(b=>b.addEventListener('click',openBag));
document.querySelector('.close-drawer').addEventListener('click',closeBag);
overlay.addEventListener('click',closeBag);
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{const p=products.find(x=>x.name===btn.dataset.product);if(!p)return;const found=bag.find(x=>x.name===p.name);if(found)found.qty++;else bag.push({...p,qty:1});renderBag();openBag()}));
document.getElementById('bag-items').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){bag.splice(Number(b.dataset.remove),1);renderBag()}});
document.getElementById('checkout').addEventListener('click',()=>{document.getElementById('checkout-note').textContent='This is a design preview. Secure payments and order processing are not connected yet.'});
document.querySelector('.search-toggle').addEventListener('click',()=>{document.getElementById('search-panel').classList.add('open');document.getElementById('site-search').focus()});
document.querySelector('.close-search').addEventListener('click',()=>document.getElementById('search-panel').classList.remove('open'));
document.getElementById('site-search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();const matches=products.filter(p=>p.name.toLowerCase().includes(q));document.getElementById('search-results').innerHTML=q?matches.map(p=>'<a class="search-result" href="#collection">'+p.name+'</a>').join(''):'';
});
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.querySelector('.main-nav');nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.main-nav').classList.remove('open')));
document.getElementById('newsletter-form').addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletter-message').textContent='Thank you. Newsletter signup will be connected soon.';e.currentTarget.reset()});
document.getElementById('prev').addEventListener('click',()=>document.getElementById('product-grid').scrollBy({left:-300,behavior:'smooth'}));
document.getElementById('next').addEventListener('click',()=>document.getElementById('product-grid').scrollBy({left:300,behavior:'smooth'}));
renderBag();

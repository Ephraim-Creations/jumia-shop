const WHATSAPP_NUMBER = '254700000000';
const CART_STORAGE_KEY = 'sokohub-cart-v1';
const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f1f1f2'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23777777'%3EImage unavailable%3C/text%3E%3C/svg%3E";
const CATEGORY_ICONS = {'All products':'▦','Electronics':'⌁','Fashion':'◇','Home & Living':'⌂','Phones & Tablets':'▣','Health & Beauty':'✦'};
const PROMOTIONS = [
  {eyebrow:'A better kind of everyday',title:'Good finds.<br>Great prices.',description:'Fresh picks for your home, your style and everything in between.',image:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1000&q=80&auto=format&fit=crop',alt:'Fresh everyday essentials'},
  {eyebrow:'Small upgrades, big difference',title:'Make room<br>for better.',description:'Thoughtful home and tech finds for the way you live now.',image:'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000&q=80&auto=format&fit=crop',alt:'Warm, considered home details'},
  {eyebrow:'Your next favorite is here',title:'Style that<br>goes places.',description:'Everyday pieces, easy prices. Find your new go-to.',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80&auto=format&fit=crop',alt:'A curated fashion edit'}
];

let cart = loadCart();
let activeCategory = 'All products';
let searchQuery = '';
let selectedProduct = null;
let quickQuantity = 1;
let promotionIndex = 0;
let saleSeconds = 4 * 60 * 60 + 27 * 60 + 18;

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const formatPrice = amount => `KSh ${Number(amount).toLocaleString('en-KE')}`;

function loadCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||'[]');
    if(!Array.isArray(saved))return [];
    return saved.filter(line=>PRODUCTS.some(product=>product.id===line.id)&&Number.isInteger(line.quantity)&&line.quantity>0);
  }catch{return []}
}

function saveCart(){
  try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart))}catch{ /* Storage can be unavailable in private browsing. */ }
}

function setImageFallback(image){
  image.addEventListener('error',()=>{
    if(image.dataset.fallbackApplied)return;
    image.dataset.fallbackApplied='true';
    image.src=FALLBACK_IMAGE;
  });
}

function productImage(product, className=''){
  return `<img class="${className}" src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">`;
}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function renderCategories(){
  const categories=['All products',...new Set(PRODUCTS.map(product=>product.category))];
  const desktop=$('#category-list');
  const mobile=$('#mobile-categories');
  desktop.innerHTML=categories.map(category=>`<button class="category-option ${category===activeCategory?'active':''}" type="button" data-category="${escapeHtml(category)}"><span class="category-icon" aria-hidden="true">${CATEGORY_ICONS[category]||'•'}</span>${escapeHtml(category)}</button>`).join('');
  mobile.innerHTML=categories.map(category=>`<button class="${category===activeCategory?'active':''}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('');
}

function filteredProducts(){
  const sort=$('#sort-select').value;
  let matches=PRODUCTS.filter(product=>{
    const categoryMatches=activeCategory==='All products'||product.category===activeCategory;
    const query=searchQuery.toLocaleLowerCase();
    const searchMatches=!query||`${product.name} ${product.category} ${product.description}`.toLocaleLowerCase().includes(query);
    return categoryMatches&&searchMatches;
  });
  if(sort==='price-low')matches.sort((a,b)=>a.price-b.price);
  if(sort==='price-high')matches.sort((a,b)=>b.price-a.price);
  if(sort==='rating')matches.sort((a,b)=>b.rating-a.rating);
  return matches;
}

function renderProducts(){
  const products=filteredProducts();
  $('#product-grid').innerHTML=products.map(product=>`
    <article class="product-card" data-product-id="${product.id}" tabindex="0" aria-label="View ${escapeHtml(product.name)}">
      <div class="product-image-wrap">${productImage(product)}<span class="discount-badge">${escapeHtml(product.discountBadge)}</span></div>
      <div class="product-copy"><p class="product-title">${escapeHtml(product.name)}</p><div class="product-price">${formatPrice(product.price)}</div><p class="old-price">${formatPrice(product.oldPrice)}</p><div class="product-rating" aria-label="Rated ${product.rating} out of 5">★ ${product.rating.toFixed(1)} <span>(${Math.floor(product.rating*13)})</span></div><button class="add-button" type="button" data-add-id="${product.id}">ADD TO CART</button></div>
    </article>`).join('');
  $('#results-status').textContent=`${products.length} ${products.length===1?'item':'items'}${searchQuery?` matching “${searchQuery}”`:''}${activeCategory!=='All products'?` in ${activeCategory}`:''}`;
  $('#empty-state').hidden=products.length>0;
  $$('#product-grid img').forEach(setImageFallback);
}

function renderFlashSales(){
  const deals=PRODUCTS.filter(product=>product.oldPrice>product.price).slice(0,8);
  $('#flash-track').innerHTML=deals.map((product,index)=>{
    const remaining=[23,46,31,58,18,42,27,64][index];
    const stockPercentage=100-remaining;
    return `<article class="flash-card" data-product-id="${product.id}" tabindex="0" aria-label="View ${escapeHtml(product.name)}"><img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy"><div class="flash-card-copy"><p>${escapeHtml(product.name)}</p><div><span class="flash-price">${formatPrice(product.price)}</span><span class="flash-old">${formatPrice(product.oldPrice)}</span></div><div class="stock-label"><span>Limited stock</span><span>${remaining}% left</span></div><div class="stock-track"><div class="stock-fill" style="width:${stockPercentage}%"></div></div></div></article>`;
  }).join('');
  $$('#flash-track img').forEach(setImageFallback);
}

function renderCart(){
  const count=cart.reduce((sum,line)=>sum+line.quantity,0);
  const subtotal=cart.reduce((sum,line)=>sum+PRODUCTS.find(product=>product.id===line.id).price*line.quantity,0);
  $('#cart-count').textContent=count>99?'99+':count;
  $('#drawer-item-count').textContent=count?`(${count})`:'';
  $('#cart-subtotal').textContent=formatPrice(subtotal);
  $('#cart-empty').hidden=cart.length>0;
  $('#checkout-area').hidden=cart.length===0;
  $('#cart-items').innerHTML=cart.map(line=>{
    const product=PRODUCTS.find(item=>item.id===line.id);
    return `<article class="cart-line" data-cart-id="${line.id}">${productImage(product)}<div class="cart-line-main"><div class="cart-line-title">${escapeHtml(product.name)}</div><div class="cart-line-price">${formatPrice(product.price)} each</div><div class="cart-line-controls"><button type="button" data-cart-action="decrease" aria-label="Decrease ${escapeHtml(product.name)} quantity">−</button><output>${line.quantity}</output><button type="button" data-cart-action="increase" aria-label="Increase ${escapeHtml(product.name)} quantity">+</button></div></div><button class="remove-item" type="button" data-cart-action="remove" aria-label="Remove ${escapeHtml(product.name)}">×</button><span class="cart-line-total">${formatPrice(product.price*line.quantity)}</span></article>`;
  }).join('');
  $$('#cart-items img').forEach(setImageFallback);
  saveCart();
}

function addToCart(id,quantity=1){
  const line=cart.find(item=>item.id===id);
  if(line)line.quantity+=quantity;
  else cart.push({id,quantity});
  renderCart();
}

function updateCart(id,action){
  const line=cart.find(item=>item.id===id);
  if(!line)return;
  if(action==='increase')line.quantity+=1;
  if(action==='decrease')line.quantity-=1;
  if(action==='remove'||line.quantity<1)cart=cart.filter(item=>item.id!==id);
  renderCart();
}

function openQuickView(id){
  selectedProduct=PRODUCTS.find(product=>product.id===id);
  if(!selectedProduct)return;
  quickQuantity=1;
  $('#quick-image').src=selectedProduct.image;
  $('#quick-image').alt=selectedProduct.name;
  $('#quick-category').textContent=selectedProduct.category;
  $('#quick-title').textContent=selectedProduct.name;
  $('#quick-rating').innerHTML=`★ ${selectedProduct.rating.toFixed(1)} <span>· Customer rating</span>`;
  $('#quick-description').textContent=selectedProduct.description;
  $('#quick-price').innerHTML=`${formatPrice(selectedProduct.price)} <del>${formatPrice(selectedProduct.oldPrice)}</del>`;
  $('#quick-quantity').textContent=quickQuantity;
  showOverlay();
  $('#quick-view').hidden=false;
  document.body.classList.add('modal-open');
  $('#quick-add').focus();
}

function closeQuickView(){
  $('#quick-view').hidden=true;
  selectedProduct=null;
  hideOverlayIfClosed();
  if(!$('#cart-drawer').classList.contains('open'))document.body.classList.remove('modal-open');
}

function showOverlay(){
  $('#overlay').hidden=false;
  requestAnimationFrame(()=>$('#overlay').classList.add('visible'));
}

function hideOverlayIfClosed(){
  if($('#quick-view').hidden&&!$('#cart-drawer').classList.contains('open'))$('#overlay').hidden=true;
}

function openCart(){
  $('#cart-drawer').classList.add('open');
  $('#cart-drawer').setAttribute('aria-hidden','false');
  $('#cart-drawer').inert=false;
  showOverlay();
  document.body.classList.add('modal-open');
  $('#close-cart').focus();
}

function closeCart(){
  $('#cart-drawer').classList.remove('open');
  $('#cart-drawer').setAttribute('aria-hidden','true');
  $('#cart-drawer').inert=true;
  hideOverlayIfClosed();
  if($('#quick-view').hidden)document.body.classList.remove('modal-open');
}

function openWhatsApp(items,customer={}){
  const lines=items.map(({product,quantity})=>`${product.name}\n   ${quantity} × ${formatPrice(product.price)} = ${formatPrice(product.price*quantity)}`);
  const total=items.reduce((sum,{product,quantity})=>sum+product.price*quantity,0);
  const message=[
    'Hello SokoHub, I would like to place this order:',
    '',
    ...lines,
    '',
    `Order total: ${formatPrice(total)}`,
    `Customer: ${customer.name||'To be confirmed'}`,
    `Delivery location: ${customer.location||'To be confirmed'}`,
    ...(customer.note?[`Delivery note: ${customer.note}`]:[])
  ].join('\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
}

function chooseCategory(category){
  activeCategory=category;
  renderCategories();
  renderProducts();
  $('#products').scrollIntoView({behavior:'smooth',block:'start'});
}

function updatePromotion(index){
  promotionIndex=(index+PROMOTIONS.length)%PROMOTIONS.length;
  const promotion=PROMOTIONS[promotionIndex];
  $('#hero-eyebrow').textContent=promotion.eyebrow;
  $('#hero-title').innerHTML=promotion.title;
  $('#hero-description').textContent=promotion.description;
  $('#hero-image').src=promotion.image;
  $('#hero-image').alt=promotion.alt;
  $('#hero-index').textContent=`0${promotionIndex+1} / 0${PROMOTIONS.length}`;
  $('#carousel-dots').innerHTML=PROMOTIONS.map((item,dotIndex)=>`<button type="button" aria-label="Show promotion ${dotIndex+1}" aria-current="${dotIndex===promotionIndex}" data-promotion="${dotIndex}"></button>`).join('');
}

function startCountdown(){
  const tick=()=>{
    const hours=Math.floor(saleSeconds/3600);
    const minutes=Math.floor((saleSeconds%3600)/60);
    const seconds=saleSeconds%60;
    $('#countdown').textContent=[hours,minutes,seconds].map(value=>String(value).padStart(2,'0')).join(':');
    saleSeconds=saleSeconds>0?saleSeconds-1:4*60*60+27*60+18;
  };
  tick();
  window.setInterval(tick,1000);
}

function init(){
  renderCategories();
  renderProducts();
  renderFlashSales();
  renderCart();
  updatePromotion(0);
  startCountdown();
  $('#current-year').textContent=new Date().getFullYear();
  setImageFallback($('#hero-image'));
  setImageFallback($('#quick-image'));

  $('#search-form').addEventListener('submit',event=>{event.preventDefault();searchQuery=$('#search-input').value.trim();renderProducts();});
  $('#search-input').addEventListener('input',event=>{searchQuery=event.target.value.trim();renderProducts();});
  $('#sort-select').addEventListener('change',renderProducts);
  document.addEventListener('click',event=>{
    const categoryButton=event.target.closest('[data-category]');
    if(categoryButton){chooseCategory(categoryButton.dataset.category);return;}
    const addButton=event.target.closest('[data-add-id]');
    if(addButton){event.stopPropagation();addToCart(Number(addButton.dataset.addId));addButton.textContent='ADDED TO CART';addButton.classList.add('added');window.setTimeout(()=>{if(addButton.isConnected){addButton.textContent='ADD TO CART';addButton.classList.remove('added')}},1100);return;}
    const productCard=event.target.closest('[data-product-id]');
    if(productCard){openQuickView(Number(productCard.dataset.productId));return;}
    const cartAction=event.target.closest('[data-cart-action]');
    if(cartAction){updateCart(Number(cartAction.closest('[data-cart-id]').dataset.cartId),cartAction.dataset.cartAction);return;}
    const promotion=event.target.closest('[data-promotion]');
    if(promotion){updatePromotion(Number(promotion.dataset.promotion));}
  });
  document.addEventListener('keydown',event=>{
    if((event.key==='Enter'||event.key===' ')&&event.target.matches('.product-card,.flash-card')){event.preventDefault();openQuickView(Number(event.target.dataset.productId));}
    if(event.key==='Escape'){closeQuickView();closeCart();}
  });
  $('#clear-filters').addEventListener('click',()=>{activeCategory='All products';searchQuery='';$('#search-input').value='';renderCategories();renderProducts();});
  $('#cart-trigger').addEventListener('click',openCart);
  $('#close-cart').addEventListener('click',closeCart);
  $('#continue-shopping').addEventListener('click',closeCart);
  $('#overlay').addEventListener('click',()=>{closeQuickView();closeCart();});
  $$('[data-close-modal]').forEach(button=>button.addEventListener('click',closeQuickView));
  $('#quick-quantity-minus').addEventListener('click',()=>{quickQuantity=Math.max(1,quickQuantity-1);$('#quick-quantity').textContent=quickQuantity;});
  $('#quick-quantity-plus').addEventListener('click',()=>{quickQuantity=Math.min(99,quickQuantity+1);$('#quick-quantity').textContent=quickQuantity;});
  $('#quick-add').addEventListener('click',()=>{if(selectedProduct){addToCart(selectedProduct.id,quickQuantity);closeQuickView();openCart();}});
  $('#quick-buy').addEventListener('click',()=>{if(selectedProduct)openWhatsApp([{product:selectedProduct,quantity:quickQuantity}]);});
  $('#checkout-form').addEventListener('submit',event=>{
    event.preventDefault();
    const name=$('#customer-name').value.trim();
    const location=$('#delivery-location').value.trim();
    const note=$('#delivery-note').value.trim();
    const error=$('#checkout-error');
    if(!cart.length){error.textContent='Your cart is empty.';error.hidden=false;return;}
    if(!name||!location){error.textContent='Enter your name and delivery location to continue.';error.hidden=false;(!name?$('#customer-name'):$('#delivery-location')).focus();return;}
    error.hidden=true;
    openWhatsApp(cart.map(line=>({product:PRODUCTS.find(product=>product.id===line.id),quantity:line.quantity})),{name,location,note});
  });
  window.setInterval(()=>updatePromotion(promotionIndex+1),6500);
}

document.addEventListener('DOMContentLoaded',init);
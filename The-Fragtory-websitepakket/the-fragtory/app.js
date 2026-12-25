
const translations = {
  en: {
    perksCorals:'CORALS',perksFrags:'FRAGS',perksPassion:'PASSION',heroImageAlt:'Colourful reef aquarium with corals and fish',navHome:'Home',navShop:'Our Corals',navAbout:'About Us',navContact:'Contact',search:'Search',cart:'Shopping cart',
    heroLine:'for your',reefTank:'Reef Tank',tagline:'Grow your reef, one frag at a time...',shopNow:'Explore corals',
    our:'Our',viewAll:'View all products',filterCategories:'Filter coral categories',allCorals:'All Corals',softCorals:'Soft Corals',sortBy:'Sort by',sortNewest:'Newest first',sortOldest:'Oldest first',sortPriceLow:'Price: low to high',sortPriceHigh:'Price: high to low',sortNameAZ:'Name: A–Z',sortNameZA:'Name: Z–A',
    shoppingCart:'Shopping Cart',viewCart:'View Cart',orderViaWhatsApp:'Order via WhatsApp',aboutLead:'Let’s grow something amazing together...',
    aboutSince:'Growing corals since 2011.',aboutStory:'Driven by a love for corals, a passion for reef keeping, and the joy of sharing it all with fellow enthusiasts.',
    footerLine:'Corals · Frags · Passion',each:'each',followUs:'Follow The Fragtory',close:'Close',closePhoto:'Close photo',previousPhoto:'Previous photo',nextPhoto:'Next photo',coralPhoto:'Coral photo',clearSearch:'Clear search',total:'Total',
    yourName:'Your name *',yourNamePlaceholder:'Your name',emailOptional:'Email address (optional)',emailPlaceholder:'name@email.com',
    phoneOptional:'Phone number (optional)',phonePlaceholder:'Your phone number',messageOptional:'Message (optional)',
    messagePlaceholder:'Any questions or remarks?',orderViaEmail:'Order via email',
    orderDisclaimer:'Your order is an enquiry, not a confirmed reservation. We will personally confirm availability, pickup/delivery arrangements and payment. Stock is only adjusted after we confirm the order.',
    available:'● Available',outOfStock:'● Currently out of stock',maxInCart:'● Maximum available quantity in cart',
    chooseSpecimen:'Choose specimen',chooseSize:'Choose size',soldOut:' (sold out)',addToCart:'＋ Add to cart',
    searchPlaceholder:'Search corals by name, category or description...',noCorals:'No corals found for',noCategory:'No corals available right now. Check back soon!',
    temporarilyUnavailable:'Our corals are temporarily unavailable. Please try again shortly.',
    emptyCart:'Your shopping cart is empty.',items:'items',removeOne:'Remove one',addOne:'Add one',
    orderGreeting:'Hello The Fragtory,',orderIntro:'I would like to enquire about the following order:',customerDetails:'Customer details',
    notProvided:'Not provided',none:'None',pleaseConfirm:'Please confirm availability and let me know the next steps.',
    enquiryNote:'This is an order enquiry, not a confirmed reservation.',thankYou:'Thank you!',
    alertEmpty:'Your shopping cart is empty.',enterName:'Please enter your name.',validEmail:'Please enter a valid email address.',
    stockChanged:'The available stock for',stockChangedEnd:'has changed. Your cart has been updated. Please check it before ordering.',
    stockCheckFailed:'We could not check the latest stock. Please try again in a moment.'
  },
  nl: {
    perksCorals:'KORALEN',perksFrags:'FRAGS',perksPassion:'PASSIE',heroImageAlt:'Kleurrijk rifaquarium met koralen en vissen',navHome:'Home',navShop:'Onze koralen',navAbout:'Over ons',navContact:'Contact',search:'Zoeken',cart:'Winkelmandje',
    heroLine:'voor jouw',reefTank:'Rifaquarium',tagline:'Laat je rif groeien, frag voor frag...',shopNow:'Ontdek koralen',
    our:'Onze',viewAll:'Bekijk alle koralen',filterCategories:'Filter op koraalcategorie',allCorals:'Alle koralen',softCorals:'Softkoralen',sortBy:'Sorteren op',sortNewest:'Nieuwste eerst',sortOldest:'Oudste eerst',sortPriceLow:'Prijs: laag naar hoog',sortPriceHigh:'Prijs: hoog naar laag',sortNameAZ:'Naam: A–Z',sortNameZA:'Naam: Z–A',
    shoppingCart:'Winkelmandje',viewCart:'Bekijk winkelmandje',orderViaWhatsApp:'Bestellen via WhatsApp',aboutLead:'Laten we samen iets moois laten groeien...',
    aboutSince:'Koralen kweken sinds 2011.',aboutStory:'Gedreven door onze liefde voor koralen, passie voor het houden van een rifaquarium en het plezier om die passie te delen met andere liefhebbers.',
    footerLine:'Koralen · Frags · Passie',each:'per stuk',followUs:'Volg The Fragtory',close:'Sluiten',closePhoto:'Foto sluiten',previousPhoto:'Vorige foto',nextPhoto:'Volgende foto',coralPhoto:'Koraalfoto',clearSearch:'Wissen',total:'Totaal',
    yourName:'Je naam *',yourNamePlaceholder:'Je naam',emailOptional:'E-mailadres (optioneel)',emailPlaceholder:'naam@email.com',
    phoneOptional:'Telefoonnummer (optioneel)',phonePlaceholder:'Je telefoonnummer',messageOptional:'Bericht (optioneel)',
    messagePlaceholder:'Vragen of opmerkingen?',orderViaEmail:'Bestellen via e-mail',
    orderDisclaimer:'Je bestelling is een aanvraag en is pas definitief na onze persoonlijke bevestiging. We bevestigen eerst de beschikbaarheid, afhaling of levering en betaling. De voorraad wordt pas aangepast nadat we de bestelling hebben bevestigd.',
    available:'● Beschikbaar',outOfStock:'● Momenteel uitverkocht',maxInCart:'● Maximale beschikbare hoeveelheid zit in je winkelmandje',
    chooseSpecimen:'Kies een exemplaar',chooseSize:'Kies een formaat',soldOut:' (uitverkocht)',addToCart:'＋ In winkelmandje',
    searchPlaceholder:'Zoek koralen op naam, categorie of beschrijving...',noCorals:'Geen koralen gevonden voor',noCategory:'Momenteel zijn er geen koralen beschikbaar. Kom binnenkort nog eens kijken!',
    temporarilyUnavailable:'Onze koralen zijn tijdelijk niet beschikbaar. Probeer het straks opnieuw.',
    emptyCart:'Je winkelmandje is leeg.',items:'artikelen',removeOne:'Eén verwijderen',addOne:'Eén toevoegen',
    orderGreeting:'Hallo The Fragtory,',orderIntro:'Ik wil graag informeren naar de volgende bestelling:',customerDetails:'Klantgegevens',
    notProvided:'Niet opgegeven',none:'Geen',pleaseConfirm:'Gelieve de beschikbaarheid te bevestigen en mij te laten weten wat de volgende stappen zijn.',
    enquiryNote:'Dit is een bestelaanvraag en nog geen bevestigde bestelling.',thankYou:'Bedankt!',
    alertEmpty:'Je winkelmandje is leeg.',enterName:'Vul je naam in.',validEmail:'Vul een geldig e-mailadres in.',
    stockChanged:'De beschikbare voorraad van',stockChangedEnd:'is gewijzigd. Je winkelmandje is aangepast. Controleer het voordat je bestelt.',
    stockCheckFailed:'We konden de actuele voorraad niet controleren. Probeer het zo meteen opnieuw.'
  }
};
const savedLanguage = localStorage.getItem('fragtory-language');
let language = savedLanguage === 'nl' || savedLanguage === 'en' ? savedLanguage : ((navigator.language || 'en').toLowerCase().startsWith('nl') ? 'nl' : 'en');
function tr(key) { return translations[language][key] || translations.en[key] || key; }
function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = tr(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = tr(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = tr(el.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', tr(el.dataset.i18nAriaLabel)); });
  const searchInput = document.querySelector('#coralSearchInput');
  if (searchInput) { searchInput.placeholder = tr('searchPlaceholder'); searchInput.setAttribute('aria-label', tr('search')); }
  const clearSearch = document.querySelector('.clearSearch');
  if (clearSearch) clearSearch.setAttribute('aria-label', tr('clearSearch'));
  const viewer = document.querySelector('#photoViewer');
  if (viewer) { viewer.querySelector('.photoViewerClose')?.setAttribute('aria-label', tr('closePhoto')); viewer.querySelector('.photoViewerPrev')?.setAttribute('aria-label', tr('previousPhoto')); viewer.querySelector('.photoViewerNext')?.setAttribute('aria-label', tr('nextPhoto')); }
  document.querySelectorAll('[data-language]').forEach(el => {
    const active = el.dataset.language === language;
    el.classList.toggle('active', active);
    el.setAttribute('aria-pressed', String(active));
  });
  const title = 'The Fragtory — ' + (language === 'nl' ? 'Koralen · Frags · Passie' : 'Corals · Frags · Passion');
  document.title = title;
  renderProducts();
  renderCart();
}

let products = [];
let productLoadError = false;
const fallbackProducts = [
  {id:'demo-monti',name:'Montipora Forest Fire',category:'SPS',mode:'sizes',description:'An easy-care SPS coral with red polyps and a green base.',visible:true,items:[{id:'small',label:'Small',price:7.5,stock:5,image:'media/products/4182219169.jpg'},{id:'medium',label:'Medium',price:12.5,stock:2,image:'media/products/4182219169.jpg'},{id:'large',label:'Large',price:18,stock:0,image:'media/products/4182219169.jpg'}]},
  {id:'demo-zoas',name:'Watermelon Zoanthids',category:'Soft Corals',mode:'wysiwyg',description:'Colourful zoanthids with a fast-growing colony.',visible:true,items:[{id:'frag-01',label:'Specimen 01',price:7.5,stock:1,image:'media/products/466735173_10231079050653885_3560079333171255719_n.jpg'},{id:'frag-02',label:'Specimen 02',price:9.5,stock:0,image:'media/products/466913028_10231079050413879_6628314836125218705_n.jpg'}]}
];
const cart = {};
let activeCategory = 'All';
let searchTerm = '';
const euro = n => new Intl.NumberFormat(language==='nl'?'nl-BE':'en-BE',{style:'currency',currency:'EUR'}).format(Number(n)||0);
const safe = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stockFor = (p,it) => Math.max(0,Number(it?.stock)||0);
const cartQuantity = (productId,itemId) => cart[`${productId}:${itemId}`]?.quantity || 0;
function available(p) { return p.items.reduce((n,x)=>n+stockFor(p,x),0); }
let photoGallery=[],photoIndex=0;
function showViewerPhoto(){
  const viewer=document.querySelector('#photoViewer');if(!viewer||!photoGallery.length)return;
  const image=viewer.querySelector('.photoViewerImage');
  image.src=photoGallery[photoIndex];image.alt=viewer.dataset.alt||tr('coralPhoto');
  viewer.querySelector('.photoViewerCount').textContent=photoGallery.length>1?`${photoIndex+1} / ${photoGallery.length}`:'';
  viewer.querySelector('.photoViewerPrev').hidden=photoGallery.length<2;
  viewer.querySelector('.photoViewerNext').hidden=photoGallery.length<2;
}
function openPhotoViewer(images,alt,index=0){
  photoGallery=(Array.isArray(images)?images:[images]).filter(Boolean);
  if(!photoGallery.length)return;
  photoIndex=Math.max(0,Math.min(index,photoGallery.length-1));
  let viewer=document.querySelector('#photoViewer');
  if(!viewer){
    viewer=document.createElement('div');viewer.id='photoViewer';viewer.className='photoViewer';
    viewer.innerHTML='<button class="photoViewerClose" type="button" aria-label="'+tr('closePhoto')+'">×</button><button class="photoViewerNav photoViewerPrev" type="button" aria-label="'+tr('previousPhoto')+'">‹</button><img class="photoViewerImage" alt=""><button class="photoViewerNav photoViewerNext" type="button" aria-label="'+tr('nextPhoto')+'">›</button><span class="photoViewerCount"></span>';
    document.body.appendChild(viewer);
    viewer.addEventListener('click',e=>{if(e.target===viewer||e.target.closest('.photoViewerClose'))viewer.classList.remove('open');});
    viewer.querySelector('.photoViewerPrev').onclick=()=>{photoIndex=(photoIndex-1+photoGallery.length)%photoGallery.length;showViewerPhoto();};
    viewer.querySelector('.photoViewerNext').onclick=()=>{photoIndex=(photoIndex+1)%photoGallery.length;showViewerPhoto();};
  }
  viewer.dataset.alt=alt||'Coral photo';showViewerPhoto();viewer.classList.add('open');
}
(function setupPhotoViewer(){
  const style=document.createElement('style');
  style.textContent='.productPhoto{cursor:zoom-in}.photoViewer{position:fixed;inset:0;z-index:10000;background:rgba(5,8,18,.94);display:none;align-items:center;justify-content:center;padding:4vh 4vw;cursor:zoom-out}.photoViewer.open{display:flex}.photoViewerImage{display:block;max-width:92vw;max-height:92vh;width:auto;height:auto;object-fit:contain;cursor:default;border-radius:10px}.photoViewerClose{position:absolute;top:18px;right:24px;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:34px;line-height:1;width:46px;height:46px;border-radius:50%;cursor:pointer}';
  document.head.appendChild(style);
  style.textContent += ".shopSearch{display:flex;align-items:center;gap:8px;margin:-4px 0 18px;padding:10px 14px;border:1px solid #28539b;border-radius:12px;background:#081329;box-shadow:0 0 16px #176dce22}.shopSearch[hidden]{display:none}.shopSearch input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff;font:inherit;padding:5px 2px}.shopSearch input:focus{outline:0}.shopSearch input::placeholder{color:#8e9bb8}.shopSearch .clearSearch{border:0;background:transparent;color:#9eafd0;font-size:25px;line-height:1;padding:0 5px}.shopSearch .clearSearch:hover{color:#fff}";
  document.querySelector('#products').addEventListener('click',e=>{
    const photo=e.target.closest('.productPhoto');
    if(photo){const p=products[Number(photo.dataset.product)],it=p?.items[Number(photo.dataset.item)];const images=(it?.images?.length?it.images:[it?.image]).filter(Boolean);openPhotoViewer(images,photo.alt);}
  });
})();
function renderProducts() {
  const query=searchTerm.trim().toLocaleLowerCase();
  const sortMode=document.querySelector('#productSort')?.value||'newest';
  const shown = products.map((p,index)=>({...p,index})).filter(p=>{
    if(p.visible===false||(activeCategory!=='All'&&p.category!==activeCategory))return false;
    if(!query)return true;
    const searchable=[p.name,p.category,p.description,...(p.items||[]).flatMap(it=>[it.label,it.name])].join(' ').toLocaleLowerCase();
    return searchable.includes(query);
  }).sort((a,b)=>{
    const dateA=Date.parse(a.createdAt||'');
    const dateB=Date.parse(b.createdAt||'');
    const validA=Number.isFinite(dateA),validB=Number.isFinite(dateB);
    const price=p=>Math.min(...(p.items||[]).map(it=>Number(it.price)).filter(Number.isFinite));
    if(sortMode==='newest'||sortMode==='oldest'){
      if(validA!==validB)return validA?-1:1;
      if(!validA)return a.index-b.index;
      return sortMode==='newest'?dateB-dateA:dateA-dateB;
    }
    if(sortMode==='price-asc'||sortMode==='price-desc'){
      const pa=price(a),pb=price(b);
      if(pa!==pb)return sortMode==='price-asc'?pa-pb:pb-pa;
    }
    if(sortMode==='name-asc'||sortMode==='name-desc'){
      const names=a.name.localeCompare(b.name,language==='nl'?'nl':'en',{sensitivity:'base'});
      if(names)return sortMode==='name-asc'?names:-names;
    }
    return a.index-b.index;
  });
  document.querySelector('#products').innerHTML = shown.length ? shown.map(p=>{
    const largeAvailable = p.items.findIndex(it=>String(it.label||'').trim().toLowerCase()==='large' && stockFor(p,it)>0);
    const firstAvailable = Math.max(0,largeAvailable>=0?largeAvailable:p.items.findIndex(it=>stockFor(p,it)>0));
    const options = p.items.map((it,j)=>`<option value="${j}" ${j===firstAvailable?'selected':''} ${stockFor(p,it)<=0?'disabled':''}>${safe(it.label)} — ${euro(it.price)}${stockFor(p,it)<=0?tr('soldOut'):''}</option>`).join('');
    const initial = p.items[firstAvailable] || p.items[0] || {};
    return `<article class="product"><img class="productPhoto" data-product="${p.index}" data-item="${firstAvailable}" id="photo-${p.index}" src="${safe((initial.images?.[0]||initial.image)||'assets/coral-mark.png')}" style="object-fit:${initial.imageFit === 'contain' ? 'contain' : 'cover'};object-position:${safe(initial.imagePosition||'center')}" alt="${safe(p.name)}"><div class="productInfo"><span class="productCategory">${safe(p.category)}</span><h3>${safe(p.name)}</h3><div class="desc">${safe(p.description||'')}</div><label class="variantLabel" for="variant-${p.index}">${p.mode==='wysiwyg'?tr('chooseSpecimen'):tr('chooseSize')}</label><select class="variantSelect" id="variant-${p.index}" onchange="updateProductCard(${p.index},this.value)" ${available(p)<=0?'disabled':''}>${options}</select><div class="price" id="price-${p.index}">${euro(initial.price||0)}</div><p class="status" id="status-${p.index}">${available(p)>0?tr('available'):tr('outOfStock')}</p><button class="add" id="add-${p.index}" ${available(p)<=0?'disabled':''} onclick="add(${p.index})">${tr('addToCart')}</button></div></article>`;
  }).join('') : `<p class="emptyCategory">${productLoadError ? tr('temporarilyUnavailable') : (searchTerm.trim()?`${tr('noCorals')} “${safe(searchTerm.trim())}”. ${language==='nl'?'Probeer een andere zoekopdracht.':'Try another search.'}`:`${activeCategory==='All'?'':safe(activeCategory)+' '}${tr('noCategory')}`)}</p>`;
  document.querySelectorAll('.categoryFilter').forEach(b=>b.classList.toggle('active',b.dataset.category===activeCategory));
}
function selectedItem(i) { const sel=document.querySelector(`#variant-${i}`); return products[i]?.items[Number(sel?.value||0)]; }
function updateProductCard(i,j) {
  const p=products[i],it=p?.items[Number(j)]; if(!it)return;
  const photo=document.querySelector(`#photo-${i}`);photo.src=(it.images?.[0]||it.image)||'assets/coral-mark.png';photo.dataset.item=String(Number(j));photo.style.objectFit=it.imageFit==='contain'?'contain':'cover';photo.style.objectPosition=it.imagePosition||'center';
  document.querySelector(`#price-${i}`).textContent=euro(it.price);
  const inCart=cartQuantity(p.id,it.id),stock=stockFor(p,it);
  document.querySelector(`#add-${i}`).disabled=stock<=inCart;
  document.querySelector(`#status-${i}`).textContent=stock<=0?tr('outOfStock'):stock<=inCart?tr('maxInCart'):tr('available');
}
document.querySelectorAll('.categoryFilter').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;renderProducts()}));
document.querySelector('#productSort')?.addEventListener('change',renderProducts);

(function setupSearch(){
  const button=document.querySelector('.search');
  const shop=document.querySelector('#shop');
  const filters=document.querySelector('.categoryFilters');
  if(!button||!shop||!filters)return;
  const panel=document.createElement('div');
  panel.className='shopSearch';
  panel.hidden=true;
  panel.innerHTML='<input type="search" id="coralSearchInput" placeholder="'+tr('searchPlaceholder')+'" aria-label="'+tr('search')+'"><button type="button" class="clearSearch" aria-label="'+tr('clearSearch')+'">×</button>';
  shop.insertBefore(panel,filters);
  const input=panel.querySelector('input');
  const clear=panel.querySelector('.clearSearch');
  button.setAttribute('aria-expanded','false');
  button.addEventListener('click',()=>{
    const opening=panel.hidden;
    panel.hidden=!opening;
    button.setAttribute('aria-expanded',String(opening));
    if(opening){input.focus();shop.scrollIntoView({behavior:'smooth',block:'start'});}
    else{searchTerm='';input.value='';renderProducts();}
  });
  input.addEventListener('input',()=>{
    searchTerm=input.value;
    renderProducts();
  });
  clear.addEventListener('click',()=>{
    input.value='';searchTerm='';renderProducts();input.focus();
  });
})();

function add(i) {
  const p=products[i],it=selectedItem(i); if(!p||!it)return;
  const key=`${p.id}:${it.id}`,stock=stockFor(p,it);
  if((cart[key]?.quantity||0)>=stock){updateProductCard(i,document.querySelector(`#variant-${i}`).value);return;}
  cart[key]={productId:p.id,itemId:it.id,name:p.name,label:it.label,price:Number(it.price),quantity:(cart[key]?.quantity||0)+1};
  renderCart();updateProductCard(i,document.querySelector(`#variant-${i}`).value);openCart();
}
function change(key,delta) {
  const line=cart[key];if(!line)return;
  const product=products.find(p=>p.id===line.productId),item=product?.items.find(it=>it.id===line.itemId);
  const next=line.quantity+delta;
  if(next<=0)delete cart[key];
  else if(item && next<=stockFor(product,item))line.quantity=next;
  renderCart();
  if(product){const index=products.indexOf(product),select=document.querySelector(`#variant-${index}`);if(select){select.value=String(Math.max(0,product.items.findIndex(it=>it.id===item?.id)));updateProductCard(index,select.value);}}
}
function renderCart() {
  const entries=Object.entries(cart),count=entries.reduce((s,[,x])=>s+x.quantity,0),total=entries.reduce((s,[,x])=>s+x.price*x.quantity,0);
  document.querySelector('#count').textContent=count;document.querySelector('#total').textContent=euro(total);document.querySelector('#cartSummary').textContent=`${count} ${tr('items')} · ${euro(total)}`;
  document.querySelector('#cartLines').innerHTML=entries.length?entries.map(([key,x])=>`<div class="cartLine"><div><b>${safe(x.name)} — ${safe(x.label)}</b><br><small>${euro(x.price)} ${tr('each')}</small></div><div class="qty"><button aria-label="${tr('removeOne')}" onclick="change('${safe(key)}',-1)">−</button>${x.quantity}<button aria-label="${tr('addOne')}" onclick="change('${safe(key)}',1)">+</button></div></div>`).join(''):`<p style="color:#aab4ca">${tr('emptyCart')}</p>`;
}
function openCart(){document.querySelector('#drawer').classList.add('open');document.querySelector('#shade').classList.add('open');}
function closeCart(){document.querySelector('#drawer').classList.remove('open');document.querySelector('#shade').classList.remove('open');}
function orderText(){
  const entries=Object.values(cart),lines=entries.map(x=>`${x.quantity} × ${x.name} (${x.label}) — ${euro(x.price*x.quantity)}`),total=entries.reduce((s,x)=>s+x.price*x.quantity,0);
  const name=document.querySelector('#customerName').value.trim();
  const email=document.querySelector('#customerEmail').value.trim();
  const phone=document.querySelector('#customerPhone').value.trim();
  const note=document.querySelector('#customerNote').value.trim();
  return language==='nl' ? `${tr('orderGreeting')}\n\n${tr('orderIntro')}\n${lines.join('\n')}\n\nTotaal: ${euro(total)}\n\n${tr('customerDetails')}\nNaam: ${name}\nE-mail: ${email||tr('notProvided')}\nTelefoon: ${phone||tr('notProvided')}\nBericht: ${note||tr('none')}\n\n${tr('pleaseConfirm')} ${tr('enquiryNote')}\n${tr('thankYou')}` : `${tr('orderGreeting')}\n\n${tr('orderIntro')}\n${lines.join('\n')}\n\nTotal: ${euro(total)}\n\n${tr('customerDetails')}\nName: ${name}\nE-mail: ${email||tr('notProvided')}\nPhone: ${phone||tr('notProvided')}\nMessage: ${note||tr('none')}\n\n${tr('pleaseConfirm')} ${tr('enquiryNote')}\n${tr('thankYou')}`;
}
function validateCustomer(){
  if(!Object.keys(cart).length){alert(tr('alertEmpty'));return false;}
  const name=document.querySelector('#customerName').value.trim();
  const email=document.querySelector('#customerEmail').value.trim();
  if(!name){alert(tr('enterName'));document.querySelector('#customerName').focus();return false;}
  if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert(tr('validEmail'));document.querySelector('#customerEmail').focus();return false;}
  return true;
}
async function verifyLatestStock(){
  const localPreview=location.protocol==='file:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';
  if(localPreview)return true;
  try{
    const response=await fetch('/api/products',{cache:'no-store'});
    if(!response.ok)throw Error('Could not verify current stock.');
    const latest=await response.json();
    for(const [key,line] of Object.entries(cart)){
      const product=latest.find(p=>p.id===line.productId),item=product?.items.find(i=>i.id===line.itemId),stock=item?Math.max(0,Number(item.stock)||0):0;
      if(!item||stock<line.quantity){
        products=latest;renderProducts();
        if(stock===0)delete cart[key];else line.quantity=stock;
        renderCart();
        alert(`${tr('stockChanged')} ${line.name} (${line.label}) ${tr('stockChangedEnd')}`);
        return false;
      }
    }
    products=latest;
    return true;
  }catch(error){alert(tr('stockCheckFailed'));return false;}
}
document.querySelector('#openCart').onclick=openCart;document.querySelector('#viewCart').onclick=openCart;
document.querySelector('#whatsappBar').onclick=()=>{openCart();if(Object.keys(cart).length)document.querySelector('#whatsapp').focus();};
document.querySelector('#closeCart').onclick=closeCart;document.querySelector('#shade').onclick=closeCart;
document.querySelector('#whatsapp').onclick=async()=>{if(!validateCustomer())return;if(!await verifyLatestStock())return;location.href='https://wa.me/32494370324?text='+encodeURIComponent(orderText());};
document.querySelector('#email').onclick=async()=>{if(!validateCustomer())return;if(!await verifyLatestStock())return;location.href='https://mail.google.com/mail/?view=cm&fs=1&to=thefragtory@gmail.com&su='+encodeURIComponent(language==='nl'?'Bestelaanvraag — The Fragtory':'Order enquiry — The Fragtory')+'&body='+encodeURIComponent(orderText());};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();document.querySelector('#photoViewer')?.classList.remove('open');}});
const contactMenu=document.querySelector('.contactMenu');
document.addEventListener('click',e=>{if(contactMenu?.open&&!contactMenu.contains(e.target))contactMenu.removeAttribute('open');});
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.language === 'nl' ? 'nl' : 'en';
  localStorage.setItem('fragtory-language', language);
  applyLanguage();
}));
applyLanguage();

(async()=>{try{const r=await fetch('/api/products',{cache:'no-store'});if(!r.ok)throw Error('Products API unavailable');const data=await r.json();products=Array.isArray(data)?data:[];}catch{const localPreview=location.protocol==='file:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';products=localPreview?fallbackProducts:[];productLoadError=!localPreview;}renderProducts();renderCart();})();

const properties = [
  {id:1,title:'Penthouse Horizon',type:'Penthouse',city:'Casablanca',district:'Anfa Place',price:8950000,area:310,beds:4,baths:3,featured:true,image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85'],description:'Un penthouse lumineux à l’architecture contemporaine, pensé pour profiter de la lumière et des grands volumes. Terrasse généreuse et finitions élégantes.'},
  {id:2,title:'Villa Jardin Secret',type:'Villa',city:'Marrakech',district:'Route de l’Ourika',price:7600000,area:520,beds:5,baths:5,featured:false,image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85','https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?w=1200&q=85'],description:'Une villa ouverte sur son jardin, entre lignes sobres et esprit méditerranéen. De beaux espaces pour recevoir en toute intimité.'},
  {id:3,title:'Appartement Atelier',type:'Appartement',city:'Casablanca',district:'Gauthier',price:2650000,area:145,beds:2,baths:2,featured:false,image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85','https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=85'],description:'Le charme d’un appartement urbain baigné de lumière, idéal pour conjuguer vie citadine et décoration épurée.'},
  {id:4,title:'Résidence Les Terrasses',type:'Penthouse',city:'Rabat',district:'Souissi',price:9900000,area:370,beds:4,baths:4,featured:true,image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85'],description:'Des lignes architecturales affirmées, de vastes terrasses et une atmosphère sereine pour un quotidien élégant.'},
  {id:5,title:'Villa Côté Parc',type:'Villa',city:'Casablanca',district:'Californie',price:6400000,area:440,beds:5,baths:4,featured:false,image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85','https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?w=1200&q=85'],description:'Une villa familiale généreuse, qui réunit confort, jardin arboré et belles prestations dans un quartier recherché.'},
  {id:6,title:'Loft Lumière',type:'Appartement',city:'Rabat',district:'Agdal',price:2350000,area:132,beds:2,baths:2,featured:false,image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85',gallery:['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85','https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&q=85'],description:'De grandes ouvertures, des matériaux naturels et un plan fluide : une adresse tournée vers la simplicité.'},
];
const grid=document.getElementById('propertyGrid');
const typeFilter=document.getElementById('typeFilter');
const cityFilter=document.getElementById('cityFilter');
const priceFilter=document.getElementById('priceFilter');
const favsToggle=document.getElementById('favsToggle');
const formatPrice=price=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(price)+' DH';
let favorites=[];
try{const saved=JSON.parse(localStorage.getItem('maison82-favorites'));if(Array.isArray(saved))favorites=saved.filter(id=>Number.isInteger(id));}catch{}
let onlyFavorites=false;
function saveFavorites(){localStorage.setItem('maison82-favorites',JSON.stringify(favorites));document.getElementById('favsCount').textContent=favorites.length;}
function render(){
  const filtered=properties.filter(p=>(typeFilter.value==='all'||p.type===typeFilter.value)&&(cityFilter.value==='all'||p.city===cityFilter.value)&&(priceFilter.value==='all'||p.price<=Number(priceFilter.value))&&(!onlyFavorites||favorites.includes(p.id)));
  grid.innerHTML=filtered.map(p=>`<article class="property-card"><div class="property-photo"><img src="${p.image}" alt="Intérieur de ${p.title}" loading="lazy"><span class="property-label">${p.type}</span><button class="favorite ${favorites.includes(p.id)?'is-favorite':''}" type="button" data-fav="${p.id}" aria-label="${favorites.includes(p.id)?'Retirer des favoris':'Ajouter aux favoris'}" aria-pressed="${favorites.includes(p.id)}">${favorites.includes(p.id)?'♥':'♡'}</button></div><div class="property-details"><div class="property-location">↗ ${p.district.toUpperCase()} · ${p.city.toUpperCase()}</div><h3>${p.title}</h3><div class="property-specs"><span>${p.area} M²</span><span>${p.beds} CH.</span><span>${p.baths} SDB</span></div><div class="property-bottom"><strong>${formatPrice(p.price)}</strong><button type="button" class="details-btn" data-open="${p.id}">Découvrir ↗</button></div></div></article>`).join('');
  document.getElementById('resultCount').textContent=`${filtered.length} propriété${filtered.length>1?'s':''} dans notre collection`;
  document.getElementById('emptyState').hidden=filtered.length!==0;
  grid.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openProperty(Number(btn.dataset.open))));
  grid.querySelectorAll('[data-fav]').forEach(btn=>btn.addEventListener('click',()=>{const id=Number(btn.dataset.fav);favorites=favorites.includes(id)?favorites.filter(v=>v!==id):[...favorites,id];saveFavorites();render();}));
}
[typeFilter,cityFilter,priceFilter].forEach(select=>select.addEventListener('change',render));
favsToggle.addEventListener('click',()=>{onlyFavorites=!onlyFavorites;favsToggle.classList.toggle('is-active',onlyFavorites);favsToggle.setAttribute('aria-pressed',String(onlyFavorites));render();});
const modal=document.getElementById('propertyModal');
function openProperty(id){const p=properties.find(p=>p.id===id);if(!p)return;
  document.getElementById('modalContent').innerHTML=`<div class="modal-image"><img src="${p.image}" alt="${p.title}"></div><div class="modal-body"><span class="overline">${p.type.toUpperCase()} · ${p.city.toUpperCase()}</span><h2>${p.title}</h2><p class="modal-price">${formatPrice(p.price)}</p><div class="modal-facts"><span>↗ ${p.area} m²</span><span>♧ ${p.beds} chambres</span><span>◇ ${p.baths} salles de bain</span></div><p>${p.description}</p><div class="modal-gallery">${p.gallery.map(url=>`<img loading="lazy" alt="Vue complémentaire ${p.title}" src="${url}">`).join('')}</div><a href="#contact" class="button button-dark modal-contact">Demander une visite ↗</a></div>`;
  modal.showModal();modal.querySelector('.modal-contact').addEventListener('click',()=>modal.close());
}
document.getElementById('modalClose').addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close();});
document.getElementById('menuToggle').addEventListener('click',()=>{const nav=document.getElementById('mainNav');const isOpen=nav.classList.toggle('open');document.getElementById('menuToggle').setAttribute('aria-expanded',String(isOpen));});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{document.getElementById('mainNav').classList.remove('open');document.getElementById('menuToggle').setAttribute('aria-expanded','false');}));
document.getElementById('contactForm').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;document.getElementById('formSuccess').hidden=false;form.reset();});
saveFavorites();render();

let imgs = [];
let idx = 0;
let prodActual = null;

document.addEventListener('DOMContentLoaded', async ()=>{
  const ci = +getParam('cat') || 0;
  const pi = +getParam('prod') || 0;
  const datos = await cargarDatos();
  const cat = datos[ci] || datos[0];
  const prod = cat.productos[pi] || cat.productos[0];
  prodActual = prod;

  const volver = document.getElementById('volverCategoria');
  if (volver) volver.href = linkCategoria(ci);

  document.getElementById('prodNombre').textContent = prod.nombre.toUpperCase();
  document.getElementById('prodDesc').textContent = prod.descripcion || '';

  const precioText = document.getElementById('precioText');
  precioText.textContent = precio(prod.precio);

  imgs = prod.imagenes && prod.imagenes.length ? prod.imagenes : ['img/placeholder.jpg'];
  const imgEl = document.getElementById('imgPrincipal');
  const prev = document.getElementById('prevImg');
  const next = document.getElementById('nextImg');
  const pagers = document.getElementById('pagers');

  function renderImg(){
    imgEl.src = imgs[idx];
    [...pagers.children].forEach((d, i)=> d.classList.toggle('active', i===idx));
  }

  pagers.innerHTML = '';
  imgs.forEach((_, i)=>{
    const d = document.createElement('div');
    d.className = 'dot' + (i===0?' active':'');
    d.onclick = ()=>{ idx=i; renderImg(); };
    pagers.appendChild(d);
  });

  prev.onclick = ()=>{ idx = (idx - 1 + imgs.length) % imgs.length; renderImg(); };
  next.onclick = ()=>{ idx = (idx + 1) % imgs.length; renderImg(); };
  renderImg();

  const cant = document.getElementById('cantidad');
  document.getElementById('menos').onclick = ()=>{ cant.value = Math.max(1, (+cant.value||1)-1); };
  document.getElementById('mas').onclick   = ()=>{ cant.value = (+cant.value||1)+1; };

  document.getElementById('agregarBtn').onclick = ()=>{
    const item = {
      nombre: prod.nombre,
      precio: prod.precio,
      cantidad: Math.max(1, parseInt(cant.value)||1),
      observacion: (document.getElementById('observaciones').value||'').trim()
    };
    addToCart(item);
    document.getElementById('agregarBtn').textContent = '¡Agregado!';
    setTimeout(()=>document.getElementById('agregarBtn').textContent='Agregar', 900);
  };
});

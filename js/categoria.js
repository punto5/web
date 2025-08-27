document.addEventListener('DOMContentLoaded', async ()=>{
  const ci = +getParam('cat') || 0;
  const datos = await cargarDatos();
  const cat = datos[ci] || datos[0];

  const titulo = document.getElementById('tituloCategoria');
  titulo.textContent = cat.categoria.toUpperCase();

  const list = document.getElementById('listaProductos');
  list.innerHTML = '';

  cat.productos.forEach((p, pi)=>{
    const a = document.createElement('a');
    a.className = 'prod-card';
    a.href = linkProducto(ci, pi);
    a.innerHTML = `
      <img class="thumb" src="${p.imagenes?.[0] || 'img/placeholder.jpg'}" alt="${p.nombre}">
      <div>
        <div class="p-title">${p.nombre.toUpperCase()}</div>
        <div class="p-price">${precio(p.precio)}</div>
      </div>
    `;
    list.appendChild(a);
  });

  const back = document.querySelector('.back-btn');
  if (back) back.href = './';
});

document.addEventListener('DOMContentLoaded', async ()=>{
  const datos = await cargarDatos();
  const cont = document.getElementById('categorias');

  datos.forEach((cat, ci)=>{
    const bg = (cat.imagen || (cat.productos?.[0]?.imagenes?.[0])) || 'img/placeholder.jpg';
    const card = document.createElement('a');
    card.className = 'cat-card';
    card.href = linkCategoria(ci);
    card.innerHTML = `
      <div class="bg" style="background-image:url('${bg}')"></div>
      <div class="label">${cat.categoria.toUpperCase()}</div>
    `;
    cont.appendChild(card);
  });
});

// ---- Carga de datos ----
async function cargarDatos() {
  const res = await fetch('productos.json');
  return res.json();
}

// ---- Helpers URL ----
function getParam(name){
  const url = new URL(location.href);
  return url.searchParams.get(name);
}

// ---- Formato moneda ----
const fmt = new Intl.NumberFormat('es-AR', { style:'currency', currency:'ARS', maximumFractionDigits:0 });
function precio(n){ return fmt.format(n); }

// ---- Carrito en localStorage ----
const CART_KEY = 'carritoPunto5';
const PAGO_KEY = 'metodoPagoPunto5';

function loadCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function loadPago(){ return localStorage.getItem(PAGO_KEY) || 'Efectivo'; }
function savePago(m){ localStorage.setItem(PAGO_KEY, m); }

// Render genérico del carrito + eventos Confirmar
async function renderCart(){
  const cont = document.getElementById('carrito');
  const metodo = document.getElementById('metodoPago');
  const btn = document.getElementById('enviarWhatsApp');
  if(!cont || !metodo || !btn) return;

  const cart = loadCart();
  cont.innerHTML = '';
  let total = 0;

  cart.forEach((it, i)=>{
    const row = document.createElement('div');
    const subt = it.precio * it.cantidad;
    total += subt;
    row.innerHTML = `
      <span>${it.nombre} x${it.cantidad} ${it.observacion ? `(Obs: ${it.observacion})` : ''}</span>
      <span>${precio(subt)}</span>
      <button class="rm" aria-label="Eliminar" data-i="${i}">✕</button>
    `;
    cont.appendChild(row);
  });

  const totalRow = document.createElement('div');
  totalRow.innerHTML = `<strong>Total</strong><strong>${precio(total)}</strong>`;
  cont.appendChild(totalRow);

  metodo.value = loadPago();
  metodo.onchange = () => savePago(metodo.value);

  // eliminar item
  cont.addEventListener('click', (e)=>{
    const btn = e.target.closest('.rm');
    if(!btn) return;
    const i = +btn.dataset.i;
    const c = loadCart(); 
    if(c[i]) c.splice(i,1); 
    saveCart(c); 
    renderCart();
  });

  // confirmar
  btn.onclick = ()=>{
    const url = generarWhatsAppUrl();
    if(url !== '#') window.open(url, '_blank');
  };
}

// Construir mensaje + URL de WhatsApp
function generarWhatsAppUrl(){
  const cart = loadCart();
  if(cart.length===0) return '#';
  const metodo = loadPago() || 'Efectivo';
  let msg = 'Hola, quiero hacer un pedido:\n';
  let total = 0;
  cart.forEach(it=>{
    const subt = it.precio * it.cantidad;
    total += subt;
    msg += `- ${it.nombre} x${it.cantidad} ${precio(subt)}`;
    if(it.observacion) msg += ` (Obs: ${it.observacion})`;
    msg += '\n';
  });
  msg += `Total: ${precio(total)}\nMétodo de pago: ${metodo}\nDirección: ______`;
  return `https://wa.me/543546565940?text=${encodeURIComponent(msg)}`;
}

// Agregar al carrito
function addToCart({ nombre, precio, cantidad, observacion }){
  const cart = loadCart();
  cart.push({ nombre, precio, cantidad, observacion });
  saveCart(cart);
  renderCart();
}

// Util para navegar con índices (cat, prod)
function linkCategoria(catIndex){ return `categoria.html?cat=${catIndex}`; }
function linkProducto(catIndex, prodIndex){ return `producto.html?cat=${catIndex}&prod=${prodIndex}`; }

// Llamar siempre que cargue una página con carrito:
document.addEventListener('DOMContentLoaded', renderCart);

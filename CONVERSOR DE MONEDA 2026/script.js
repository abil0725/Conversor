const MONEDAS = {
  USD: { nombre: 'Dólar estadounidense', pais: 'Estados Unidos', emoji: '🇺🇸' },
  EUR: { nombre: 'Euro', pais: 'Unión Europea', emoji: '🇪🇺' },
  JPY: { nombre: 'Yen japonés', pais: 'Japón', emoji: '🇯🇵' },
  GBP: { nombre: 'Libra esterlina', pais: 'Reino Unido', emoji: '🇬🇧' },
  ARS: { nombre: 'Peso argentino', pais: 'Argentina', emoji: '🇦🇷' },
  MXN: { nombre: 'Peso mexicano', pais: 'México', emoji: '🇲🇽' },
  BRL: { nombre: 'Real brasileño', pais: 'Brasil', emoji: '🇧🇷' },
  COP: { nombre: 'Peso colombiano', pais: 'Colombia', emoji: '🇨🇴' },
  PEN: { nombre: 'Sol peruano', pais: 'Perú', emoji: '🇵🇪' },
  CLP: { nombre: 'Peso chileno', pais: 'Chile', emoji: '🇨🇱' },
  USDT: { nombre: 'Tether (stablecoin)', pais: 'Cripto / Mundial', emoji: '₿' },
};

const DATOS_DIDACTICOS = {
  USD: 'Es la moneda de reserva más importante del mundo. La mayoría del comercio internacional se hace en dólares.',
  EUR: 'Es usado por 20 países de la Unión Europea. Es la segunda moneda más reservada del mundo.',
  JPY: 'El yen es conocido por ser una moneda de refugio en tiempos de crisis económica global.',
  GBP: 'Una de las monedas más antiguas aún en circulación; su símbolo £ viene de la letra L de "libra".',
  ARS: 'El peso argentino ha pasado por varias ediciones y cambios de nombre a lo largo de su historia.',
  MXN: 'El peso mexicano es una de las monedas más negociadas de América Latina.',
  BRL: 'El real brasileño fue creado en 1994 para estabilizar la economía tras años de alta inflación.',
  COP: 'Colombia emite monedas y billetes con imágenes de su biodiversidad y personajes históricos.',
  PEN: 'El sol peruano lleva el nombre del astro y es una de las monedas más estables de la región.',
  CLP: 'El peso chileno es uno de los referentes económicos de Sudamérica por su estabilidad relativa.',
  USDT: 'Es una stablecoin: una criptomoneda cuyo valor está vinculado al dólar estadounidense.',
};

let historial = [];

async function cargarMonedas() {
  const origen = document.getElementById('origen');
  const destino = document.getElementById('destino');

  for (const codigo in MONEDAS) {
    const m = MONEDAS[codigo];
    const opcion = document.createElement('option');
    opcion.value = codigo;
    opcion.textContent = `${m.emoji} ${codigo} - ${m.nombre}`;
    origen.appendChild(opcion.cloneNode(true));
    destino.appendChild(opcion);
  }

  origen.value = 'USD';
  destino.value = 'EUR';
}

async function convertir() {
  const cantidad = parseFloat(document.getElementById('cantidad').value);
  const origen = document.getElementById('origen').value;
  const destino = document.getElementById('destino').value;

  if (!cantidad || cantidad <= 0) {
    alert('Ingresa una cantidad válida');
    return;
  }

  try {
    // API gratuita y sin clave de API
    const url = `https://api.frankfurter.app/latest?from=${origen}&to=${destino}`;
    const respuesta = await fetch(url);

    if (!respuesta.ok) throw new Error('No se pudo obtener la tasa');

    const datos = await respuesta.json();
    const tasa = datos.rates[destino];
    const resultado = cantidad * tasa;

    document.getElementById('valorResultado').textContent = resultado.toFixed(2);
    document.getElementById('monedaResultado').textContent = destino;

    agregarHistorial(cantidad, origen, resultado, destino);
    mostrarDatoCurioso(origen);
  } catch (error) {
    alert('Error al convertir. Intenta de nuevo.');
    console.error(error);
  }
}

function agregarHistorial(cantidad, origen, resultado, destino) {
  const item = {
    fecha: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
    texto: `${cantidad} ${origen} = ${resultado.toFixed(2)} ${destino}`
  };
  historial.unshift(item);
  if (historial.length > 5) historial.pop();

  const lista = document.getElementById('listaHistorial');
  lista.innerHTML = historial.map(h => `<li>${h.fecha} — ${h.texto}</li>`).join('');
}

function mostrarDatoCurioso(codigo) {
  const dato = DATOS_DIDACTICOS[codigo] || 'Selecciona una moneda.';
  document.getElementById('datoCurioso').textContent = dato;
}

function swapMonedas() {
  const origen = document.getElementById('origen');
  const destino = document.getElementById('destino');
  const temp = origen.value;
  origen.value = destino.value;
  destino.value = temp;
}

function voltarFrente() {
  document.querySelector('.card').classList.remove('flipped');
}

// Voltear tarjeta al hacer clic (opcional, didáctico)
document.querySelector('.card-front').addEventListener('click', () => {
  document.querySelector('.card').classList.toggle('flipped');
});

cargarMonedas();
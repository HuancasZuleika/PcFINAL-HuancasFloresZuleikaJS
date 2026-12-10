import axios from 'axios';

// La API es pública: no necesitamos backend propio (Express).
const URL_UNIVERSIDADES = '/universidades/search?country=Peru';

// Valida que la respuesta sea un arreglo de universidades.
function validarDatos(datos) {
  if (!Array.isArray(datos)) {
    throw new Error('La API no devolvió una lista válida de universidades.');
  }
  return datos;
}

export async function obtenerUniversidadesAxios() {
  const respuesta = await axios.get(URL_UNIVERSIDADES, { timeout: 12000 });
  // En Axios el JSON está en respuesta.data.
  return validarDatos(respuesta.data);
}

export async function obtenerUniversidadesFetch() {
  const respuesta = await fetch(URL_UNIVERSIDADES);
  // Fetch requiere comprobar manualmente la respuesta HTTP.
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  return validarDatos(datos);
}
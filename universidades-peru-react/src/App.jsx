import { useEffect, useState } from 'react';
import {
  obtenerUniversidadesAxios,
  obtenerUniversidadesFetch,
} from './services/universidadesApi';
import './App.css';

// Normaliza cada universidad a un objeto simple para la vista.
function transformarUniversidades(lista) {
  return lista.map((u, indice) => ({
    // key estable: usamos el nombre + índice porque la API no siempre trae id único.
    id: `${indice}-${u.name}`,
    nombre: u.name,
    pais: u.country,
    dominio: u.domains?.[0] ?? 'sin dominio',
    web: u.web_pages?.[0] ?? '',
  }));
}

export default function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cliente, setCliente] = useState('axios');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargarUniversidades(metodo = 'axios') {
    setCargando(true);
    setError('');
    try {
      const lista =
        metodo === 'fetch'
          ? await obtenerUniversidadesFetch()
          : await obtenerUniversidadesAxios();
      setUniversidades(transformarUniversidades(lista));
    } catch (problema) {
      setUniversidades([]);
      setError(`No pudimos consultar la API. ${problema.message}`);
    } finally {
      setCargando(false);
    }
  }

  // Carga inicial: [] evita consultas en cada renderizado.
  useEffect(() => {
    cargarUniversidades('axios');
  }, []);

  // Filtro local: NO consulta la API por cada tecla.
  const universidadesFiltradas = universidades.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <div className="pagina">
      <header className="cabecera">
        <div className="contenido cabecera-interior">
          <span className="logo-texto">Universidades Perú</span>
          <span className="marca">Laboratorio React · API pública</span>
        </div>
      </header>

      <main className="contenido">
        <section className="presentacion">
          <p className="eyebrow">EXPLORADOR DE UNIVERSIDADES</p>
          <h1>Consulta universidades del Perú</h1>
          <p>
            Los datos llegan desde Hipolabs. Busca por nombre y actualiza la
            lista sin recargar la página.
          </p>
        </section>

        <section className="herramientas" aria-label="Herramientas de consulta">
          <label className="campo">
            <span>Buscar por nombre</span>
            <input
              type="search"
              placeholder="Ejemplo: Católica, San Marcos, Lima..."
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </label>

          <label className="campo selector">
            <span>Cliente HTTP</span>
            <select
              value={cliente}
              onChange={(evento) => setCliente(evento.target.value)}
            >
              <option value="axios">Axios</option>
              <option value="fetch">Fetch API</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => cargarUniversidades(cliente)}
            disabled={cargando}
          >
            {cargando ? 'Consultando...' : '⟳ Recargar datos'}
          </button>
        </section>

        <section className="resultados" aria-live="polite">
          <div className="resumen">
            <h2>Universidades disponibles</h2>
            <span>
              {universidadesFiltradas.length} de {universidades.length} resultados
            </span>
          </div>

          {cargando ? (
            <p className="mensaje">Cargando universidades desde la API...</p>
          ) : error ? (
            <div className="mensaje error" role="alert">
              {error}
            </div>
          ) : universidadesFiltradas.length === 0 ? (
            <p className="mensaje">
              No hay universidades que coincidan con "{busqueda}". Prueba otra
              palabra o recarga.
            </p>
          ) : (
            <ul className="lista">
              {universidadesFiltradas.map((uni) => (
                <li className="tarjeta" key={uni.id}>
                  <div className="tarjeta-contenido">
                    <span className="etiqueta">UNIVERSIDAD</span>
                    <h3>{uni.nombre}</h3>
                    <p className="detalle">
                      <strong>País:</strong> {uni.pais}
                    </p>
                    <p className="detalle">
                      <strong>Dominio:</strong> {uni.dominio}
                    </p>
                    {uni.web && (
                      <a href={uni.web} target="_blank" rel="noreferrer">
                        Visitar sitio web ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="pie">
        Ejercicio de aprendizaje · React + Vite + Hipolabs Universities API
      </footer>
    </div>
  );
}
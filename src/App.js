import CarreraCard from "./components/CarreraCard";
import { useEffect, useState } from "react";

function App() {
  const [carreras, setCarrera] = useState([]);
  const [pokemons, setPokemons] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);
  const [loadingPokedex, setLoadingPokedex] = useState(true);


  useEffect(() => {
    const fetchCarreras = async () => {
      try {
        const res = await fetch("./carreras.json");
        const data = await res.json();
        setCarrera(data);
      } catch (error) {
        console.log("Error cargando carreras", error);
      } finally {
        setLoadingCarreras(false);
      }
    };

    fetchCarreras();
  }, []);


  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("./pokedex.json");
        const data = await res.json();
        setPokemons(data);
      } catch (error) {
        console.log("Error cargando pokedex", error);
      } finally {
        setLoadingPokedex(false);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Carreras del Perú
      </h2>

      {loadingCarreras ? (
        <p className="text-center">Cargando carreras...</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {carreras.map((carrera) => (
            <CarreraCard key={carrera.id} carrera={carrera} />
          ))}
        </div>
      )}

   
      <h2 className="text-3xl font-bold text-center text-purple-700 mt-16 mb-8">
        Pokédex
      </h2>

      {loadingPokedex ? (
        <p className="text-center">Cargando Pokédex...</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {pokemons.map((pokemon) => (
            <div
              key={pokemon.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 w-72 border-2 border-gray-300"
            >
              
              <img
                src={pokemon.gif || "https://via.placeholder.com/300"}
                alt={pokemon.nombre}
                className="w-full h-40 object-cover"
              />

              {/* INFO */}
              <div className="p-4 space-y-2">

                <h3 className="text-lg font-bold text-gray-800">
                  {pokemon.nombre}
                </h3>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Tipo:</span> {pokemon.tipo}
                </p>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Rareza:</span> {pokemon.rareza}
                </p>

                <p className="text-sm text-gray-600">
                  Nivel: {pokemon.nivel}
                </p>

                <p className="text-sm text-gray-600">
                  HP: {pokemon.vida}
                </p>

                <p className="text-sm text-gray-600">
                  Ataque: {pokemon.ataque}
                </p>

                <p className="text-sm text-gray-600">
                  Defensa: {pokemon.defensa}
                </p>

              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;
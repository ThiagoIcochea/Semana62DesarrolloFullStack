function PokedexCard({ pokemon }) {
    return (
  
<div
  key={pokemon.id}
  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 w-72 flex flex-col border-2 border-gray-300"
>

<div className="h-56 w-full bg-gradient-to-b from-gray-100 to-gray-200 p-3">
  
 
  <div className="h-full w-full flex items-center justify-center overflow-hidden rounded-lg bg-white">
    
    <img
      src={pokemon.gif || "https://via.placeholder.com/300"}
      alt={pokemon.nombre}
      className="h-full w-full object-contain"
    />

  </div>

</div>

  <div className="p-4 space-y-2 flex-1">

    <h3 className="text-lg font-bold text-gray-800 text-center">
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
    );
  }
  
  export default PokedexCard;
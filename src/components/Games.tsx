import React, { useState } from 'react';
import { Users, Play, Trophy, Clock, Star } from 'lucide-react';
import { Game } from '../types';

const mockGames: Game[] = [
  {
    id: '1',
    name: 'Preguntados Party',
    description: 'Responde preguntas con tus amigos en tiempo real',
    thumbnail: 'https://images.pexels.com/photos/4792380/pexels-photo-4792380.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 156,
    maxPlayers: 8,
    type: 'quiz'
  },
  {
    id: '2',
    name: 'Karaoke Battle',
    description: 'Canta tus canciones favoritas y compite',
    thumbnail: 'https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 89,
    maxPlayers: 4,
    type: 'party'
  },
  {
    id: '3',
    name: 'Dibujo Rápido',
    description: 'Adivina los dibujos antes que los demás',
    thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 234,
    maxPlayers: 12,
    type: 'casual'
  },
  {
    id: '4',
    name: 'Verdad o Reto',
    description: 'El clásico juego para conocer mejor a tus amigos',
    thumbnail: 'https://images.pexels.com/photos/1111368/pexels-photo-1111368.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 67,
    maxPlayers: 6,
    type: 'party'
  },
  {
    id: '5',
    name: 'Mini Carreras',
    description: 'Compite en carreras rápidas y divertidas',
    thumbnail: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 445,
    maxPlayers: 16,
    type: 'multiplayer'
  },
  {
    id: '6',
    name: 'Memoria Musical',
    description: 'Recuerda las secuencias musicales',
    thumbnail: 'https://images.pexels.com/photos/210764/pexels-photo-210764.jpeg?auto=compress&cs=tinysrgb&w=800',
    players: 78,
    maxPlayers: 4,
    type: 'casual'
  }
];

const Games: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const categories = [
    { id: 'all', name: 'Todos', icon: '🎮' },
    { id: 'party', name: 'Fiesta', icon: '🎉' },
    { id: 'quiz', name: 'Preguntas', icon: '🧠' },
    { id: 'casual', name: 'Casual', icon: '😄' },
    { id: 'multiplayer', name: 'Multijugador', icon: '👥' }
  ];

  const filteredGames = selectedCategory === 'all' 
    ? mockGames 
    : mockGames.filter(game => game.type === selectedCategory);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'party': return 'bg-pink-500';
      case 'quiz': return 'bg-blue-500';
      case 'casual': return 'bg-green-500';
      case 'multiplayer': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const joinGame = (game: Game) => {
    setSelectedGame(game);
    // Aquí se uniría al juego
  };

  if (selectedGame) {
    return (
      <div className="p-4">
        <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-6 text-white mb-6">
          <button
            onClick={() => setSelectedGame(null)}
            className="mb-4 text-gray-300 hover:text-white"
          >
            ← Volver a juegos
          </button>
          
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">{selectedGame.name}</h2>
            <p className="text-gray-300 mb-6">{selectedGame.description}</p>
            
            <div className="flex items-center justify-center space-x-6 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{selectedGame.players}</div>
                <div className="text-sm text-gray-300">Jugadores activos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{selectedGame.maxPlayers}</div>
                <div className="text-sm text-gray-300">Máximo por sala</div>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl hover:scale-105 transition-transform">
                <Play className="inline-block w-5 h-5 mr-2" />
                Jugar Ahora
              </button>
              
              <button className="w-full bg-white/10 text-white font-semibold py-3 px-6 rounded-xl hover:bg-white/20 transition-colors">
                Crear Sala Privada
              </button>
            </div>
          </div>
        </div>

        {/* Salas activas */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Salas Activas</h3>
          
          {[1, 2, 3].map((room) => (
            <div key={room} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-semibold">Sala #{room}</h4>
                  <p className="text-gray-400 text-sm">{Math.floor(Math.random() * 6) + 2}/8 jugadores</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <Star className="w-4 h-4" />
                    <span className="text-sm">4.8</span>
                  </div>
                  <button className="bg-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-600 transition-colors">
                    Unirse
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Juegos de Fiesta</h2>
        <p className="text-gray-400">Diviértete y conoce nuevos amigos</p>
      </div>

      {/* Categorías */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === category.id
                ? 'bg-pink-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span>{category.icon}</span>
            <span className="font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Juegos destacados */}
      <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-6 border border-pink-500/30">
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl font-bold text-white">Más Populares</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {filteredGames.slice(0, 2).map((game) => (
            <div
              key={game.id}
              onClick={() => joinGame(game)}
              className="bg-gray-800/50 rounded-xl p-4 cursor-pointer hover:bg-gray-700/50 transition-colors"
            >
              <div className="aspect-square mb-3 rounded-lg overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-white font-semibold text-sm mb-1">{game.name}</h4>
              <div className="flex items-center space-x-1 text-gray-400 text-xs">
                <Users className="w-3 h-3" />
                <span>{game.players}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lista de juegos */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Todos los Juegos</h3>
        
        {filteredGames.map((game) => (
          <div
            key={game.id}
            onClick={() => joinGame(game)}
            className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="text-white font-semibold truncate">{game.name}</h4>
                  <span className={`${getTypeColor(game.type)} text-white text-xs px-2 py-1 rounded-full`}>
                    {game.type}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-2 truncate">{game.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-300">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{game.players} jugando</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>5-15 min</span>
                  </div>
                </div>
              </div>

              <Play className="w-6 h-6 text-pink-400 flex-shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Games;
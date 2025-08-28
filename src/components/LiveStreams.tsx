import React, { useState } from 'react';
import { Play, Users, Heart, Gift, MessageCircle, Eye } from 'lucide-react';
import { LiveStream, ChatMessage } from '../types';

const mockStreams: LiveStream[] = [
  {
    id: '1',
    title: '🎮 Jugando con viewers - ¡Únete!',
    streamer: {
      id: '1',
      name: 'GamerQueen',
      email: '',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 25,
      vipLevel: 5,
      diamonds: 0,
      coins: 0,
      nobilityRank: 'Royal',
      followers: 15000,
      following: 500,
      badges: []
    },
    thumbnail: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800',
    viewers: 2847,
    isLive: true,
    category: 'Gaming',
    tags: ['Multiplayer', 'Chat Activo']
  },
  {
    id: '2',
    title: '💃 Bailando y charlando contigo',
    streamer: {
      id: '2',
      name: 'DanceVibes',
      email: '',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 18,
      vipLevel: 3,
      diamonds: 0,
      coins: 0,
      nobilityRank: 'Noble',
      followers: 8500,
      following: 300,
      badges: []
    },
    thumbnail: 'https://images.pexels.com/photos/976866/pexels-photo-976866.jpeg?auto=compress&cs=tinysrgb&w=800',
    viewers: 1256,
    isLive: true,
    category: 'Music',
    tags: ['Baile', 'Música']
  },
  {
    id: '3',
    title: '🍳 Cocinando recetas fáciles',
    streamer: {
      id: '3',
      name: 'ChefLife',
      email: '',
      avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 22,
      vipLevel: 4,
      diamonds: 0,
      coins: 0,
      nobilityRank: 'Duke',
      followers: 12000,
      following: 200,
      badges: []
    },
    thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    viewers: 892,
    isLive: true,
    category: 'Lifestyle',
    tags: ['Cocina', 'Tutorial']
  }
];

const LiveStreams: React.FC = () => {
  const [selectedStream, setSelectedStream] = useState<LiveStream | null>(null);
  const [chatMessage, setChatMessage] = useState('');

  const mockChatMessages: ChatMessage[] = [
    {
      id: '1',
      user: mockStreams[0].streamer,
      message: '¡Hola a todos! ¿Cómo están?',
      timestamp: new Date(),
      type: 'text'
    },
    {
      id: '2',
      user: {
        id: '4',
        name: 'Viewer123',
        email: '',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
        level: 5,
        vipLevel: 0,
        diamonds: 0,
        coins: 0,
        nobilityRank: 'Citizen',
        followers: 0,
        following: 0,
        badges: []
      },
      message: '¡Excelente stream! 🔥',
      timestamp: new Date(),
      type: 'text'
    }
  ];

  if (selectedStream) {
    return (
      <div className="flex flex-col h-full">
        {/* Stream Player */}
        <div className="relative aspect-video bg-black">
          <img
            src={selectedStream.thumbnail}
            alt={selectedStream.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <Play className="w-16 h-16 text-white opacity-80" />
          </div>
          
          <div className="absolute top-4 left-4 flex items-center space-x-2">
            <div className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold animate-pulse">
              EN VIVO
            </div>
            <div className="bg-black/50 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{selectedStream.viewers.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={() => setSelectedStream(null)}
            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Stream Info */}
        <div className="p-4 bg-gray-900">
          <div className="flex items-center space-x-3 mb-2">
            <img
              src={selectedStream.streamer.avatar}
              alt={selectedStream.streamer.name}
              className="w-10 h-10 rounded-full border-2 border-pink-400"
            />
            <div>
              <h3 className="text-white font-semibold">{selectedStream.streamer.name}</h3>
              <p className="text-gray-400 text-sm">{selectedStream.streamer.followers.toLocaleString()} seguidores</p>
            </div>
            <button className="ml-auto bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-pink-600 transition-colors">
              Seguir
            </button>
          </div>
          <h2 className="text-white font-bold mb-2">{selectedStream.title}</h2>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-red-400 hover:text-red-300">
              <Heart className="w-5 h-5" />
              <span>Me gusta</span>
            </button>
            <button className="flex items-center space-x-1 text-yellow-400 hover:text-yellow-300">
              <Gift className="w-5 h-5" />
              <span>Regalo</span>
            </button>
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col bg-gray-800">
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            {mockChatMessages.map((msg) => (
              <div key={msg.id} className="flex space-x-2">
                <img
                  src={msg.user.avatar}
                  alt={msg.user.name}
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-pink-400 font-semibold text-sm">{msg.user.name}</span>
                    <span className="text-gray-500 text-xs">Nivel {msg.user.level}</span>
                  </div>
                  <p className="text-white text-sm">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Escribe un mensaje..."
                className="flex-1 bg-gray-700 text-white rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <button className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Transmisiones en Vivo</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-red-400 text-sm font-medium">EN VIVO</span>
        </div>
      </div>

      <div className="grid gap-4">
        {mockStreams.map((stream) => (
          <div
            key={stream.id}
            onClick={() => setSelectedStream(stream)}
            className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <div className="relative aspect-video">
              <img
                src={stream.thumbnail}
                alt={stream.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                EN VIVO
              </div>
              
              <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{stream.viewers.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-start space-x-3">
                <img
                  src={stream.streamer.avatar}
                  alt={stream.streamer.name}
                  className="w-12 h-12 rounded-full border-2 border-pink-400 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold mb-1 truncate">{stream.title}</h3>
                  <p className="text-gray-400 text-sm mb-2">{stream.streamer.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {stream.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveStreams;
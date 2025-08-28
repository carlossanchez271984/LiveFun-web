import React, { useState } from 'react';
import { Search, MoreVertical, Phone, Video, Send, Smile, Image, Mic } from 'lucide-react';
import { User, ChatMessage } from '../types';

const mockContacts: User[] = [
  {
    id: '1',
    name: 'María González',
    email: '',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    level: 12,
    vipLevel: 2,
    diamonds: 0,
    coins: 0,
    nobilityRank: 'Noble',
    followers: 0,
    following: 0,
    badges: []
  },
  {
    id: '2',
    name: 'Carlos Rivera',
    email: '',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    level: 18,
    vipLevel: 3,
    diamonds: 0,
    coins: 0,
    nobilityRank: 'Duke',
    followers: 0,
    following: 0,
    badges: []
  },
  {
    id: '3',
    name: 'Ana Martín',
    email: '',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    level: 25,
    vipLevel: 5,
    diamonds: 0,
    coins: 0,
    nobilityRank: 'Royal',
    followers: 0,
    following: 0,
    badges: []
  }
];

const Chat: React.FC = () => {
  const [selectedContact, setSelectedContact] = useState<User | null>(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const mockMessages: ChatMessage[] = [
    {
      id: '1',
      user: mockContacts[0],
      message: '¡Hola! ¿Cómo estás?',
      timestamp: new Date(Date.now() - 3600000),
      type: 'text'
    },
    {
      id: '2',
      user: {
        id: 'me',
        name: 'Tú',
        email: '',
        avatar: '',
        level: 0,
        vipLevel: 0,
        diamonds: 0,
        coins: 0,
        nobilityRank: '',
        followers: 0,
        following: 0,
        badges: []
      },
      message: '¡Muy bien! ¿Viste la nueva actualización?',
      timestamp: new Date(Date.now() - 3000000),
      type: 'text'
    },
    {
      id: '3',
      user: mockContacts[0],
      message: 'Sí, me encanta el nuevo sistema de regalos 🎁',
      timestamp: new Date(Date.now() - 1800000),
      type: 'text'
    }
  ];

  const filteredContacts = mockContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendMessage = () => {
    if (message.trim()) {
      // Aquí se enviaría el mensaje
      setMessage('');
    }
  };

  if (selectedContact) {
    return (
      <div className="flex flex-col h-full">
        {/* Chat Header */}
        <div className="bg-gray-800 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSelectedContact(null)}
              className="text-gray-400 hover:text-white"
            >
              ←
            </button>
            <img
              src={selectedContact.avatar}
              alt={selectedContact.name}
              className="w-10 h-10 rounded-full border-2 border-pink-400"
            />
            <div className="flex-1">
              <h3 className="text-white font-semibold">{selectedContact.name}</h3>
              <p className="text-green-400 text-sm">En línea</p>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-gray-900">
          {mockMessages.map((msg) => {
            const isMe = msg.user.id === 'me';
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-end space-x-2 max-w-xs ${isMe ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  {!isMe && (
                    <img
                      src={msg.user.avatar}
                      alt={msg.user.name}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                  )}
                  <div className={`p-3 rounded-2xl ${
                    isMe 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' 
                      : 'bg-gray-800 text-white'
                  }`}>
                    <p className="text-sm">{msg.message}</p>
                    <p className={`text-xs mt-1 ${isMe ? 'text-pink-100' : 'text-gray-400'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input */}
        <div className="p-4 bg-gray-800 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-white">
              <Image className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white">
              <Smile className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-gray-700 text-white rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button className="p-2 text-gray-400 hover:text-white">
              <Mic className="w-5 h-5" />
            </button>
            <button
              onClick={sendMessage}
              className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Mensajes</h2>
        <button className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors">
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar conversaciones..."
          className="w-full bg-gray-800 text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Recent Chats */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white mb-3">Conversaciones Recientes</h3>
        
        {filteredContacts.map((contact) => (
          <div
            key={contact.id}
            onClick={() => setSelectedContact(contact)}
            className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="w-12 h-12 rounded-full border-2 border-pink-400"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h4 className="text-white font-semibold truncate">{contact.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    contact.nobilityRank === 'Royal' ? 'bg-purple-500 text-white' :
                    contact.nobilityRank === 'Duke' ? 'bg-blue-500 text-white' :
                    'bg-gray-600 text-gray-300'
                  }`}>
                    {contact.nobilityRank}
                  </span>
                </div>
                <p className="text-gray-400 text-sm truncate">Último mensaje...</p>
              </div>
              
              <div className="text-right">
                <p className="text-gray-500 text-xs">12:34</p>
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-1"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
        <h3 className="text-white font-semibold mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gray-800 text-white p-3 rounded-xl hover:bg-gray-700 transition-colors">
            <Video className="w-6 h-6 mx-auto mb-2 text-blue-400" />
            <span className="text-sm">Videollamada</span>
          </button>
          <button className="bg-gray-800 text-white p-3 rounded-xl hover:bg-gray-700 transition-colors">
            <Mic className="w-6 h-6 mx-auto mb-2 text-green-400" />
            <span className="text-sm">Audio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
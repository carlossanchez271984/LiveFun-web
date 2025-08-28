import React, { useState } from 'react';
import { LogIn, Users, Gamepad2, Video, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Logo from './Logo';
import BackgroundElements from './BackgroundElements';
import AnimatedButton from './AnimatedButton';

const LoginScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async (provider: 'google' | 'facebook') => {
    setIsLoading(true);
    try {
      await login(provider);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      <BackgroundElements />
      
      <div className="relative z-10 max-w-md w-full">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
          {/* Animated Border */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-20 animate-pulse"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-6">
                <Logo size="xl" />
              </div>
              
              <h1 className="text-4xl font-bold text-white mb-3">
                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  LiveParty
                </span>
              </h1>
              <p className="text-gray-300 text-lg mb-2">Transmisiones, juegos y diversión</p>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>Únete a la fiesta ahora</span>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 text-white/90 p-3 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="p-2 bg-pink-500/20 rounded-lg">
                  <Video className="w-5 h-5 text-pink-400" />
                </div>
                <span className="font-medium">Transmisiones en vivo interactivas</span>
              </div>
              <div className="flex items-center space-x-3 text-white/90 p-3 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Gamepad2 className="w-5 h-5 text-purple-400" />
                </div>
                <span className="font-medium">Juegos de fiesta multijugador</span>
              </div>
              <div className="flex items-center space-x-3 text-white/90 p-3 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <span className="font-medium">Conoce nuevos amigos</span>
              </div>
            </div>

            {/* Login Buttons */}
            <div className="space-y-4">
              <AnimatedButton
                onClick={() => handleLogin('google')}
                disabled={isLoading}
                className="w-full bg-white text-gray-800 hover:bg-gray-100"
                loading={isLoading}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>{isLoading ? 'Conectando...' : 'Continuar con Google'}</span>
              </AnimatedButton>

              <AnimatedButton
                onClick={() => handleLogin('facebook')}
                disabled={isLoading}
                variant="primary"
                className="w-full bg-blue-600 hover:bg-blue-700"
                loading={isLoading}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>{isLoading ? 'Conectando...' : 'Continuar con Facebook'}</span>
              </AnimatedButton>
            </div>

            <p className="text-xs text-gray-400 text-center mt-6 leading-relaxed">
              Al continuar, aceptas nuestros términos de servicio y política de privacidad
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="text-xl font-bold text-white">10K+</div>
            <div className="text-xs text-gray-400">Usuarios activos</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="text-xl font-bold text-white">500+</div>
            <div className="text-xs text-gray-400">Streams diarios</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
            <div className="text-xl font-bold text-white">50+</div>
            <div className="text-xs text-gray-400">Juegos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
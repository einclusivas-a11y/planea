import React, { useState } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../data';
import { Shield, Eye, EyeOff, Lock, User as UserIcon, Terminal, Power } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [selectedUser, setSelectedUser] = useState<User>(MOCK_USERS[0]);
  const [emailInput, setEmailInput] = useState(MOCK_USERS[0].email);
  const [password, setPassword] = useState('**********');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authStep, setAuthStep] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleProfileSelect = (user: User) => {
    setSelectedUser(user);
    setEmailInput(user.email);
    if (user.role === 'admin') {
      setPassword('root_cluster_1020');
    } else {
      setPassword('********');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthStep('ESTABLECIENDO HANDSHAKE...');

    setTimeout(() => {
      setAuthStep('VERIFICANDO FIRMA DIGITAL...');
      setTimeout(() => {
        setAuthStep('AUTENTICACIÓN EXITOSA. ACCEDIENDO...');
        setTimeout(() => {
          onLoginSuccess(selectedUser);
          setIsAuthenticating(false);
        }, 800);
      }, 700);
    }, 600);
  };

  return (
    <div className="relative min-h-screen bg-cyber-bg flex items-center justify-center p-4 cyber-grid-bg overflow-hidden font-sans">
      {/* Neo-Grid moving background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(157,0,255,0.15),transparent)] pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-cyan-glow/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-pink-glow/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full max-w-md" id="login-container">
        
        {/* Futuristic Top Headers */}
        <div className="flex items-center justify-between mb-2 px-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse" />
            <span className="text-[10px] tracking-widest text-[#00f3ff] font-mono">PLANEA DIRECT COUPLING V4.8</span>
          </div>
          <span className="text-[10px] font-mono text-pink-glow uppercase tracking-wider">Secure Node: ACTIVE</span>
        </div>

        {/* The Card */}
        <div className="bg-[#0e0e19]/90 border border-pink-glow/20 relative shadow-[0_0_50px_rgba(255,0,127,0.1)] p-8 clip-cyber">
          {/* Cyan Corner Accents */}
          <div className="absolute top-0 right-0 w-8 h-[2px] bg-cyan-glow" />
          <div className="absolute top-0 right-0 w-[2px] h-8 bg-cyan-glow" />
          <div className="absolute bottom-0 left-0 w-8 h-[2px] bg-cyan-glow" />
          <div className="absolute bottom-0 left-0 w-[2px] h-8 bg-cyan-glow" />

          {/* Logo Heading */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-pink-glow/5 border border-pink-glow/30 mb-3 shadow-[0_0_15px_rgba(255,0,127,0.15)]">
              <Shield className="w-8 h-8 text-pink-glow" />
            </div>
            <h1 className="text-3xl font-display font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
              PLANEA <span className="text-cyan-glow text-xl font-bold font-mono tracking-widest">ACADEMIC</span>
            </h1>
            <p className="text-xs text-gray-400 font-mono mt-1">SISTEMA DE PLANIFICACIÓN & FIRMA HOLOGRÁFICA</p>
          </div>

          <AnimatePresence mode="wait">
            {!isAuthenticating ? (
              <motion.form 
                onSubmit={handleLoginSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
                id="login-form"
              >
                {/* Profile Quick Selectors */}
                <div>
                  <label className="block text-[11px] font-mono tracking-wider text-[#00f3ff] mb-2 uppercase">
                    Seleccionar Perfil Autorizado / Select Profile
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {MOCK_USERS.map((usr) => (
                      <button
                        key={usr.id}
                        type="button"
                        onClick={() => handleProfileSelect(usr)}
                        className={`p-2 rounded text-left border transition-all duration-200 cursor-pointer ${
                          selectedUser.id === usr.id
                            ? 'bg-pink-glow/10 border-pink-glow shadow-[0_0_10px_rgba(255,0,127,0.25)]'
                            : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center text-center">
                          <img 
                            src={usr.avatar} 
                            alt={usr.name} 
                            className={`w-8 h-8 rounded-full border mb-1 ${
                              selectedUser.id === usr.id ? 'border-pink-glow' : 'border-white/10'
                            }`}
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[10px] font-sans font-bold text-gray-200 truncate w-full">
                            {usr.name.split(' ')[1] || usr.name}
                          </span>
                          <span className="text-[8px] font-mono tracking-wide text-gray-400 capitalize bg-white/5 px-1 py-0.5 rounded mt-1">
                            {usr.role}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Email Inputs */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono tracking-wider text-gray-400 uppercase">
                    Identificador Email / Email ID
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                      <UserIcon className="w-4 h-4 text-cyan-glow" />
                    </span>
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full bg-[#131322] border border-slate-800 focus:border-cyan-glow text-white text-sm pl-10 pr-3 py-2.5 rounded transition-colors duration-200 font-mono outline-hidden"
                      placeholder="usuario@planea.edu"
                    />
                  </div>
                </div>

                {/* Password INPUT */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono tracking-wider text-gray-400 uppercase">
                    Clave de Acceso / Access Key
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                      <Lock className="w-4 h-4 text-pink-glow" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#131322] border border-slate-800 focus:border-pink-glow text-white text-sm pl-10 pr-10 py-2.5 rounded transition-colors duration-200 font-mono outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Options panel */}
                <div className="flex items-center justify-between text-xs font-mono py-1">
                  <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-gray-200">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-[#131322] border-slate-800 text-pink-glow focus:ring-pink-glow/30"
                    />
                    <span>Recordar Terminal</span>
                  </label>
                  <a href="#reset" onClick={(e) => { e.preventDefault(); alert("Contacto de Soporte Técnico: soporte@planea.edu. Hash de Encriptación: SHA256 ECC Secp256k1"); }} className="text-cyan-glow hover:underline transition-all">
                    ¿Clave extraviada?
                  </a>
                </div>

                {/* Login button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-glow to-pink-glow/80 hover:from-[#ff00ff] hover:to-pink-glow text-white text-xs font-mono font-bold tracking-widest py-3 rounded cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_25px_rgba(255,0,127,0.6)] focus:outline-hidden"
                >
                  ENTRAR AL SISTEMA / LOGIN SYSTEM
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4 font-mono"
              >
                {/* Spinning Loading Cyber Portal */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-glow animate-spin [animation-duration:8s]" />
                  <div className="absolute inset-2 rounded-full border-4 border-slate-800 border-t-pink-glow animate-spin" />
                  <div className="absolute inset-4 rounded-full bg-[#131322] flex items-center justify-center">
                    <Power className="w-6 h-6 text-[#00f3ff] animate-pulse" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[13px] font-bold text-white tracking-widest animate-pulse">
                    {authStep}
                  </div>
                  <div className="text-[9px] text-[#00f3ff]">
                    IP_PING_OK: GATEWAY_SECURE_NANO
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Credit line */}
        <div className="text-center mt-4 font-mono text-[9px] text-gray-500 tracking-wider">
          PLANEA SECURE PLATFORM • SYSTEM STATUS: <span className="text-[#39ff14] font-bold">ONLINE</span> • 2026
        </div>
      </div>
    </div>
  );
}

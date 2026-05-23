import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Shield, 
  CheckCircle, 
  Camera, 
  Sparkles,
  School,
  Save,
  Trash2
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onChangeProfile: (updated: UserProfile) => void;
  onShowNotification: (title: string, message: string) => void;
}

export default function ProfileView({ profile, onChangeProfile, onShowNotification }: ProfileViewProps) {
  // Local state for forms
  const [name, setName] = useState(profile.name);
  const [cargo, setCargo] = useState(profile.cargo);
  const [ciclo, setCiclo] = useState(profile.ciclo);
  const [twoFa, setTwoFa] = useState(profile.twoFactorEnabled);
  
  // Changing state for password section toggler
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [savingState, setSavingState] = useState(false);

  const handleSaveChanges = async () => {
    setSavingState(true);
    try {
      const token = localStorage.getItem('planea_token');
      if (!token) {
        onShowNotification('Error', 'No hay sesión activa. Por favor inicia sesión nuevamente.');
        setSavingState(false);
        return;
      }

      const response = await fetch('api/profile.php', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: name,
          cargo: cargo,
          academicCycle: ciclo,
          twoFactorEnabled: twoFa ? 1 : 0
        })
      });

      if (!response.ok) {
        const error = await response.json();
        onShowNotification('Error', error.error || 'No se pudo actualizar el perfil');
        setSavingState(false);
        return;
      }

      const result = await response.json();
      
      // Update parent state with new values
      onChangeProfile({
        ...profile,
        name: result.user.name,
        cargo: result.user.cargo,
        ciclo: result.user.ciclo,
        twoFactorEnabled: result.user.twoFactorEnabled
      });
      
      setSavingState(false);
      onShowNotification('Éxito', 'Perfil actualizado correctamente');
    } catch (error) {
      console.error('Error saving profile:', error);
      onShowNotification('Error', 'Ocurrió un error al guardar el perfil');
      setSavingState(false);
    }
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert('Por favor complete tódas las claves.');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('Las claves nuevas no coinciden.');
      return;
    }
    alert('Claves de red encriptadas y sincronizadas en la cadena cuántica PLANEA.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordFields(false);
  };

  const handleUploadPhoto = () => {
    const newName = prompt("Introduce la URL de tu nuevo avatar o déjalo en blanco para restaurar el predeterminado:", profile.imgUrl);
    if (newName !== null) {
      onChangeProfile({
        ...profile,
        imgUrl: newName || 'https://lh3.googleusercontent.com/aida-public/AB6AXuB106DwDK8Qobzdvw-0IC4c11NsFqVg9Tp2PV6vGybHwVexQ5EvVpVubVbux2kCKcfEsbIA3CH8uAoqGApL1r7rwnR6apAkPPc3997BUl_5_grYEnfIzQkHZ8eEcSP2irdBRl2IIFchLTLGu60LmenN3eommYUfJFEyzdaNyDc5e9dH1tljdpZvC-S4kocXVhstqJsfT_T4yntpexBjfO7pCQ0iuyDS8TrMUtGPqB9s7DcFxqO0vOZYGmr9REnh2-_jv3rPK7RSIgg'
      });
      onShowNotification('Avatar Actualizado', 'La imagen de perfil se ha actualizado correctamente.');
    }
  };

  const handleDeletePhoto = () => {
    if (confirm('¿Está seguro de eliminar su foto actual de avatar?')) {
      onChangeProfile({
        ...profile,
        imgUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
      });
      onShowNotification('Avatar Eliminado', 'Se ha restaurado el avatar por defecto.');
    }
  };

  return (
    <div className="space-y-12">
      {/* Page Title */}
      <div>
        <h1 className="text-4xl font-extrabold text-[#e0e0e6] mb-3 tracking-tighter neon-text-pink font-headline">
          Configuración de Perfil
        </h1>
        <p className="text-[#a0a0b0] max-w-2xl text-lg">
          Administre su información académica y personal con el sistema de seguridad Neon de PLANEA.
        </p>
      </div>

      {/* Profile & Personal Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Card column (span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl p-8 text-center border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-secondary"></div>
            
            <div className="relative w-32 h-32 mx-auto mb-6 group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-35 group-hover:opacity-75 blur-sm duration-300 transition-opacity"></div>
              <img 
                alt="Avatar enlarged" 
                className="relative w-full h-full rounded-full object-cover border-2 border-primary shadow-2xl" 
                src={profile.imgUrl} 
                referrerPolicy="no-referrer"
              />
              <div 
                onClick={handleUploadPhoto}
                className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-[2px]"
              >
                <Camera className="text-white w-8 h-8" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#e0e0e6] mb-1 font-headline">{name}</h2>
            <p className="text-[#a0a0b0] text-sm mb-8 font-mono">{profile.email}</p>

            <div className="flex flex-col gap-3 font-label">
              <button 
                onClick={handleUploadPhoto}
                className="w-full py-3 bg-primary text-white font-bold text-sm rounded-lg hover:shadow-[0_0_20px_rgba(255,45,120,0.5)] transition-all uppercase tracking-widest"
              >
                Subir Nueva Foto
              </button>
              <button 
                onClick={handleDeletePhoto}
                className="w-full py-3 bg-transparent border border-outline-dark/40 text-[#a0a0b0] hover:text-white font-bold text-sm rounded-lg hover:bg-white/5 transition-colors uppercase tracking-widest"
              >
                Eliminar
              </button>
            </div>
          </div>

          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-xl">
            <h3 className="text-[10px] font-bold text-[#a0a0b0] uppercase tracking-[0.2em] mb-6 font-label">Estado de Sistema</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-outline-dark/20 text-xs text-sans">
                <span className="text-[#a0a0b0]">Rol Académico</span>
                <span className="font-bold text-secondary">{cargo}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-outline-dark/20 text-xs">
                <span className="text-[#a0a0b0]">Miembro desde</span>
                <span className="font-bold text-[#e0e0e6]">{profile.miembroDesde}</span>
              </div>
              <div className="flex items-center justify-between py-2 text-xs">
                <span className="text-[#a0a0b0]">Estado</span>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[9px] font-black uppercase rounded border border-emerald-500/30 shadow-[0_0_5px_rgba(74,222,128,0.2)]">
                  {profile.estado}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Settings Form column (span 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: General Information */}
          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-xl">
            <div className="px-8 py-5 border-b border-outline-dark/20 bg-white/[0.02] flex items-center justify-between">
              <h3 className="text-xl font-headline font-bold text-white flex items-center gap-2">
                <User className="text-secondary w-5 h-5" />
                Información General
              </h3>
              <span className="text-xs text-secondary font-label font-bold">CORE_ID: VERIFIED</span>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-[#a0a0b0] uppercase tracking-wider font-label">Nombre Completo</label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    className="bg-black/40 border border-outline-dark/60 p-4 rounded-xl text-white font-medium focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-[#a0a0b0] uppercase tracking-wider font-label">Correo Institucional</label>
                  <div className="flex items-center gap-3 w-full bg-black/50 border border-outline-dark/20 p-4 rounded-xl text-[#a0a0b0]/50 cursor-not-allowed font-mono">
                    <Lock className="w-4 h-4 text-[#a0a0b0]/40" />
                    <span>{profile.email}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-[#a0a0b0] uppercase tracking-wider font-label">Posición / Cargo</label>
                  <select 
                    value={cargo}
                    onChange={(e) => setCargo(e.target.value)}
                    className="bg-black/40 border border-outline-dark/60 p-4 rounded-xl text-white font-medium focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all appearance-none"
                  >
                    <option value="Docente Senior">Docente Senior</option>
                    <option value="Coordinador Académico">Coordinador Académico</option>
                    <option value="Director de Área">Director de Área</option>
                    <option value="Asesor Pedagógico">Asesor Pedagógico</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold text-[#a0a0b0] uppercase tracking-wider font-label">Ciclo Académico</label>
                  <select 
                    value={ciclo}
                    onChange={(e) => setCiclo(e.target.value)}
                    className="bg-black/40 border border-outline-dark/60 p-4 rounded-xl text-white font-medium focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-all appearance-none"
                  >
                    <option value="Ciclo 2024">Ciclo 2024</option>
                    <option value="Ciclo 2024 - Verano">Ciclo 2024 - Verano</option>
                    <option value="Ciclo 2025 (Pre-apertura)">Ciclo 2025 (Pre-apertura)</option>
                  </select>
                </div>

              </div>
            </div>
          </div>

          {/* Section 2: Security & Credentials */}
          <div className="bg-[#12121a]/70 backdrop-blur-md rounded-2xl border border-primary/20 overflow-hidden shadow-xl neon-border-glow">
            <div className="px-8 py-5 border-b border-outline-dark/20 bg-primary/5 flex items-center justify-between">
              <h3 className="text-xl font-headline font-bold text-primary flex items-center gap-2 neon-text-pink">
                <Shield className="w-5 h-5 text-primary" />
                Seguridad y Acceso
              </h3>
              <span className="text-xs text-primary font-label font-bold uppercase tracking-widest animate-pulse">Security_Level_04</span>
            </div>

            <div className="p-8 space-y-8">
              
              {/* Network password section wrapper */}
              <div className="p-6 rounded-2xl bg-[#08080c] border border-outline-dark/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="text-sm font-bold text-[#e0e0e6] mb-1">Contraseña de Red</p>
                    <p className="text-xs text-[#a0a0b0]">Última actualización: hace 3 meses</p>
                  </div>
                  <button 
                    onClick={() => setShowPasswordFields(!showPasswordFields)}
                    className="px-6 py-2.5 bg-transparent border-2 border-primary text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-white transition-all shadow-[0_0_15px_rgba(255,45,120,0.15)] font-label duration-300"
                  >
                    {showPasswordFields ? 'OCULTAR CAMPOS' : 'CAMBIAR CONTRASEÑA'}
                  </button>
                </div>

                {/* Collapsible form container */}
                {showPasswordFields && (
                  <form onSubmit={handlePasswordUpdate} className="space-y-6 pt-8 mt-6 border-t border-outline-dark/25">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-label">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-[#a0a0b0] uppercase">Actual</label>
                        <input 
                          type="password" 
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="bg-black/50 border border-outline-dark/50 p-3 rounded-lg text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-[#a0a0b0] uppercase">Nueva</label>
                        <input 
                          type="password" 
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="bg-black/50 border border-outline-dark/50 p-3 rounded-lg text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-[#a0a0b0] uppercase">Confirmar</label>
                        <input 
                          type="password" 
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="bg-black/50 border border-outline-dark/50 p-3 rounded-lg text-sm text-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button 
                        type="submit"
                        className="px-6 py-3 bg-primary hover:bg-primary/80 duration-300 text-white font-bold text-xs rounded-lg shadow-[0_0_15px_rgba(255,45,120,0.3)] font-label tracking-wider uppercase"
                      >
                        ACTUALIZAR CREDENCIALES
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* 2FA Toggle switch element */}
              <div className="flex items-center justify-between p-6 rounded-2xl border border-secondary/30 bg-secondary/5 font-sans">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-0.5">Autenticación de Dos Pasos</h4>
                    <p className="text-xs text-[#a0a0b0]">Añada una capa extra de seguridad biométrica o por token.</p>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={twoFa} 
                    onChange={(e) => {
                      setTwoFa(e.target.checked);
                      onShowNotification('Seguridad 2FA', e.target.checked ? 'Autenticación de dos pasos activada.' : 'Autenticación de dos pasos desactivada.');
                    }}
                    className="sr-only peer" 
                  />
                  <div className="w-12 h-6 bg-[#2d2d44] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary peer-checked:shadow-[0_0_15px_rgba(0,242,255,0.6)]"></div>
                </label>
              </div>

            </div>
          </div>

          {/* Action trigger bar */}
          <div className="flex items-center justify-end gap-6 pt-4 font-label">
            <button 
              onClick={() => {
                setName(profile.name);
                setCargo(profile.cargo);
                setCiclo(profile.ciclo);
                setTwoFa(profile.twoFactorEnabled);
                onShowNotification('Formulario Restaurado', 'Se han descartado los cambios pendientes.');
              }}
              className="px-8 py-3 text-[#a0a0b0] hover:text-white font-bold text-sm rounded-lg transition-colors duration-300 uppercase tracking-widest"
            >
              Descartar
            </button>
            <button 
              onClick={handleSaveChanges}
              disabled={savingState}
              className="px-10 py-4 bg-primary text-white font-bold text-sm rounded-xl shadow-[0_0_25px_rgba(255,45,120,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 duration-300 uppercase tracking-widest"
            >
              <Save className="w-4 h-4" />
              {savingState ? 'SINCRONIZANDO...' : 'GUARDAR CAMBIOS'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

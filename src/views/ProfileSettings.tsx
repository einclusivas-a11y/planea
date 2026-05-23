import React, { useState } from 'react';
import { Shield, CloudUpload, Trash2, Key, Info, CheckCircle, FileText, Upload, Save, Eye, EyeOff, Lock, UserCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileSettingsProps {
  userProfile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
  onCancel: () => void;
}

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'zip' | 'docx';
}

export default function ProfileSettings({ userProfile, onSave, onCancel }: ProfileSettingsProps) {
  // Configured states mimicking the original profile information
  const [name, setName] = useState(userProfile.name);
  const [position, setPosition] = useState(userProfile.position);
  const [academicCycle, setAcademicCycle] = useState(userProfile.academicCycle);
  const [twoFactor, setTwoFactor] = useState(false);
  
  // Custom states for changing password block container
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Uploaded files lists states
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([
    { id: 'f-1', name: 'Plan_Estudios_2024.pdf', size: '1.4 MB', type: 'pdf' },
    { id: 'f-2', name: 'Recursos_Semana_1.zip', size: '8.2 MB', type: 'zip' }
  ]);

  // Toast indicator feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      triggerToast('⚠️ Por favor complete todos los campos de contraseña.');
      return;
    }
    if (newPassword !== confirmPassword) {
      triggerToast('⚠️ Las contraseñas nuevas no coinciden.');
      return;
    }
    triggerToast('¡Contraseña actualizada correctamente!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsPasswordOpen(false);
  };

  const handleDeleteUploadedFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
    triggerToast('Archivo eliminado de la cola de carga.');
  };

  const handleSimulateUpload = () => {
    // Generate simulated dynamic files upload naming sequences
    const sampleNames = [
      'Lectura_Modulo_Etica_2024.docx',
      'Examen_Parcial_Logica.pdf',
      'Esquema_Competencias_Pedagogicas.zip',
    ];
    const types: ('pdf' | 'docx' | 'zip')[] = ['pdf', 'docx', 'zip'];
    
    const randomIdx = Math.floor(Math.random() * sampleNames.length);
    const chosenName = sampleNames[randomIdx];
    const fileExtension = chosenName.split('.').pop() as 'pdf' | 'docx' | 'zip';

    const newFile: UploadedFile = {
      id: `file-${Date.now()}`,
      name: chosenName,
      size: `${(Math.random() * 5 + 1).toFixed(1)} MB`,
      type: fileExtension
    };

    setUploadedFiles(prev => [...prev, newFile]);
    triggerToast(`¡"${chosenName}" cargado en el servidor temporalmente!`);
  };

  // Profile Save action builder
  const handleSaveProfile = () => {
    if (!name.trim()) return;

    const updatedProfile: UserProfile = {
      ...userProfile,
      name: name.trim(),
      position: position,
      academicCycle: academicCycle,
      role: position // synchronize role and position
    };

    onSave(updatedProfile);
    triggerToast('¡Perfil y configuraciones guardados con éxito!');
  };

  return (
    <div className="space-y-8 animate-fade-in sm:p-1 font-sans">
      {/* Editorial Title Section */}
      <div>
        <h1 className="font-headline text-3xl font-black text-[#00346f] mb-2">
          Configuración de Perfil
        </h1>
        <p className="text-[#505f76] text-sm md:text-base leading-relaxed max-w-3xl">
          Administre su información académica y personal dentro de la plataforma PLANEA para mantener su identidad institucional actualizada.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Profile card and details */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Avatar Details block */}
          <div className="bg-white rounded-xl p-8 shadow-sm border border-[#c2c6d3]/30 text-center space-y-4">
            <div className="relative w-32 h-32 mx-auto mb-4 group cursor-pointer">
              <img
                alt="Avatar del Docente"
                className="w-full h-full rounded-full object-cover border-4 border-[#dee8ff] shadow-lg transition-transform duration-300 group-hover:scale-102"
                src={userProfile.avatarUrl}
                referrerPolicy="no-referrer"
              />
              <div
                onClick={handleSimulateUpload}
                className="absolute inset-0 bg-[#00346f]/60 opacity-0 group-hover:opacity-100 rounded-full flex items-center justify-center transition-opacity duration-2 00 text-white"
              >
                <span>➕ Camara</span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="font-headline text-lg font-bold text-[#111c2d]">{userProfile.name}</h2>
              <p className="text-xs text-[#737783] select-text">{userProfile.email}</p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={handleSimulateUpload}
                className="w-full py-3 bg-[#00346f] text-white font-bold text-xs rounded-lg hover:opacity-90 transition-all shadow-sm"
              >
                Subir Nueva Foto
              </button>
              <button
                type="button"
                onClick={() => triggerToast('Foto de perfil eliminada. Se usará la imagen institucional por defecto.')}
                className="w-full py-3 bg-white border border-[#c2c6d3] text-[#737783] font-bold text-xs rounded-lg hover:bg-slate-50 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>

          {/* Account status info card */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[#c2c6d3]/30 text-xs text-[#505f76] space-y-4">
            <h3 className="font-bold text-[#737783] uppercase tracking-widest">
              Estado de Cuenta
            </h3>
            
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between py-2 border-b border-[#e7eeff]">
                <span>Rol Académico</span>
                <span className="font-bold text-[#111c2d]">{userProfile.role}</span>
              </div>
              
              <div className="flex items-center justify-between py-2 border-b border-[#e7eeff]">
                <span>Miembro desde</span>
                <span className="font-bold text-[#111c2d]">{userProfile.memberSince}</span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span>Estado</span>
                <span className="px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Activo</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Editable configuration sheets */}
        <div className="lg:col-span-8 space-y-6">
          {/* Section: General info */}
          <div className="bg-white rounded-xl shadow-sm border border-[#c2c6d3]/30 overflow-hidden">
            <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#e7eeff]">
              <h3 className="font-headline text-base font-bold text-[#00346f]">Información General</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#424751]">
                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase tracking-wider block">Nombre Completo</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f0f3ff] border-none p-3 font-sans rounded-lg focus:bg-white focus:border-b-2 focus:border-[#00346f] focus:ring-0 focus:outline-none transition-all font-semibold text-[#111c2d]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase tracking-wider block text-slate-400">Correo Institucional (Sólo Lectura)</label>
                  <div className="flex items-center gap-2.5 w-full bg-[#e7eeff] border-none p-3 font-sans rounded-lg text-slate-500 cursor-not-allowed">
                    <Lock className="w-4 h-4 text-slate-400" />
                    <span className="font-medium select-text">{userProfile.email}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase tracking-wider block">Posición / Cargo</label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full bg-[#f0f3ff] border-none p-3 font-sans rounded-lg focus:bg-white focus:border-b-2 focus:border-[#00346f] focus:ring-0 focus:outline-none transition-all font-semibold text-[#111c2d]"
                  >
                    <option value="Docente Senior">Docente Senior</option>
                    <option value="Coordinador Académico">Coordinador Académico</option>
                    <option value="Director de Área">Director de Área</option>
                    <option value="Asesor Pedagógico">Asesor Pedagógico</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold uppercase tracking-wider block">Ciclo Académico Actual</label>
                  <select
                    value={academicCycle}
                    onChange={(e) => setAcademicCycle(e.target.value)}
                    className="w-full bg-[#f0f3ff] border-none p-3 font-sans rounded-lg focus:bg-white focus:border-b-2 focus:border-[#00346f] focus:ring-0 focus:outline-none transition-all font-semibold text-[#111c2d]"
                  >
                    <option value="Ciclo 2024">Ciclo 2024</option>
                    <option value="Ciclo 2024 - Verano">Ciclo 2024 - Verano</option>
                    <option value="Ciclo 2025 (Pre-apertura)">Ciclo 2025 (Pre-apertura)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Security */}
          <div className="bg-white rounded-xl shadow-sm border border-[#c2c6d3]/30 overflow-hidden">
            <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#e7eeff] flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#00346f]" />
              <h3 className="font-headline text-base font-bold text-[#00346f]">Seguridad y Acceso</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6 text-xs">
              <div className="flex flex-col gap-4 p-4 rounded-xl bg-[#f0f3ff] border border-[#e7eeff]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#111c2d]">Contraseña del sistema</p>
                    <p className="text-[11px] text-[#737783] font-medium">Última actualización: hace 3 meses</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPasswordOpen(!isPasswordOpen)}
                    className="px-5 py-2.5 bg-white border-2 border-[#00346f] text-[#00346f] font-bold rounded-lg hover:bg-[#00346f] hover:text-white transition-all shadow-sm"
                  >
                    {isPasswordOpen ? 'Ocultar campos' : 'Cambiar Contraseña'}
                  </button>
                </div>

                {/* Password editing drawer block */}
                {isPasswordOpen && (
                  <form onSubmit={handleUpdatePassword} className="space-y-4 pt-4 border-t border-[#c2c6d3]/30 animate-fade-in text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-[#737783]">Contraseña Actual</label>
                        <input
                          type="password"
                          required
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full bg-white border border-[#c2c6d3] p-2 rounded-lg focus:ring-1 focus:ring-[#00346f] outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-[#737783]">Nueva Contraseña</label>
                        <input
                          type="password"
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full bg-white border border-[#c2c6d3] p-2 rounded-lg focus:ring-1 focus:ring-[#00346f] outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-[#737783]">Confirmar Nueva Contraseña</label>
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full bg-white border border-[#c2c6d3] p-2 rounded-lg focus:ring-1 focus:ring-[#00346f] outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#00346f] text-white font-bold rounded-lg hover:opacity-90 shadow"
                      >
                        Actualizar Contraseña
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Two Factor Switch button row */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-[#c2c6d3]/50">
                <div className="space-y-0.5">
                  <p className="font-bold text-[#111c2d]">Autenticación de Dos Pasos</p>
                  <p className="text-[11px] text-[#737783] font-medium leading-normal">
                    Añada una capa extra de seguridad firmando tu inicio de sesión docente con código móvil.
                  </p>
                </div>
                
                {/* Switch sliding components */}
                <button
                  type="button"
                  onClick={() => {
                    setTwoFactor(!twoFactor);
                    triggerToast(twoFactor ? 'Verificación 2FA desactivada' : '¡Verificación 2FA activada con éxito!');
                  }}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
                    twoFactor ? 'bg-[#00346f]' : 'bg-[#c2c6d3]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      twoFactor ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Section: Subida de recursos direct drag simulator */}
          <div className="bg-white rounded-xl shadow-sm border border-[#c2c6d3]/30 overflow-hidden">
            <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#e7eeff] flex items-center gap-3">
              <CloudUpload className="w-5 h-5 text-[#00346f]" />
              <h3 className="font-headline text-base font-bold text-[#00346f]">Subida de Recursos</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6 text-xs">
              <div
                onClick={handleSimulateUpload}
                className="border-2 border-dashed border-[#c2c6d3] rounded-xl p-8 flex flex-col items-center justify-center bg-[#f0f3ff]/30 hover:bg-[#f0f3ff] transition-all cursor-pointer group select-none text-center"
              >
                <CloudUpload className="w-10 h-10 text-[#737783] group-hover:scale-110 duration-150 mb-3" />
                <p className="text-[#111c2d] font-bold text-xs uppercase tracking-wide">
                  Arrastre sus archivos aquí o haga clic para buscar
                </p>
                <p className="text-[10px] text-[#737783] font-medium mt-1">PDF, DOCX, ZIP (Máx. 10MB)</p>
              </div>

              {/* Uploaded lists */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] uppercase font-bold text-[#111c2d] tracking-widest leading-none">
                  Archivos Subidos Recientemente
                </h4>
                
                {uploadedFiles.length > 0 ? (
                  <div className="space-y-2">
                    {uploadedFiles.map((f) => (
                      <div key={f.id} className="flex items-center justify-between p-3.5 bg-[#f0f3ff] rounded-lg border border-[#e7eeff]">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-black text-[#00346f]">📁</span>
                          <span className="font-semibold text-[#111c2d] truncate">{f.name}</span>
                          <span className="text-[9px] text-[#737783] font-mono font-bold">({f.size})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteUploadedFile(f.id)}
                          className="text-[#737783] hover:text-red-600 transition-colors p-1"
                          title="Eliminar archivo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#737783] italic">No hay archivos en la cola de carga actual.</p>
                )}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-end gap-4 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 text-xs font-bold text-[#737783] hover:bg-slate-50 rounded-lg transition-colors border border-transparent"
            >
              Descartar
            </button>
            <button
              type="button"
              onClick={handleSaveProfile}
              className="px-10 py-3 bg-[#00346f] text-white font-bold text-xs rounded-lg shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
            >
              <Save className="w-4.5 h-4.5" />
              <span>Guardar Cambios</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide Toast notification alert confirmation feedback overlay */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 bg-[#263143] text-[#ecf1ff] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border-l-4 border-green-500 z-[100] animate-slide-in">
          <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-black">
            ✓
          </span>
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

import { 
  User, 
  Mail, 
  Lock, 
  Briefcase, 
  Calendar, 
  Upload, 
  File, 
  FileText, 
  Archive, 
  Trash2, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import React, { useState, useRef } from 'react';
import { FileResource } from '../types';

interface SettingsViewProps {
  resources: FileResource[];
  setResources: React.Dispatch<React.SetStateAction<FileResource[]>>;
  onRolloverAll: () => void;
}

export default function SettingsView({
  resources,
  setResources,
  onRolloverAll
}: SettingsViewProps) {
  
  // Profile Settings states
  const [userName, setUserName] = useState('Alejandro Castillo Morales');
  const [userRole, setUserRole] = useState('Docente Titular - Cátedra Matemáticas I');
  const [academicCycle, setAcademicCycle] = useState('2024');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Perfil institucional actualizado con éxito! Los cambios se reflejarán en su firma digital.');
  };

  // Simulate file uploads via drag and drop & click selection
  const simulateFileUpload = (fileNames: string[]) => {
    const newUploads: FileResource[] = fileNames.map((name, i) => ({
      id: `res-added-${Date.now()}-${i}`,
      name: name,
      size: `${(Math.random() * 5 + 1).toFixed(1)} MB`,
      type: name.endsWith('.zip') ? 'zip' : 'pdf',
      uploadDate: new Date().toISOString().split('T')[0]
    }));

    setResources(prev => [...newUploads, ...prev]);
    alert(`Se subieron correctamente ${fileNames.length} documentos.`);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files) as File[];
    if (files.length > 0) {
      simulateFileUpload(files.map(f => f.name));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) as File[] : [];
    if (files.length > 0) {
      simulateFileUpload(files.map(f => f.name));
    }
  };

  const handleDeleteResource = (id: string, name: string) => {
    setResources(prev => prev.filter(r => r.id !== id));
    alert(`Se eliminó el soporte: ${name}`);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16 font-sans">
      
      {/* Settings Headline */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 font-display">Ajustes del Sistema</h2>
        <p className="text-sm text-slate-500">Configure las credenciales institucionales, ciclos curriculares y recursos de soporte.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Profile Card & General Settings (Spans 6 cols) */}
        <section className="lg:col-span-6 space-y-6">
          
          {/* Institutional profile Form block */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h4 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
              <User className="w-5 h-5 text-[#00346f]" />
              Perfil del Académico
            </h4>

            {/* Profile circular visual portrait */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl">
              <img 
                alt="Alejandro Castillo Profile" 
                className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfqHmt8NNtlfeL1MONRmjYZCtts4yA_Jx5Y5mEUVcDLXJrM7HfSWLBIPTy_X5nd1kuWpuABrtxDrE_X2V9UPaW5zC5Cs1CObohSdtw0k4fX3EZariz96jOljsQYrE1f4W8VVf7xBINU0ISRZwMD1KDo65NWJWIMQyUcP3QgF_O6REVveui1zNa9LoS56Cv35RY8a0NVTjHgvsxoYodZVtjMqaY9989kmbyG4UerAIwm9W_3SzE2wX0HvQeHTY_1ik9o9_MY-TIB6o"
              />
              <div>
                <p className="text-sm font-bold text-slate-950 font-display">{userName}</p>
                <p className="text-xs text-slate-400">ID de Docente: PL-2024-8843</p>
                <p className="text-[10px] text-[#00346f] font-semibold bg-blue-50 py-0.5 px-2 rounded-md mt-1 inline-block">
                  Carga Activa: Matemáticas I
                </p>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs font-semibold">
              
              {/* Full Name input */}
              <div className="space-y-1">
                <label className="text-slate-500 uppercase tracking-wider block">Nombre Completo</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-semibold outline-none"
                  />
                </div>
              </div>

              {/* Readonly Email Block */}
              <div className="space-y-1">
                <label className="text-slate-500 uppercase tracking-wider block flex items-center gap-1">
                  <span>Email Institucional</span>
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </label>
                <div className="relative opacity-70 cursor-not-allowed">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    readOnly
                    value="a.castillo@planea.edu"
                    className="w-full bg-slate-100 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 text-xs text-slate-500 outline-none font-semibold cursor-not-allowed"
                    title="El correo institucional está bloqueado para edición."
                  />
                </div>
              </div>

              {/* Role cargo */}
              <div className="space-y-1">
                <label className="text-slate-500 uppercase tracking-wider block">Cargo / Puesto</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all outline-none font-semibold"
                  />
                </div>
              </div>

              {/* Cycle default dropdown */}
              <div className="space-y-1">
                <label className="text-slate-500 uppercase tracking-wider block">Ciclo Directivo Predeterminado</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <select
                    value={academicCycle}
                    onChange={(e) => setAcademicCycle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 pr-4 text-xs text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all outline-none font-bold cursor-pointer"
                  >
                    <option value="2024">Ciclo Lectivo 2024 (Ciclo Vigente)</option>
                    <option value="2023">Ciclo Lectivo 2023 (Cerrado)</option>
                    <option value="2022">Ciclo Lectivo 2022 (Cerrado)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#00346f] hover:bg-[#002450] text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  Guardar Cambios de Perfil
                </button>
              </div>

            </form>
          </div>

          {/* End of cycle rollover tool */}
          <div className="bg-red-50/40 p-6 md:p-8 rounded-2xl border border-red-150 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 font-display flex items-center gap-2">
              <Archive className="w-5 h-5 text-red-600" />
              Cierre del Ciclo Lectivo vigente (Cerrar periodo)
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Esta función automatiza la finalización del periodo actual. Convierte todas sus planificaciones activas vigentes en formato de <strong>Borrador de Solo Lectura</strong> y las migrará por completo hacia el <strong>Archivo Histórico</strong>. Útil al final de cada ciclo escolar ordinario.
            </p>
            
            <div className="p-3.5 bg-red-10020 border border-red-200 rounded-xl text-[10px] font-semibold text-red-700 flex gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <span>Advertencia: Al archivar los borradores, el contador del espacio de trabajo activo volverá a cero. Esta acción no altera sus registros históricos de años anteriores.</span>
            </div>

            <button
              onClick={() => {
                if (confirm('¿Está totalmente seguro de que desea finalizar el ciclo académico actual y archivar sus planificaciones activas en bloque?')) {
                  onRolloverAll();
                }
              }}
              className="px-5 py-3 border border-red-600 hover:bg-red-600 text-red-600 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              Finalizar Ciclo Lectivo 2024 & Archivar todo
            </button>
          </div>

        </section>

        {/* Right Column: Uploader & uploads files table (Spans 6 cols) */}
        <section className="lg:col-span-6 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
          
          <div className="space-y-6">
            <h4 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
              <Upload className="w-5 h-5 text-[#00346f]" />
              Materiales y Directrices Pedagógicas (Soporte)
            </h4>

            {/* Drag & Drop zone */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragOver 
                  ? 'border-[#00346f] bg-blue-50/50' 
                  : 'border-slate-300 hover:border-[#00346f] hover:bg-slate-50/50'
              }`}
            >
              <Upload className="w-10 h-10 text-slate-400 mb-3" />
              <span className="text-xs font-bold text-slate-700 leading-normal">
                {isDragOver ? '¡Suelta tus archivos aquí de inmediato!' : 'Arrastra y suelta directrices pedagógicas o PDFs aquí'}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 font-medium">o haga clic para seleccionar desde su equipo ordenador. (Archivos PDF, DOCX, ZIP de hasta 15MB)</span>
              
              <input 
                ref={fileInputRef}
                type="file" 
                multiple
                accept=".pdf,.docx,.zip"
                className="hidden" 
                onChange={handleFileSelect}
              />
            </div>

            {/* Uploaded resource list */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Documentos cargados de soporte:</span>
              
              {resources.length > 0 ? (
                <div className="divide-y divide-slate-100 text-xs">
                  {resources.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold font-sans ${
                          item.type === 'zip' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item.type === 'zip' ? 'ZIP' : 'PDF'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 group-hover:text-[#004a99] transition-colors">{item.name}</p>
                          <p className="text-[10px] text-slate-400">Tamaño: {item.size} • Subido: {item.uploadDate}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteResource(item.id, item.name)}
                        className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Eliminar documento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-slate-400 border border-dashed border-slate-150 rounded-xl">
                  No hay soportes cargados todavía para el ciclo vigente.
                </div>
              )}
            </div>
          </div>

          {/* Mini FAQ support guide */}
          <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex items-start gap-2.5 mt-8 text-xs text-slate-600">
            <HelpCircle className="w-5 h-5 text-[#00346f] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              ¿Problemas con cargador de archivos? Puede escribir directamente a soporte interno: <span className="font-bold">directores@planea.edu</span> brindándonos su matrícula docente titular.
            </p>
          </div>

        </section>

      </div>

    </div>
  );
}

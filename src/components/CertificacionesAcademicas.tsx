import React, { useState } from 'react';
import { 
  Award, 
  Download, 
  Printer, 
  Calendar, 
  FileCheck, 
  QrCode, 
  ShieldCheck, 
  X, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { Certificate, initialCertificates } from '../types';

interface CertificacionesAcademicasProps {
  certificates: Certificate[];
  updateCertificates: (certs: Certificate[]) => void;
  isDarkTheme: boolean;
}

export default function CertificacionesAcademicas({
  certificates,
  updateCertificates,
  isDarkTheme
}: CertificacionesAcademicasProps) {
  // Navigation states
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [filterCycle, setFilterCycle] = useState<string>('TODOS');
  
  // Custom certificate builder details
  const [formDept, setFormDept] = useState<string>('Ciencias Exactas');
  const [formCycle, setFormCycle] = useState<string>('2025-2026');

  // Triggering new Certificate creation
  const handleGenerateOfficialCert = () => {
    const randomHex = Math.floor(Math.random() * 0xFFF).toString(16).toUpperCase();
    const newCert: Certificate = {
      id: `cert-${Date.now()}`,
      date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
      cycle: formCycle,
      code: `PLC-${formCycle.replace('-', '')}-K${randomHex}8`,
      department: formDept,
      downloadUrl: '#'
    };

    updateCertificates([newCert, ...certificates]);
    setActiveCert(newCert);
    setSuccessMsg('¡Certificado Académico firmado digitalmente y guardado con éxito!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const filteredCerts = certificates.filter(c => {
    return filterCycle === 'TODOS' || c.cycle === filterCycle;
  });

  return (
    <div className={`space-y-8 animate-fade-in ${isDarkTheme ? 'text-gray-100' : 'text-gray-800'}`}>
      
      {/* Success banner simulation */}
      {successMsg && (
        <div className="fixed top-4 right-4 z-50 bg-[#ff2d78] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce font-sans">
          <ShieldCheck className="w-5 h-5 shrink-0 animate-spin-slow" />
          <span className="font-bold text-xs">{successMsg}</span>
        </div>
      )}

      {/* Header sections */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-gray-800/85">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-[10px] tracking-wider uppercase mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>Firmas Digitales & Desbordes</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-white font-sora">
            Certificaciones Académicas PLANEA
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-xs leading-relaxed font-sans">
            Valide los niveles de cumplimiento institucional y genere certificados autenticados con firma criptográfica.
          </p>
        </div>

        {/* Global actions tool */}
        <div className="flex flex-wrap items-end gap-3 w-full lg:w-auto font-sans font-semibold text-xs text-gray-200">
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-[9px] text-gray-500 uppercase tracking-widest pl-1">Filtrar Ciclo</label>
            <select 
              value={filterCycle}
              onChange={(e) => setFilterCycle(e.target.value)}
              className="bg-gray-900 border border-gray-800 px-4 py-2 rounded-xl outline-none focus:border-[#ff2d78] transition-colors"
            >
              <option value="TODOS">TODOS LOS CICLOS</option>
              <option value="2025-2026">CICLO 2025-2026</option>
              <option value="2024-2025">CICLO 2024-2025</option>
            </select>
          </div>
        </div>
      </div>

      {/* Layout Grid: Concentric progress circle on left, table hierarchy on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Component: Giant Concentric circle & certificator */}
        <div className="lg:col-span-5 bg-gray-900 border border-gray-800 rounded-2xl p-6.5 flex flex-col justify-between align-middle">
          <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-800/60 text-xs">
            <div>
              <h3 className="font-bold text-white font-sora">Estatus de Cobertura</h3>
              <p className="text-gray-400 font-sans mt-0.5">Avante de validación general con firma digital v2.</p>
            </div>
            <span className="p-1 px-2.5 rounded bg-cyan-950 text-cyan-400 font-black text-[9px]">
              ONLINE
            </span>
          </div>

          {/* Concentric Progress SVG circle display */}
          <div className="relative py-6 flex items-center justify-center">
            <svg className="w-52 h-52 overflow-visible" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00ffcc" />
                  <stop offset="50%" stopColor="#8d26ff" />
                  <stop offset="100%" stopColor="#ff2d78" />
                </linearGradient>
              </defs>

              {/* Background trace circle */}
              <circle cx="100" cy="100" r="82" fill="none" stroke="#1d1829" strokeWidth="12" />
              
              {/* Foreground active compliance circle (95.5% equivalent stroke-dasharray) */}
              <circle 
                cx="100" 
                cy="100" 
                r="82" 
                fill="none" 
                stroke="url(#neonGradient)" 
                strokeWidth="12" 
                strokeDasharray="515" 
                strokeDashoffset="24" // leaves slight space to show compliance gap
                strokeLinecap="round"
                className="transform -rotate-90 origin-center transition-all duration-1000"
                style={{ filter: 'drop-shadow(0 0 6px rgba(255, 45, 120, 0.4))' }}
              />

              {/* Background trace circle inner */}
              <circle cx="100" cy="100" r="62" fill="none" stroke="#100e17" strokeWidth="2" strokeDasharray="3 3" />

              {/* Text indicator overlay */}
              <text x="100" y="96" textAnchor="middle" className="fill-white font-space font-black text-4xl">105.5%</text>
              <text x="100" y="118" textAnchor="middle" className="fill-cyan-400 font-sora font-semibold text-[9px] uppercase tracking-widest leading-none">Estatus Óptimo</text>
              <text x="100" y="132" textAnchor="middle" className="fill-gray-500 font-sans text-[8px] italic">Firma del Plan Vigente</text>
            </svg>
          </div>

          {/* Certificate Generation Tool Details form inside panel */}
          <div className="bg-gray-955 p-4 bg-gray-950 rounded-xl border border-gray-850 space-y-3.5 text-xs font-semibold">
            <div className="grid grid-cols-2 gap-3.5 leading-none">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-gray-500 uppercase tracking-widest pl-0.5">Departamento</label>
                <select 
                  value={formDept} 
                  onChange={(e) => setFormDept(e.target.value)}
                  className="bg-gray-900 text-gray-300 border border-gray-800 p-2 rounded-lg outline-none cursor-pointer text-[11px]"
                >
                  <option>Ciencias Exactas</option>
                  <option>Humanidades</option>
                  <option>Idiomas</option>
                  <option>Educación Física</option>
                  <option>Artes y Cultura</option>
                  <option>Tecnología y Robótica</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] text-gray-500 uppercase tracking-widest pl-0.5">Ciclo Electivo</label>
                <select 
                  value={formCycle} 
                  onChange={(e) => setFormCycle(e.target.value)}
                  className="bg-gray-900 text-gray-300 border border-gray-800 p-2 rounded-lg outline-none cursor-pointer text-[11px]"
                >
                  <option>2025-2026</option>
                  <option>2024-2025</option>
                  <option>2023-2024</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleGenerateOfficialCert}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-400 via-[#8d26ff] to-[#ff2d78] hover:brightness-110 text-white rounded-xl font-bold tracking-wide transition-all shadow-[0_0_15px_rgba(255,45,120,0.35)] scale-100 active:scale-98"
            >
              Generar Certificado Oficial
            </button>
          </div>
        </div>

        {/* Right Component: List of history certificates */}
        <div className="lg:col-span-7 bg-gray-900 border border-gray-800 rounded-2xl p-6.5 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-sora mb-1">
              Registro del Historial Certificado
            </h3>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Consulte y descargue las firmas institucionales autenticadas por el Ministerio de Educación.
            </p>
          </div>

          {/* Table history list */}
          <div className="my-6 border border-gray-800 hover:border-gray-700/60 rounded-xl overflow-hidden bg-gray-950/40 divide-y divide-gray-800 font-medium text-xs">
            <div className="p-3 bg-gray-950 flex justify-between items-center text-gray-500 text-[10px] font-bold uppercase tracking-wider">
              <span>Departamento / Ciclo</span>
              <span>Acción de descarga</span>
            </div>

            {filteredCerts.map((cert) => {
              return (
                <div 
                  key={cert.id} 
                  onClick={() => setActiveCert(cert)}
                  className="p-4 flex items-center justify-between hover:bg-gray-950/20 cursor-pointer transition-all group font-sans"
                >
                  <div className="flex gap-3.5 items-center">
                    <div className="w-9 h-9 rounded bg-gradient-to-tr from-cyan-950 to-gray-900 flex items-center justify-center border border-gray-850">
                      <FileCheck className="w-4.5 h-4.5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-gray-200 font-bold font-sora text-sm leading-snug group-hover:text-cyan-400 transition-colors">
                        {cert.department}
                      </p>
                      <span className="text-[10px] text-gray-400 font-bold block mt-0.5">
                        Cod: <span className="font-mono bg-gray-900 p-0.5 text-gray-300 rounded text-[9px]">{cert.code}</span> • Ciclo {cert.cycle}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSuccessMsg(`Descargando certificado ${cert.code}...`);
                      setTimeout(() => setSuccessMsg(''), 2500);
                    }}
                    className="p-2 border border-blue-900/40 text-cyan-400 hover:bg-[#ff2d78] hover:text-white rounded-lg transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 bg-cyan-950/20 border border-cyan-900/30 rounded-xl flex items-center gap-3 font-sans text-xs">
            <ShieldCheck className="w-6 h-6 text-cyan-400 shrink-0" />
            <p className="text-cyan-400">
              Todas las transacciones en este panel están protegidas con el algoritmo AES-256 GCM y son respaldadas por el rectorado.
            </p>
          </div>
        </div>
      </div>

      {/* OFFICIAL CERTIFICATE OVERLAY VIEWER MODAL */}
      {activeCert && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in text-gray-900">
          <div className="bg-white border-8 border-double border-yellow-600 rounded-2xl w-full max-w-2xl p-8 shadow-2xl relative flex flex-col justify-between overflow-hidden">
            {/* Corner traditional decoration */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-yellow-600"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-yellow-600"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-yellow-600"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-yellow-600"></div>

            <button 
              onClick={() => setActiveCert(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-600 z-10"
            >
              <X className="w-5 h-5 pointer-events-none" />
            </button>

            {/* Official Header badge */}
            <div className="text-center space-y-2 pb-4 border-b border-gray-100">
              <div className="flex justify-center">
                <div className="p-2.5 rounded-full bg-yellow-100 text-yellow-600 animate-spin-slow">
                  <Award className="w-10 h-10" />
                </div>
              </div>
              <h1 className="text-xl font-headline font-black uppercase tracking-widest text-[#00346f]">
                MINISTERIO DE EDUCACIÓN - PLANEA
              </h1>
              <p className="text-[10px] font-sans font-bold text-gray-500 tracking-wider">
                SISTEMA INTEGRAL DE CONTROL ACADÉMICO REGULADO
              </p>
            </div>

            {/* Main traditional certificate body text */}
            <div className="text-center py-6 space-y-4 font-sans text-xs">
              <p className="text-sm font-bold text-yellow-700 italic font-headline">
                Certificado Oficial de Cumplimiento Curricular
              </p>
              
              <p className="text-gray-450 leading-relaxed font-sans max-w-lg mx-auto">
                Se otorga el presente documento autenticado con firma digital de seguridad al departamento académico de
              </p>

              <h2 className="text-2xl font-black text-gray-900 tracking-tight font-headline">
                {activeCert.department}
              </h2>

              <p className="max-w-lg mx-auto text-gray-600 font-sans leading-relaxed">
                Por haber completado y firmado el <b>100% de las planificaciones docentes correspondientes al ciclo {activeCert.cycle}</b> bajo los estándares de calidad del Ministerio de Educación.
              </p>

              <p className="text-[10px] text-gray-400 font-mono italic">
                Fecha de Emisión: {activeCert.date}
              </p>
            </div>

            {/* Cryptographic bottom validation elements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200 text-left items-center">
              {/* QR Code and crypt code */}
              <div className="flex gap-3 items-center">
                <div className="bg-gray-100 p-2.5 rounded border border-gray-200 shadow-inner">
                  <QrCode className="w-10 h-10 text-gray-800" />
                </div>
                <div>
                  <span className="text-[8px] text-gray-500 block font-bold uppercase font-space">Sello Verificador</span>
                  <span className="text-[9px] font-mono font-bold leading-none bg-gray-50 px-1 py-0.5 text-gray-700 rounded block mt-0.5">{activeCert.code}</span>
                </div>
              </div>

              {/* Coordinator Signatures placeholder */}
              <div className="text-center hidden md:block">
                <span className="text-xs font-serif italic text-gray-650 block border-b border-gray-300 pb-0.5">Prof. Amanda Lopez</span>
                <span className="text-[8px] text-gray-500 block uppercase font-bold mt-1 tracking-wider leading-none">Vivienda Curricular</span>
              </div>

              {/* Minister Signatures placeholder */}
              <div className="text-center hidden md:block">
                <span className="text-xs font-serif italic text-gray-650 block border-b border-gray-300 pb-0.5">Dr. Ricardo Sosa</span>
                <span className="text-[8px] text-gray-500 block uppercase font-bold mt-1 tracking-wider leading-none">Rectoría Académica PLANEA</span>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="mt-6 flex justify-end gap-3 font-semibold text-xs border-t border-gray-100 pt-4 leading-none">
              <button 
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-xl text-gray-600 flex items-center gap-1.5 hover:bg-gray-250 hover:text-black transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir Documento</span>
              </button>
              
              <button 
                onClick={() => setActiveCert(null)}
                className="px-6 py-2 bg-[#ff2d78] text-white rounded-xl hover:bg-opacity-95"
              >
                Cerrar Certificado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

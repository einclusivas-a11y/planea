import React, { useState } from 'react';
import { PlanDocument, Objective, ContentRow, ActivityCard } from '../types';
import { 
  MessageSquare, 
  Plus, 
  Trash2, 
  BookOpen, 
  Compass, 
  Settings,
  HelpCircle,
  FileText,
  Pin,
  Pencil,
  Check,
  AlertCircle
} from 'lucide-react';

interface DocumentViewProps {
  documentData: PlanDocument;
  setDocumentData: (doc: PlanDocument) => void;
  focusedCategory: string | null;
  setFocusedCategory: (category: 'objetivos' | 'contenidos' | 'actividades' | 'general' | null) => void;
  planStatus: 'pendiente' | 'aprobado' | 'correccion_solicitada';
}

export default function DocumentView({
  documentData,
  setDocumentData,
  focusedCategory,
  setFocusedCategory,
  planStatus
}: DocumentViewProps) {
  
  // Inline edit state
  const [isEditingMetadata, setIsEditingMetadata] = useState(false);
  const [editedTeacher, setEditedTeacher] = useState(documentData.teacher);
  const [editedCycle, setEditedCycle] = useState(documentData.cycle);
  const [editedSubject, setEditedSubject] = useState(documentData.subject);
  const [editedLevel, setEditedLevel] = useState(documentData.level);

  // New item inputs
  const [newObjectiveText, setNewObjectiveText] = useState('');
  const [showAddObjective, setShowAddObjective] = useState(false);

  const [newUnit, setNewUnit] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newDuration, setNewDuration] = useState('');
  const [showAddContent, setShowAddContent] = useState(false);

  const [newActivityTitle, setNewActivityTitle] = useState('');
  const [newActivityDesc, setNewActivityDesc] = useState('');
  const [showAddActivity, setShowAddActivity] = useState(false);

  // Save metadata changes
  const handleSaveMetadata = () => {
    setDocumentData({
      ...documentData,
      teacher: editedTeacher,
      cycle: editedCycle,
      subject: editedSubject,
      level: editedLevel,
    });
    setIsEditingMetadata(false);
  };

  // CRUD for Objectives
  const handleAddObjective = () => {
    if (!newObjectiveText.trim()) return;
    const newObj: Objective = {
      id: `obj-${Date.now()}`,
      text: newObjectiveText.trim()
    };
    setDocumentData({
      ...documentData,
      objectives: [...documentData.objectives, newObj]
    });
    setNewObjectiveText('');
    setShowAddObjective(false);
  };

  const handleRemoveObjective = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocumentData({
      ...documentData,
      objectives: documentData.objectives.filter(obj => obj.id !== id)
    });
  };

  // CRUD for Contents
  const handleAddContent = () => {
    if (!newUnit.trim() || !newTopic.trim()) return;
    const newRow: ContentRow = {
      id: `con-${Date.now()}`,
      unit: newUnit,
      topic: newTopic,
      duration: newDuration || 'Generica'
    };
    setDocumentData({
      ...documentData,
      contents: [...documentData.contents, newRow]
    });
    setNewUnit('');
    setNewTopic('');
    setNewDuration('');
    setShowAddContent(false);
  };

  const handleRemoveContent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocumentData({
      ...documentData,
      contents: documentData.contents.filter(c => c.id !== id)
    });
  };

  // CRUD for Activities
  const handleAddActivity = () => {
    if (!newActivityTitle.trim() || !newActivityDesc.trim()) return;
    const newAct: ActivityCard = {
      id: `act-${Date.now()}`,
      title: newActivityTitle,
      description: newActivityDesc
    };
    setDocumentData({
      ...documentData,
      activities: [...documentData.activities, newAct]
    });
    setNewActivityTitle('');
    setNewActivityDesc('');
    setShowAddActivity(false);
  };

  const handleRemoveActivity = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocumentData({
      ...documentData,
      activities: documentData.activities.filter(a => a.id !== id)
    });
  };

  return (
    <section className="flex-grow bg-[#f0f3ff] p-8 overflow-y-auto custom-scrollbar flex flex-col items-center relative w-full h-[calc(100vh-64px)] selection:bg-[#dee8ff]">
      
      {/* Visual Instruction Banner */}
      <div className="max-w-[850px] w-full mb-6 bg-white/70 backdrop-blur-sm border border-[#c2c6d3] p-3 rounded-xl flex items-center justify-between text-xs text-[#424751] shadow-sm">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00346f] animate-ping"></span>
          <span><strong>Modo Interactivo:</strong> Puedes presionar sobre los pines laterales (<Pin className="w-3.5 h-3.5 inline text-[#00346f] rotate-45" />) para enfocar discusiones, o editar el documento directamente.</span>
        </div>
        {focusedCategory && (
          <button 
            onClick={() => setFocusedCategory(null)}
            className="px-2 py-0.5 bg-[#00346f] text-white rounded font-bold hover:bg-[#00346f]/90 transition-all cursor-pointer"
          >
            Quitar Filtro
          </button>
        )}
      </div>

      {/* Actual Sheet Document */}
      <div className="max-w-[850px] w-full bg-white shadow-[0px_10px_35px_rgba(0,0,0,0.04)] border border-[#dee8ff] p-16 relative min-h-[1100px] mb-12 rounded-lg">
        
        {/* State Banner indicators on paper */}
        {planStatus === 'aprobado' && (
          <div className="absolute right-12 top-6 px-4 py-1.5 border border-green-500 bg-green-50 text-green-700 text-xs font-bold rounded-lg flex items-center gap-1.5 rotate-2">
            <Check className="w-4 h-4 fill-current" /> PLAN APROBADO • DIRECCIÓN ACADÉMICA
          </div>
        )}
        {planStatus === 'correccion_solicitada' && (
          <div className="absolute right-12 top-6 px-4 py-1.5 border border-[#ba1a1a] bg-[#ffdad6] text-[#ba1a1a] text-xs font-bold rounded-lg flex items-center gap-1.5 -rotate-2">
            <AlertCircle className="w-4 h-4" /> CORRECCIONES REQUERIDAS
          </div>
        )}

        {/* Document Header */}
        <div className="border-b-2 border-[#00346f] pb-8 mb-12 relative group/meta">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-display font-semibold text-[#111c2d] tracking-tight mb-3">
              {documentData.title}
            </h1>
            
            <button 
              onClick={() => setIsEditingMetadata(!isEditingMetadata)}
              className="text-[#424751] hover:text-[#00346f] p-1 opacity-0 group-hover/meta:opacity-100 transition-opacity bg-[#f0f3ff] rounded-lg text-xs flex items-center gap-1 font-bold"
              title="Editar metadatos del plan"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Editar</span>
            </button>
          </div>

          {isEditingMetadata ? (
            <div className="bg-[#f0f3ff] p-4 rounded-xl border border-[#c2c6d3] grid grid-cols-2 gap-3 mt-2">
              <div>
                <label className="block text-[10px] font-bold text-[#424751] uppercase mb-1">Docente</label>
                <input 
                  type="text" 
                  value={editedTeacher}
                  onChange={(e) => setEditedTeacher(e.target.value)}
                  className="w-full bg-white p-2 rounded text-xs border border-[#c2c6d3] outline-none font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[#424751] uppercase mb-1">Ciclo Escolar</label>
                <input 
                  type="text" 
                  value={editedCycle}
                  onChange={(e) => setEditedCycle(e.target.value)}
                  className="w-full bg-white p-2 rounded text-xs border border-[#c2c6d3] outline-none font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[#424751] uppercase mb-1">Materia</label>
                <input 
                  type="text" 
                  value={editedSubject}
                  onChange={(e) => setEditedSubject(e.target.value)}
                  className="w-full bg-white p-2 rounded text-xs border border-[#c2c6d3] outline-none font-sans"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[#424751] uppercase mb-1">Nivel Educativo</label>
                <input 
                  type="text" 
                  value={editedLevel}
                  onChange={(e) => setEditedLevel(e.target.value)}
                  className="w-full bg-white p-2 rounded text-xs border border-[#c2c6d3] outline-none font-sans"
                />
              </div>
              <div className="col-span-2 flex justify-end gap-2 mt-2">
                <button 
                  onClick={() => setIsEditingMetadata(false)}
                  className="px-3 py-1 text-xs text-[#424751] bg-white border border-[#c2c6d3] rounded font-semibold hover:bg-gray-50 transition-all font-sans"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveMetadata}
                  className="px-3 py-1 text-xs text-white bg-[#00346f] rounded font-semibold hover:opacity-95 transition-all font-sans"
                >
                  Guardar
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-y-2 gap-x-8 text-sm text-[#424751] font-sans">
              <p><span className="font-bold text-[#111c2d]">Docente:</span> {documentData.teacher}</p>
              <p><span className="font-bold text-[#111c2d]">Ciclo:</span> {documentData.cycle}</p>
              <p><span className="font-bold text-[#111c2d]">Materia:</span> {documentData.subject}</p>
              <p><span className="font-bold text-[#111c2d]">Nivel:</span> {documentData.level}</p>
            </div>
          )}
        </div>

        {/* Section: Objetivos de Aprendizaje */}
        <div 
          onClick={() => setFocusedCategory('objetivos')}
          className={`mb-12 group/sec relative p-4 -mx-4 rounded-xl transition-all duration-300 border-2 cursor-pointer ${
            focusedCategory === 'objetivos' 
              ? 'border-[#00346f] bg-[#f0f3ff]/30 shadow-sm'
              : 'border-transparent hover:bg-gray-50/50'
          }`}
          id="sec-objetivos"
        >
          {/* Interactive Floating Pin */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setFocusedCategory(focusedCategory === 'objetivos' ? null : 'objetivos');
            }}
            className={`absolute -left-6 top-5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 z-10 p-0.5 ${
              focusedCategory === 'objetivos'
                ? 'bg-[#00346f] text-white shadow-lg scale-110'
                : 'bg-[#00346f] text-white shadow-md hover:scale-125'
            }`}
            title="Ver discusión de objetivos"
          >
            <Pin className="w-3.5 h-3.5 transform -rotate-45" />
          </button>

          <h2 className="text-xl font-display font-semibold text-[#00346f] mb-4 flex items-center justify-between">
            <span>1. Objetivos de Aprendizaje</span>
            <span className="text-xs text-[#737783] opacity-0 group-hover/sec:opacity-100 transition-opacity flex items-center gap-1 font-bold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ver Feed de Comentarios</span>
            </span>
          </h2>

          <div className="border-l-4 border-[#00346f] p-4 rounded-r-lg bg-[#f0f3ff] mb-6">
            <p className="font-sans italic text-[#424751] text-sm md:text-base">
              "{documentData.objectivesQuote}"
            </p>
          </div>

          <div className="space-y-4">
            <ul className="list-disc pl-6 space-y-3 font-sans text-sm text-[#111c2d]">
              {documentData.objectives.map((obj) => (
                <li key={obj.id} className="relative group/item leading-relaxed">
                  <div className="flex items-center justify-between">
                    <span>{obj.text}</span>
                    <button 
                      onClick={(e) => handleRemoveObjective(obj.id, e)}
                      className="opacity-0 group-hover/item:opacity-100 transition-opacity text-[#ba1a1a] hover:bg-[#ffdad6] p-1 rounded-md"
                      title="Eliminar objetivo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* Expandable creator for objectives */}
            {showAddObjective ? (
              <div className="mt-3 flex gap-2 items-center" onClick={(e) => e.stopPropagation()}>
                <input 
                  type="text"
                  placeholder="Escribe un nuevo objetivo..."
                  value={newObjectiveText}
                  onChange={(e) => setNewObjectiveText(e.target.value)}
                  className="flex-grow p-2 text-xs border border-[#c2c6d3] rounded-lg outline-none focus:ring-2 focus:ring-[#00346f]/40 font-sans bg-white"
                  onKeyDown={(e) => e.key === 'Enter' && handleAddObjective()}
                />
                <button 
                  onClick={handleAddObjective}
                  className="p-2 bg-[#00346f] text-white rounded-lg text-xs font-bold hover:opacity-90"
                >
                  Agregar
                </button>
                <button 
                  onClick={() => setShowAddObjective(false)}
                  className="p-2 text-[#424751] hover:bg-gray-100 rounded-lg text-xs"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAddObjective(true);
                }}
                className="mt-2 text-xs font-bold text-[#00346f] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar objetivo académico</span>
              </button>
            )}
          </div>
        </div>

        {/* Section: Contenidos Programáticos */}
        <div 
          onClick={() => setFocusedCategory('contenidos')}
          className={`mb-12 group/sec relative p-4 -mx-4 rounded-xl transition-all duration-300 border-2 cursor-pointer ${
            focusedCategory === 'contenidos' 
              ? 'border-[#00346f] bg-[#f0f3ff]/30 shadow-sm'
              : 'border-transparent hover:bg-gray-50/50'
          }`}
          id="sec-contenidos"
        >
          {/* Pulsing Alert Pin */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setFocusedCategory(focusedCategory === 'contenidos' ? null : 'contenidos');
            }}
            className={`absolute -left-6 top-5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 z-10 p-0.5 ${
              focusedCategory === 'contenidos'
                ? 'bg-[#ba1a1a] text-white shadow-lg scale-110'
                : 'bg-[#ba1a1a] text-white shadow-md hover:scale-125 animate-pulse'
            }`}
            title="Ver observaciones pendientes de contenido"
          >
            <Pin className="w-3.5 h-3.5 transform -rotate-45" />
          </button>

          <h2 className="text-xl font-display font-semibold text-[#00346f] mb-4 flex items-center justify-between">
            <span>2. Contenidos Programáticos</span>
            <span className="text-xs text-[#737783] opacity-0 group-hover/sec:opacity-100 transition-opacity flex items-center gap-1 font-bold">
              <MessageSquare className="w-3.5 h-3.5 text-[#ba1a1a]" />
              <span className="text-[#ba1a1a]">Falta Unidad II (Revisión)</span>
            </span>
          </h2>

          <div className="border border-[#c2c6d3] rounded-xl overflow-hidden shadow-sm bg-white">
            <table className="w-full text-left font-sans text-xs md:text-sm">
              <thead className="bg-[#dee8ff] text-[#111c2d] font-bold">
                <tr>
                  <th className="p-3 font-semibold">Unidad</th>
                  <th className="p-3 font-semibold">Tema Principal</th>
                  <th className="p-3 font-semibold">Duración</th>
                  <th className="p-3 text-center w-12 font-semibold">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c2c6d3]/35">
                {documentData.contents.map((row, idx) => (
                  <tr 
                    key={row.id} 
                    className={`hover:bg-[#dee8ff]/20 transition-all ${idx % 2 === 1 ? 'bg-[#f0f3ff]/40' : ''}`}
                  >
                    <td className="p-3 font-bold text-[#00346f]">{row.unit}</td>
                    <td className="p-3 text-[#111c2d]">{row.topic}</td>
                    <td className="p-3 text-[#424751]">{row.duration}</td>
                    <td className="p-2 text-center">
                      <button 
                        onClick={(e) => handleRemoveContent(row.id, e)}
                        className="text-[#ba1a1a] hover:bg-[#ffdad6] p-1.5 rounded-lg"
                        title="Eliminar fila"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Form to append new Unit details */}
          {showAddContent ? (
            <div className="mt-4 bg-[#f0f3ff] p-4 border border-[#c2c6d3] rounded-xl flex flex-col md:flex-row gap-2" onClick={(e) => e.stopPropagation()}>
              <input 
                type="text" 
                placeholder="Unidad (Ej. Unidad III)" 
                value={newUnit}
                onChange={(e) => setNewUnit(e.target.value)}
                className="p-2 text-xs border border-[#c2c6d3] bg-white rounded-lg outline-none"
              />
              <input 
                type="text" 
                placeholder="Tema principal de estudio" 
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                className="flex-grow p-2 text-xs border border-[#c2c6d3] bg-white rounded-lg outline-none"
              />
              <input 
                type="text" 
                placeholder="Ej: 5 Semanas" 
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-28 p-2 text-xs border border-[#c2c6d3] bg-white rounded-lg outline-none"
              />
              <div className="flex gap-1 justify-end">
                <button 
                  onClick={handleAddContent}
                  className="px-3 py-1.5 bg-[#00346f] text-white text-xs font-semibold rounded-lg hover:opacity-90"
                >
                  Confirmar
                </button>
                <button 
                  onClick={() => setShowAddContent(false)}
                  className="px-3 py-1.5 text-xs text-[#424751] hover:bg-gray-200 rounded-lg"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowAddContent(true);
              }}
              className="mt-3 text-xs font-bold text-[#00346f] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Añadir unidad o contenido temático</span>
            </button>
          )}
        </div>

        {/* Section: Actividades y Metodología */}
        <div 
          onClick={() => setFocusedCategory('actividades')}
          className={`mb-12 group/sec relative p-4 -mx-4 rounded-xl transition-all duration-300 border-2 cursor-pointer ${
            focusedCategory === 'actividades' 
              ? 'border-[#00346f] bg-[#f0f3ff]/30 shadow-sm'
              : 'border-transparent hover:bg-gray-50/50'
          }`}
          id="sec-actividades"
        >
          <h2 className="text-xl font-display font-semibold text-[#00346f] mb-4 flex items-center justify-between">
            <span>3. Actividades y Metodología</span>
            <span className="text-xs text-[#737783] opacity-0 group-hover/sec:opacity-100 transition-opacity flex items-center gap-1 font-bold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ver Feed de Comentarios</span>
            </span>
          </h2>

          <div className="p-6 bg-[#f0f3ff]/80 border-l-4 border-[#313639] rounded-r-xl">
            <p className="font-sans text-sm text-[#111c2d] mb-4 leading-relaxed">
              {documentData.activitiesDescription}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {documentData.activities.map((act) => (
                <div 
                  key={act.id} 
                  className="p-4 bg-white rounded-xl border border-[#dee8ff] hover:shadow-md transition-shadow relative group/act"
                >
                  <button 
                    onClick={(e) => handleRemoveActivity(act.id, e)}
                    className="absolute right-2 top-2 opacity-0 group-hover/act:opacity-100 transition-opacity text-[#ba1a1a] hover:bg-[#ffdad6] p-1 rounded-md"
                    title="Eliminar actividad"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <span className="font-bold text-[#00346f] font-display text-sm block mb-1">
                    {act.title}
                  </span>
                  <p className="text-xs text-[#424751] font-sans leading-relaxed">
                    {act.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Custom activity constructor */}
            {showAddActivity ? (
              <div className="mt-4 bg-white p-4 rounded-xl border border-[#c2c6d3] space-y-2" onClick={(e) => e.stopPropagation()}>
                <input 
                  type="text" 
                  placeholder="Título (Ej. Excursión de campo)" 
                  value={newActivityTitle}
                  onChange={(e) => setNewActivityTitle(e.target.value)}
                  className="w-full p-2 text-xs border border-[#c2c6d3] rounded-lg outline-none"
                />
                <textarea 
                  placeholder="Descripción resumida de la actividad metodológica..."
                  value={newActivityDesc}
                  onChange={(e) => setNewActivityDesc(e.target.value)}
                  rows={2}
                  className="w-full p-2 text-xs border border-[#c2c6d3] rounded-lg outline-none font-sans"
                />
                <div className="flex justify-end gap-1">
                  <button 
                    onClick={handleAddActivity}
                    className="px-3 py-1.5 bg-[#00346f] text-white text-xs font-semibold rounded-lg hover:opacity-95"
                  >
                    Guardar
                  </button>
                  <button 
                    onClick={() => setShowAddActivity(false)}
                    className="px-3 py-1.5 text-xs text-[#424751] hover:bg-gray-100 rounded-lg"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAddActivity(true);
                }}
                className="mt-4 text-xs font-bold text-[#00346f] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar actividad complementaria</span>
              </button>
            )}
          </div>
        </div>

        {/* Page Footer */}
        <div className="mt-24 pt-8 border-t border-[#c2c6d3]/40 text-center text-[#737783] text-xs font-mono">
          Página 1 de 12 • EDUPLAN-2024-BIO-001 • GENERADO POR PLANEA
        </div>

      </div>
    </section>
  );
}

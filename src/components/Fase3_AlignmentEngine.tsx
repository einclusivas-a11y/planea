import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { DocumentoBibliorafico, MarcosCurriculares, ModeloOrganizativo } from '../types';

interface AlignmentResult {
  objetivos: string[];
  contenidos: {
    conceptual: string;
    procedimental: string;
    actitudinal: string;
  };
  actividades: string[];
  metasAlineadas?: string[];
}

interface Fase3Props {
  documentos: DocumentoBibliorafico[];
  marcos?: MarcosCurriculares;
  modeloOrganizativo?: ModeloOrganizativo;
  onAligned: (result: AlignmentResult) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const sampleActivityForModel = (model?: ModeloOrganizativo) => {
  switch (model) {
    case 'unidad':
      return ['Evaluación formativa por unidad', 'Proyecto integrador por unidad', 'Exposición final'];
    case 'proyecto':
      return ['Plan de investigación por equipos', 'Entrega iterativa de entregables', 'Presentación pública'];
    case 'secuencia':
      return ['Secuencia de sesiones guiadas', 'Mini-evaluaciones en cada sesión', 'Actividad síntesis'];
    case 'taller':
      return ['Taller práctico en grupos', 'Retroalimentación entre pares', 'Demostración final'];
    default:
      return ['Actividad práctica', 'Actividad de reflexión'];
  }
};

const SPANISH_STOPWORDS = new Set([
  'de','la','que','el','en','y','a','los','del','se','las','por','un','para','con','no','una','su','al','lo','como','más','pero','sus','le','ya','o','este','sí','porque','esta','entre','cuando','muy','sin','sobre','también','me','hasta','hay','donde','quien','desde','todo','nos','durante','todos','uno','les','ni','contra','otros','ese','eso','ante','ellos','e','esto','mí','antes','algunos','qué','unos','yo','otro','otras','otra','él'
]);

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[\n\r]/g, ' ')
    .replace(/[^a-záéíóúñü\s]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

function topKeywords(text: string, max = 8) {
  const freq: Record<string, number> = {};
  for (const w of tokenize(text)) {
    if (SPANISH_STOPWORDS.has(w) || w.length < 3) continue;
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a,b) => b[1]-a[1])
    .slice(0, max)
    .map(([k]) => k);
}

function splitSentences(text: string) {
  return text
    .split(/[\.\?\!\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function pickObjectiveSentences(sentences: string[], keywords: string[], max = 4) {
  const picks: string[] = [];
  const priorityTerms = ['aprender','comprender','desarrollar','identificar','analizar','distinguir','utilizar','resolver','evaluar','proponer'];
  for (const s of sentences) {
    const lower = s.toLowerCase();
    if (picks.length >= max) break;
    if (priorityTerms.some(t => lower.includes(t))) {
      picks.push(s);
    }
  }
  for (const k of keywords) {
    if (picks.length >= max) break;
    const found = sentences.find(s => s.toLowerCase().includes(k) && !picks.includes(s));
    if (found) picks.push(found);
  }
  for (const s of sentences) {
    if (picks.length >= max) break;
    if (!picks.includes(s) && s.split(' ').length > 4) picks.push(s);
  }
  return picks.slice(0, max).map((s,i) => `Objetivo ${i+1}: ${s}`);
}

export default function Fase3_AlignmentEngine({
  documentos,
  marcos,
  modeloOrganizativo,
  onAligned,
  onNext,
  onPrevious,
}: Fase3Props) {
  const [selectedMetas, setSelectedMetas] = useState<Set<string>>(new Set());
  const [selectedContenidos, setSelectedContenidos] = useState<Set<string>>(new Set());
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [objetivosEdit, setObjetivosEdit] = useState<string[]>([]);
  const [actividadesEdit, setActividadesEdit] = useState<string[]>([]);

  const toggleSet = (s: Set<string>, value: string) => {
    const copy = new Set(s);
    if (copy.has(value)) copy.delete(value);
    else copy.add(value);
    return copy;
  };

  const handleToggleMeta = (meta: string) => setSelectedMetas(prev => toggleSet(prev, meta));
  const handleToggleContenido = (cont: string) => setSelectedContenidos(prev => toggleSet(prev, cont));

  const handleGenerar = async () => {
    setIsGenerating(true);

    const textoMarcos = [
      ...(marcos?.metas || []),
      ...(marcos?.contenidos || []),
      ...(marcos?.progresiones || []),
      ...(marcos?.aprendizajes || [])
    ].join('. ');

    const textoDocs = documentos.map(d => d.contenidoExtraido || '').join('\n');
    const combinedText = `${textoMarcos}\n${textoDocs}`.trim();

    const keywords = topKeywords(combinedText || textoMarcos || textoDocs, 10);
    const sentences = splitSentences(combinedText || textoMarcos || textoDocs);

    const metasArray = Array.from(selectedMetas.size ? selectedMetas : (marcos?.metas || []));
    const contenidosArray = Array.from(selectedContenidos.size ? selectedContenidos : (marcos?.contenidos || []));

    const objetivos = pickObjectiveSentences(sentences.length ? sentences : (marcos?.aprendizajes || []), keywords, 4);

    const contenidos = {
      conceptual: contenidosArray.slice(0,3).join('; ') || keywords.slice(0,6).join(', '),
      procedimental: `Secuencia de tareas: ${keywords.slice(0,4).map(k => `usar ${k}`).join(' → ')}`,
      actitudinal: `Promover: colaboración, responsabilidad, pensamiento crítico`,
    };

    const baseActivities = sampleActivityForModel(modeloOrganizativo);
    const keywordActivities = keywords.slice(0,3).map((k, i) => `Actividad práctica ${i+1}: aplicar '${k}' en contexto real`);
    const actividades = [...baseActivities.slice(0,2), ...keywordActivities];

    await new Promise(resolve => setTimeout(resolve, 900));

    const result: AlignmentResult = {
      objetivos,
      contenidos,
      actividades,
      metasAlineadas: metasArray.slice(0,6),
    };

    setObjetivosEdit(result.objetivos.slice());
    setActividadesEdit(result.actividades.slice());
    setShowEditor(true);
    setIsGenerating(false);
  };

  const handleGuardarYAvanzar = () => {
    const final: AlignmentResult = {
      objetivos: objetivosEdit.filter(Boolean),
      contenidos: {
        conceptual: marcos?.contenidos?.slice(0,3).join('; ') || '',
        procedimental: 'Procedimientos generados',
        actitudinal: 'Actitudes generadas',
      },
      actividades: actividadesEdit.filter(Boolean),
      metasAlineadas: Array.from(selectedMetas.size ? selectedMetas : (marcos?.metas || [])).slice(0,6),
    };

    onAligned(final);
    setShowEditor(false);
    onNext();
  };

  const handleAddObjetivo = () => setObjetivosEdit(prev => [...prev, 'Nuevo objetivo...']);
  const handleRemoveObjetivo = (idx: number) => setObjetivosEdit(prev => prev.filter((_, i) => i !== idx));
  const handleObjetivoChange = (idx: number, val: string) => setObjetivosEdit(prev => prev.map((o, i) => i === idx ? val : o));

  const handleAddActividad = () => setActividadesEdit(prev => [...prev, 'Nueva actividad...']);
  const handleRemoveActividad = (idx: number) => setActividadesEdit(prev => prev.filter((_, i) => i !== idx));
  const handleActividadChange = (idx: number, val: string) => setActividadesEdit(prev => prev.map((a, i) => i === idx ? val : a));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Fase 3 — Alineación Automática</h2>
        <p className="text-sm text-gray-600">Selecciona los elementos del marco curricular que deseas priorizar y edita el borrador generado antes de avanzar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border p-4">
          <h3 className="font-semibold mb-2">Metas curriculares</h3>
          {marcos?.metas && marcos.metas.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-auto">
              {marcos.metas.map((m, idx) => (
                <label key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedMetas.has(m)}
                    onChange={() => handleToggleMeta(m)}
                  />
                  <span className="text-sm">{m}</span>
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No se detectaron metas en los documentos cargados.</p>
          )}
        </div>

        <div className="bg-white rounded-lg border p-4">
          <h3 className="font-semibold mb-2">Contenidos</h3>
          {marcos?.contenidos && marcos.contenidos.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-auto">
              {marcos.contenidos.map((c, idx) => (
                <label key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedContenidos.has(c)}
                    onChange={() => handleToggleContenido(c)}
                  />
                  <span className="text-sm">{c}</span>
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No se detectaron contenidos en los documentos cargados.</p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg border p-4">
        <h3 className="font-semibold mb-2">Previsualización rápida</h3>
        <div className="text-sm text-gray-700">
          <p><strong>Documento principal:</strong> {documentos[0]?.nombre || '—'}</p>
          <p><strong>Modelo:</strong> {modeloOrganizativo || '—'}</p>
          <p><strong>Metas seleccionadas:</strong> {Array.from(selectedMetas).slice(0,3).join(', ') || '—'}</p>
          <p><strong>Contenidos seleccionados:</strong> {Array.from(selectedContenidos).slice(0,3).join(', ') || '—'}</p>
        </div>
      </div>

      {!showEditor && (
        <div className="flex justify-between">
          <button onClick={onPrevious} className="px-4 py-2 border rounded">← Anterior</button>
          <button
            onClick={handleGenerar}
            disabled={isGenerating}
            className="px-4 py-2 bg-gradient-to-r from-[#00346f] to-[#0050d8] text-white rounded flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            {isGenerating ? 'Generando...' : 'Generar borrador alineado'}
          </button>
        </div>
      )}

      {showEditor && (
        <div className="bg-white rounded-lg border p-4 space-y-4">
          <h3 className="font-semibold">Editar Objetivos</h3>
          <div className="space-y-2">
            {objetivosEdit.map((obj, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={obj}
                  onChange={(e) => handleObjetivoChange(idx, e.target.value)}
                  className="flex-1 px-3 py-2 border rounded"
                />
                <button onClick={() => handleRemoveObjetivo(idx)} className="px-2 bg-red-100 rounded">Eliminar</button>
              </div>
            ))}
            <button onClick={handleAddObjetivo} className="px-3 py-2 bg-gray-100 rounded">Añadir objetivo</button>
          </div>

          <h3 className="font-semibold">Editar Actividades</h3>
          <div className="space-y-2">
            {actividadesEdit.map((act, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={act}
                  onChange={(e) => handleActividadChange(idx, e.target.value)}
                  className="flex-1 px-3 py-2 border rounded"
                />
                <button onClick={() => handleRemoveActividad(idx)} className="px-2 bg-red-100 rounded">Eliminar</button>
              </div>
            ))}
            <button onClick={handleAddActividad} className="px-3 py-2 bg-gray-100 rounded">Añadir actividad</button>
          </div>

          <div className="flex justify-between pt-4">
            <button onClick={() => setShowEditor(false)} className="px-4 py-2 border rounded">Volver</button>
            <div className="flex gap-2">
              <button onClick={handleGenerar} className="px-4 py-2 border rounded">Regenerar</button>
              <button onClick={handleGuardarYAvanzar} className="px-4 py-2 bg-gradient-to-r from-[#00346f] to-[#0050d8] text-white rounded">Guardar y Avanzar →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { BookOpen, Lightbulb, Zap, Users, Check } from 'lucide-react';
import { ModeloOrganizativo } from '../types';

interface Fase1Props {
  selected?: ModeloOrganizativo;
  onSelect: (modelo: ModeloOrganizativo) => void;
}

const modelos: Array<{
  id: ModeloOrganizativo;
  titulo: string;
  descripcion: string;
  caracteristicas: string[];
  icono: React.ReactNode;
  color: string;
  bgColor: string;
}> = [
  {
    id: 'unidad',
    titulo: 'Unidad de Aprendizaje',
    descripcion: 'Estructura temática con objetivos, contenidos y evaluación integrados.',
    caracteristicas: [
      'Duración: 4-8 semanas',
      'Enfoque: Contenidos temáticos',
      'Ideal para: Profundización de temas',
      'Actividades: Heterogéneas y secuenciadas'
    ],
    icono: <BookOpen className="w-8 h-8" />,
    color: '#00346f',
    bgColor: 'from-blue-50 to-indigo-50'
  },
  {
    id: 'proyecto',
    titulo: 'Proyecto Educativo',
    descripcion: 'Enfoque integrador donde estudiantes resuelven problemas reales.',
    caracteristicas: [
      'Duración: 4-12 semanas',
      'Enfoque: Problematización y solución',
      'Ideal para: Aprendizaje experiencial',
      'Actividades: Colaborativas e interdisciplinarias'
    ],
    icono: <Lightbulb className="w-8 h-8" />,
    color: '#f59e0b',
    bgColor: 'from-amber-50 to-yellow-50'
  },
  {
    id: 'secuencia',
    titulo: 'Secuencia Didáctica',
    descripcion: 'Serie ordenada de actividades con propósito pedagógico específico.',
    caracteristicas: [
      'Duración: 2-4 semanas',
      'Enfoque: Habilidades y procesos',
      'Ideal para: Desarrollo de competencias',
      'Actividades: Progresivas y escalonadas'
    ],
    icono: <Zap className="w-8 h-8" />,
    color: '#ef4444',
    bgColor: 'from-red-50 to-rose-50'
  },
  {
    id: 'taller',
    titulo: 'Taller Interactivo',
    descripcion: 'Espacio de práctica donde se desarrollan habilidades mediante ejercitación.',
    caracteristicas: [
      'Duración: 1-3 semanas',
      'Enfoque: Práctico y vivencial',
      'Ideal para: Adquisición de destrezas',
      'Actividades: Manos a la obra y participativas'
    ],
    icono: <Users className="w-8 h-8" />,
    color: '#10b981',
    bgColor: 'from-emerald-50 to-green-50'
  }
];

export default function Fase1_ModeloOrganizativo({ selected, onSelect }: Fase1Props) {
  return (
    <div className="space-y-6">
      {/* Información contextual */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          El modelo organizativo determina cómo se estructura tu planificación. Elige el que mejor se adapte a tus objetivos pedagógicos.
        </p>
      </div>

      {/* Grid de modelos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modelos.map((modelo) => (
          <button
            key={modelo.id}
            onClick={() => onSelect(modelo.id)}
            className={`relative p-6 rounded-xl border-2 transition-all text-left group ${
              selected === modelo.id
                ? `border-[${modelo.color}] bg-gradient-to-br ${modelo.bgColor} shadow-lg scale-[1.02]`
                : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
            }`}
          >
            {/* Checkmark si está seleccionado */}
            {selected === modelo.id && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}

            {/* Icono */}
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
              style={{
                backgroundColor: modelo.color + '20',
                color: modelo.color
              }}
            >
              {modelo.icono}
            </div>

            {/* Contenido */}
            <h3 className="text-lg font-bold text-slate-900 mb-2">{modelo.titulo}</h3>
            <p className="text-sm text-slate-600 mb-4">{modelo.descripcion}</p>

            {/* Características */}
            <div className="space-y-1">
              {modelo.caracteristicas.map((caracteristica, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: modelo.color }}
                  />
                  <span className="text-xs text-slate-600">{caracteristica}</span>
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>

      {/* Información adicional */}
      {selected && (
        <div className="mt-8 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-3">¿Cómo funciona?</h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            Basándote en el modelo <span className="font-semibold">{modelos.find(m => m.id === selected)?.titulo}</span> que seleccionaste, el sistema analizará tus documentos bibliográficos y alineará automáticamente los objetivos, contenidos e indicadores con los marcos curriculares nacionales. Luego, podrás enriquecer tu planificación con elementos gráficos y generar adaptaciones para estudiantes con capacidades especiales.
          </p>
        </div>
      )}
    </div>
  );
}

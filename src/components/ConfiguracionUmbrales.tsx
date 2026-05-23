import React, { useState } from 'react';
import { 
  Settings, 
  Trash2, 
  Plus, 
  RefreshCw, 
  Save, 
  Info, 
  History, 
  ShieldCheck, 
  ChevronRight,
  Palette,
  Languages,
  Atom,
  PenTool,
  ToggleLeft,
  ToggleRight,
  X,
  Check,
  PlusCircle,
  HelpCircle
} from 'lucide-react';
import { ThresholdSettings, DepartmentRule, initialThresholdSettings, initialDepartmentRules } from '../types';

interface ConfiguracionUmbralesProps {
  settings: ThresholdSettings;
  updateSettings: (settings: ThresholdSettings) => void;
  rules: DepartmentRule[];
  updateRules: (rules: DepartmentRule[]) => void;
  isDarkTheme: boolean;
}

export default function ConfiguracionUmbrales({
  settings,
  updateSettings,
  rules,
  updateRules,
  isDarkTheme
}: ConfiguracionUmbralesProps) {
  // Local states matching original screen script
  const [localSettings, setLocalSettings] = useState<ThresholdSettings>({ ...settings });
  const [localRules, setLocalRules] = useState<DepartmentRule[]>([...rules]);
  const [alertSuccess, setAlertSuccess] = useState<string>('');
  
  // Create/Edit rule modal state
  const [showRuleModal, setShowRuleModal] = useState<boolean>(false);
  const [editingRule, setEditingRule] = useState<DepartmentRule | null>(null);
  
  // Form states for rule builder
  const [formDeptName, setFormDeptName] = useState<string>('');
  const [formRuleType, setFormRuleType] = useState<'GRACIA' | 'ESTÁNDAR' | 'ESTRICTO'>('ESTÁNDAR');
  const [formValue, setFormValue] = useState<string>('');

  const handleSave = () => {
    updateSettings(localSettings);
    updateRules(localRules);
    setAlertSuccess('¡Parámetros de criticidad y reglas específicas guardados con éxito!');
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  const handleRestore = () => {
    setLocalSettings({ ...initialThresholdSettings });
    setLocalRules([...initialDepartmentRules]);
    setAlertSuccess('Se han restaurado los valores institucionales por defecto.');
    setTimeout(() => setAlertSuccess(''), 3000);
  };

  const handleDeleteRule = (id: string) => {
    setLocalRules(localRules.filter(r => r.id !== id));
  };

  const getRuleIcon = (deptName: string) => {
    const lowercase = deptName.toLowerCase();
    if (lowercase.includes('arte') || lowercase.includes('música')) return <Palette className="w-5 h-5 text-purple-600 shrink-0" />;
    if (lowercase.includes('idioma') || lowercase.includes('lengua')) return <Languages className="w-5 h-5 text-amber-600 shrink-0" />;
    if (lowercase.includes('cienci') || lowercase.includes('exactas')) return <Atom className="w-5 h-5 text-blue-600 shrink-0" />;
    return <PenTool className="w-5 h-5 text-indigo-600 shrink-0" />;
  };

  const handleOpenAddRule = () => {
    setEditingRule(null);
    setFormDeptName('');
    setFormRuleType('ESTÁNDAR');
    setFormValue('Estándar');
    setShowRuleModal(true);
  };

  const handleOpenEditRule = (rule: DepartmentRule) => {
    setEditingRule(rule);
    setFormDeptName(rule.departmentName);
    setFormRuleType(rule.ruleType);
    setFormValue(rule.valueText);
    setShowRuleModal(true);
  };

  const handleSaveRuleFromModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDeptName.trim()) {
      alert('Por favor ingrese o seleccione un departamento válido.');
      return;
    }

    let finalValueText = formValue;
    if (formRuleType === 'ESTÁNDAR') finalValueText = 'Estándar';

    if (editingRule) {
      // Modify
      const updated = localRules.map(r => {
        if (r.id === editingRule.id) {
          return {
            ...r,
            departmentName: formDeptName,
            ruleType: formRuleType,
            valueText: finalValueText
          };
        }
        return r;
      });
      setLocalRules(updated);
    } else {
      // Create new
      const newRule: DepartmentRule = {
        id: `rule-${Date.now()}`,
        departmentName: formDeptName,
        icon: 'pending_actions',
        ruleType: formRuleType,
        valueText: finalValueText
      };
      setLocalRules([...localRules, newRule]);
    }
    setShowRuleModal(false);
  };

  return (
    <div className="space-y-8 animate-fade-in text-gray-800 dark:text-gray-100 pb-10">
      {/* Alert toast notification */}
      {alertSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <Check className="w-5 h-5" />
          <span className="font-semibold text-xs">{alertSuccess}</span>
        </div>
      )}

      {/* Header section with top action buttons */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-gray-100 dark:border-gray-800">
        <div>
          <div className="flex items-center gap-2 text-primary dark:text-primary-fixed-dim font-bold text-xs tracking-wider uppercase mb-1">
            <Settings className="w-4 h-4 text-primary" />
            <span>Configuración de Alertas PLANEA</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white font-headline">
            Configuración de Umbrales de Alerta
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xl text-sm leading-relaxed">
            Ajuste los parámetros globales de retraso para el sistema de alertas tempranas de PLANEA.
          </p>
        </div>

        {/* Global Save Controls */}
        <div className="flex flex-wrap gap-3 w-full lg:w-auto font-semibold text-xs">
          <button 
            onClick={handleRestore}
            className="border border-gray-300 dark:border-gray-705 text-gray-700 dark:text-gray-300 px-5 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-850 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Restaurar por Defecto
          </button>
          
          <button 
            onClick={handleSave}
            className="bg-primary hover:bg-opacity-95 text-white px-8 py-3 rounded-xl shadow-md font-bold tracking-wide flex items-center gap-1.5 transition-all scale-100 active:scale-98"
          >
            <Save className="w-4 h-4" /> Guardar Cambios
          </button>
        </div>
      </div>

      {/* Grid Settings Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Criticality settings */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-gray-50 dark:border-gray-800">
              <span className="material-symbols-outlined text-blue-900 dark:text-blue-400 text-3xl">warning</span>
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white font-headline leading-tight">
                  Parámetros de Criticidad
                </h3>
                <p className="text-[11px] text-gray-400 mt-0.5 font-sans">
                  Regule los plazos hábiles antes de activar desvíos por criticidad de firmas.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Prioridad Media */}
              <div className="space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wider text-gray-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block animate-pulse"></span>
                    PRIORIDAD MEDIA
                  </label>
                  <span className="bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-300 font-extrabold px-3 py-1 rounded text-xs select-none">
                    {localSettings.media === 1 ? '1 Día' : `${localSettings.media} Días`}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  value={localSettings.media}
                  onChange={(e) => setLocalSettings({...localSettings, media: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-100 dark:bg-gray-850 rounded-lg appearance-none cursor-pointer focus:outline-none accent-blue-900" 
                />
                <p className="text-[11px] text-gray-400 italic">Alerta visual en el panel docente y recordatorio automático por correo.</p>
              </div>

              {/* Prioridad Alta */}
              <div className="space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wider text-gray-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block animate-pulse"></span>
                    PRIORIDAD ALTA
                  </label>
                  <span className="bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-300 font-extrabold px-3 py-1 rounded text-xs select-none">
                    {localSettings.alta === 1 ? '1 Día' : `${localSettings.alta} Días`}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  value={localSettings.alta}
                  onChange={(e) => setLocalSettings({...localSettings, alta: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-100 dark:bg-gray-850 rounded-lg appearance-none cursor-pointer focus:outline-none accent-blue-900" 
                />
                <p className="text-[11px] text-gray-400 italic">Notificación al Jefe de Departamento y bloqueo de nuevas solicitudes de prórroga.</p>
              </div>

              {/* Prioridad Crítica */}
              <div className="space-y-3 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wider text-gray-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block animate-pulse"></span>
                    PRIORIDAD CRÍTICA
                  </label>
                  <span className="bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-300 font-extrabold px-3 py-1 rounded text-xs select-none">
                    {localSettings.critica === 1 ? '1 Día' : `${localSettings.critica} Días`}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  value={localSettings.critica}
                  onChange={(e) => setLocalSettings({...localSettings, critica: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-100 dark:bg-gray-850 rounded-lg appearance-none cursor-pointer focus:outline-none accent-blue-900" 
                />
                <p className="text-[11px] text-gray-400 italic">Escalamiento jerárquico automático a Rectoría y auditoría de cumplimiento operativo.</p>
              </div>
            </div>

            {/* Email automation toggle */}
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-sans">
              <div className="flex gap-3 items-center">
                <span className="material-symbols-outlined text-blue-900 text-3xl shrink-0">mail</span>
                <div>
                  <h4 className="font-bold text-gray-850 dark:text-white">Notificación Automática a Dirección</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed tracking-tight">Enviar reporte detallado a rectoría al alcanzar el umbral Crítico.</p>
                </div>
              </div>

              <button 
                onClick={() => setLocalSettings({...localSettings, autoNotification: !localSettings.autoNotification})}
                className="focus:outline-none transition-all cursor-pointer"
              >
                {localSettings.autoNotification ? (
                  <ToggleRight className="w-10 h-10 text-blue-900" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right column: Department rules */}
        <div className="lg:col-span-5 h-full flex flex-col">
          <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-50 dark:border-gray-800">
                <span className="material-symbols-outlined text-blue-900 dark:text-blue-400 text-3xl">account_tree</span>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white font-headline leading-tight">
                    Reglas por Departamento
                  </h3>
                  <p className="text-[11px] text-gray-400 mt-0.5 font-sans">
                    Personalice la flexibilidad de entrega según la naturaleza de la asignatura.
                  </p>
                </div>
              </div>

              {/* Department specific rules loop */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {localRules.map((rule) => {
                  return (
                    <div 
                      key={rule.id}
                      className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-850 hover:border-blue-900 transition-all flex items-center justify-between font-sans text-xs group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded bg-blue-50 dark:bg-gray-800 flex items-center justify-center">
                          {getRuleIcon(rule.departmentName)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 dark:text-gray-200">{rule.departmentName}</p>
                          <span className={`text-[10px] font-extrabold uppercase mt-0.5 inline-block ${
                            rule.ruleType === 'GRACIA' 
                              ? 'text-green-600 dark:text-green-400' 
                              : rule.ruleType === 'ESTRICTO' 
                                ? 'text-red-600 dark:text-red-400' 
                                : 'text-blue-900 dark:text-blue-400'
                          }`}>
                            {rule.valueText}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 opacity-65 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenEditRule(rule)}
                          className="p-1 text-gray-500 hover:text-blue-900"
                          title="Fijar Ajuste de Regla"
                        >
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                        <button 
                          onClick={() => handleDeleteRule(rule.id)}
                          className="p-1 text-gray-400 hover:text-red-600"
                          title="Remover Regla Personalizada"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button 
              onClick={handleOpenAddRule}
              className="w-full mt-6 py-3 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-gray-400 dark:text-gray-500 hover:text-blue-900 hover:border-blue-900 transition-all flex items-center justify-center gap-2 font-semibold text-xs shrink-0"
            >
              <Plus className="w-4 h-4 animate-spin-slow" />
              <span>Añadir Regla Específica</span>
            </button>
          </div>
        </div>
      </div>

      {/* Help Summary bottom cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
        <div className="flex gap-4 p-5 bg-blue-55/10 dark:bg-blue-95/10 bg-blue-50/50 dark:bg-gray-900/50 rounded-xl border border-blue-100/30 dark:border-gray-800/40 text-xs text-gray-600 dark:text-gray-300">
          <Info className="w-5 h-5 text-blue-900 shrink-0" />
          <div>
            <h5 className="font-bold text-gray-855 dark:text-white mb-0.5">Cálculo de Días</h5>
            <p className="font-sans leading-relaxed">Los umbrales se calculan basándose en días hábiles académicos oficiales, excluyendo feriados nacionales y días de asueto.</p>
          </div>
        </div>

        <div className="flex gap-4 p-5 bg-blue-55/10 dark:bg-blue-95/10 bg-blue-50/50 dark:bg-gray-900/50 rounded-xl border border-blue-100/30 dark:border-gray-800/40 text-xs text-gray-600 dark:text-gray-300">
          <History className="w-5 h-5 text-blue-900 shrink-0" />
          <div>
            <h5 className="font-bold text-gray-855 dark:text-white mb-0.5">Última Modificación</h5>
            <p className="font-sans leading-relaxed">Sincronizado el 12 de Octubre, 2023 por el Coordinador Gral. de Sistemas de PLANEA.</p>
          </div>
        </div>

        <div className="flex gap-4 p-5 bg-blue-55/10 dark:bg-blue-95/10 bg-blue-50/50 dark:bg-gray-900/50 rounded-xl border border-blue-100/30 dark:border-gray-800/40 text-xs text-gray-600 dark:text-gray-300">
          <ShieldCheck className="w-5 h-5 text-blue-900 shrink-0" />
          <div>
            <h5 className="font-bold text-gray-855 dark:text-white mb-0.5">Permisos Requeridos</h5>
            <p className="font-sans leading-relaxed">Sólo los perfiles con rol de "Administrador Académico Principal" o "Rectoría" están autorizados a persistir cambios.</p>
          </div>
        </div>
      </div>

      {/* RULE BUILDER/EDITOR MODAL */}
      {showRuleModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <form 
            onSubmit={handleSaveRuleFromModal}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative text-gray-800 dark:text-gray-100 space-y-4"
          >
            <button 
              type="button"
              onClick={() => setShowRuleModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-950"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 pb-3 border-b border-gray-100 dark:border-gray-800">
              <PlusCircle className="w-5 h-5 text-blue-900" />
              <h3 className="text-base font-bold font-headline">
                {editingRule ? 'Editar Regla Específica' : 'Crear Regla Específica'}
              </h3>
            </div>

            <div className="space-y-4 text-xs font-semibold">
              <div className="flex flex-col gap-1.5">
                <label className="text-gray-550 dark:text-gray-400 text-[10px] uppercase block">Departamento Académico</label>
                <select 
                  value={formDeptName}
                  onChange={(e) => setFormDeptName(e.target.value)}
                  className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl font-semibold outline-none focus:border-blue-900"
                >
                  <option value="">Seleccione Departamento...</option>
                  <option value="Ciencias Exactas">Ciencias Exactas</option>
                  <option value="Humanidades">Humanidades</option>
                  <option value="Idiomas">Idiomas</option>
                  <option value="Educación Física">Educación Física</option>
                  <option value="Artes y Cultura">Artes y Cultura</option>
                  <option value="Música e Instrumentación">Música e Instrumentación</option>
                  <option value="Tecnología y Robótica">Tecnología y Robótica</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-gray-550 dark:text-gray-400 text-[10px] uppercase block">Tipo de Regla Operativa</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    type="button" 
                    onClick={() => { setFormRuleType('GRACIA'); setFormValue('+2 Días de Gracia') }}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-tight text-center ${
                      formRuleType === 'GRACIA' 
                        ? 'bg-green-100 dark:bg-green-950 text-green-700 border-green-300' 
                        : 'border-gray-200 dark:border-gray-800 text-gray-500'
                    }`}
                  >
                    Gracia
                  </button>
                  <button 
                    type="button" 
                    onClick={() => { setFormRuleType('ESTÁNDAR'); setFormValue('Estándar') }}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-tight text-center ${
                      formRuleType === 'ESTÁNDAR' 
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-900 border-blue-500' 
                        : 'border-gray-200 dark:border-gray-800 text-gray-500'
                    }`}
                  >
                    Estándar
                  </button>
                  <button 
                    type="button" 
                    onClick={() => { setFormRuleType('ESTRICTO'); setFormValue('-1 Día (Estricto)') }}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-tight text-center ${
                      formRuleType === 'ESTRICTO' 
                        ? 'bg-red-100 dark:bg-red-950 text-red-700 border-red-300' 
                        : 'border-gray-200 dark:border-gray-800 text-gray-500'
                    }`}
                  >
                    Estricto
                  </button>
                </div>
              </div>

              {formRuleType !== 'ESTÁNDAR' && (
                <div className="flex flex-col gap-1.5 animate-fade-in">
                  <label className="text-gray-550 dark:text-gray-400 text-[10px] uppercase block">Ajuste de Plazo Requerido</label>
                  <input 
                    type="text" 
                    value={formValue}
                    onChange={(e) => setFormValue(e.target.value)}
                    placeholder="Ej. +3 Días de Margen"
                    className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-2.5 rounded-xl font-semibold outline-none focus:border-blue-900"
                  />
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3 font-semibold text-xs pt-4 border-t border-gray-100 dark:border-gray-800">
              <button 
                type="button"
                onClick={() => setShowRuleModal(false)}
                className="px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-500"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="px-5 py-2 bg-blue-900 text-white rounded-xl flex items-center gap-1 hover:bg-opacity-95"
              >
                Grabar Regla
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

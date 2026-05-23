import { useState, useRef, useEffect, FormEvent, MouseEvent, TouchEvent } from 'react';
import { 
  Terminal, 
  User, 
  Lock, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  Cpu, 
  ArrowRight, 
  ArrowLeft,
  Atom, 
  Layers, 
  Bookmark, 
  Edit3, 
  Signature, 
  Sparkles,
  BarChart, 
  AlertTriangle,
  QrCode,
  Download,
  Check,
  RefreshCw,
  Flame,
  Tv
} from 'lucide-react';
import { TrainingState, SystemLogEntry, LanguageType } from '../types';
import { dictionary, initialTerminalLogs } from '../data';

interface SimulatorViewProps {
  lang: LanguageType;
  setView: (view: 'dashboard' | 'manual' | 'training') => void;
  trainingState: TrainingState;
  setTrainingState: (state: TrainingState | ((p: TrainingState) => TrainingState)) => void;
}

export default function SimulatorView(props: SimulatorViewProps) {
  const lang = props.lang;
  const setView = props.setView;
  const trainingState = props.trainingState;
  const setTrainingState = props.setTrainingState;

  const text = dictionary[lang];

  // Forms / Inputs states
  const [userInput, setUserInput] = useState('trainee@planea.edu');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  // Subject and objectives
  const [subjectInput, setSubjectInput] = useState(trainingState.step2Subject || 'Mathematics');
  const [gradeInput, setGradeInput] = useState<'PRIMARIA' | 'SECUNDARIA' | 'SUPERIOR' | ''>(trainingState.step2Grade || 'SECUNDARIA');
  const [objectivesInput, setObjectivesInput] = useState(trainingState.step2Objectives || '');

  // Signature canvas states
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isCanvasDrawn, setIsCanvasDrawn] = useState(false);

  // Feedback messages for Certificate
  const [certDownloaded, setCertDownloaded] = useState(false);

  // Logs ref to auto scroll to bottom
  const logsEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [trainingState.logs]);

  // Append entry helper
  const addLog = (message: string, type: 'system' | 'user' | 'success' | 'error' | 'warning' = 'system') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    const newEntry: SystemLogEntry = {
      timestamp: timeStr,
      message,
      type
    };
    setTrainingState(oldState => ({
      ...oldState,
      logs: [...oldState.logs, newEntry]
    }));
  };

  // Switch steps with logging
  const handleNextStep = () => {
    const next = trainingState.currentStep + 1;
    if (next <= 5) {
      addLog(`Transitioning node matrix to Step ${next}/5...`, 'system');
      setTrainingState(oldState => ({
        ...oldState,
        currentStep: next
      }));
    }
  };

  const handlePrevStep = () => {
    const prev = trainingState.currentStep - 1;
    if (prev >= 1) {
      addLog(`Reverting to simulated Step ${prev}/5`, 'warning');
      setTrainingState(oldState => ({
        ...oldState,
        currentStep: prev
      }));
    }
  };

  // Step 1: Login Authentication Handler
  const handleAuthenticate = (e: FormEvent) => {
    e.preventDefault();
    addLog(`Decrypting trainee credentials: ${userInput}...`, 'user');
    
    setTimeout(() => {
      addLog(`Password hash code accepted. Validation: OK.`, 'success');
      addLog(`Secure proxy established with PLANEA_CORE_REGIONAL.`, 'success');
      addLog(`Step 1 (Digital Identity Protocol) fully compliant!`, 'success');
      
      setTrainingState(oldState => ({
        ...oldState,
        username: userInput,
        step1Completed: true,
        currentStep: 2
      }));
    }, 800);
  };

  // Step 2: Classroom Planner Handler
  const handleSavePlanner = (e: FormEvent) => {
    e.preventDefault();
    if (!subjectInput.trim() || !objectivesInput.trim()) {
      addLog(`Compilation warning: Null pedagogy targets found.`, 'error');
      return;
    }

    addLog(`Registering academic node: Course "${subjectInput}" for [${gradeInput}]`, 'user');
    addLog(`Synthesizing learning targets: "${objectivesInput.substring(0, 40)}..."`, 'system');
    
    setTimeout(() => {
      addLog(`AI Core compliance check: 98% pedagogical coherence.`, 'success');
      addLog(`Step 2 (Pedagogical Alignment) fully compliant!`, 'success');
      
      setTrainingState(oldState => ({
        ...oldState,
        step2Completed: true,
        step2Subject: subjectInput,
        step2Grade: gradeInput,
        step2Objectives: objectivesInput,
        currentStep: 3
      }));
    }, 700);
  };

  // Step 3: Signature Pad logic
  useEffect(() => {
    if (trainingState.currentStep === 3 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#00ffcc';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
      }
    }
  }, [trainingState.currentStep]);

  const getCanvasCoordinates = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      if (e.touches && e.touches.length > 0) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top
        };
      }
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
    return { x: 0, y: 0 };
  };

  const startDrawing = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCanvasCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setIsCanvasDrawn(true);
  };

  const draw = (e: MouseEvent<HTMLCanvasElement> | TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCanvasCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();

    // Log coordinate updates in simulation to show real bio feedback
    if (Math.random() < 0.08) {
      addLog(`Tracking pressure stroke coord: X=${Math.round(x)}, Y=${Math.round(y)}`, 'system');
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsCanvasDrawn(false);
    addLog(`Signature canvas flushed. Ready to re-draw.`, 'warning');
  };

  const handleSignConfirm = () => {
    if (!isCanvasDrawn) {
      // Allow simulated auto-signature if no touch is done
      addLog(`Auto-signing with verified virtual bio-token instead.`, 'warning');
      setIsCanvasDrawn(true);
    }

    addLog(`Packing biometric strokes...`, 'system');
    addLog(`Creating SHA-256 digital stamp for Plan node ${subjectInput || 'Course'}...`, 'system');

    setTimeout(() => {
      addLog(`Holographic Digital seal bound: APPROVED.`, 'success');
      addLog(`Step 3 (Digital Signature Protocol) fully compliant!`, 'success');
      
      setTrainingState(prev => ({
        ...prev,
        step3Completed: true,
        currentStep: 4
      }));
    }, 900);
  };

  // Step 4: Final validation & Reports
  const handleGenerateFinalReport = () => {
    addLog(`Exporting XML/JSON parameters into PDF container...`, 'system');
    addLog(`Updating overall trainer onboarding status to [COMPLIANT]`, 'success');
    
    setTimeout(() => {
      addLog(`Onboarding session verified. High competence standards met.`, 'success');
      addLog(`Generating master diploma node...`, 'success');
      addLog(`Step 4 (Reports & Audity Complete) fully compliant!`, 'success');
      
      setTrainingState(prev => ({
        ...prev,
        step4Completed: true,
        currentStep: 5
      }));
    }, 900);
  };

  // Step 5: Exporting & Exit
  const handleExportCertPdf = () => {
    addLog(`Extracting certificate container format: PLANEA_DIPLOMA_042.pdf`, 'system');
    setCertDownloaded(true);
    
    setTimeout(() => {
      addLog(`Download simulation completed. PDF generated internally (1.2 MB).`, 'success');
    }, 600);
  };

  const handleResetTraining = () => {
    addLog(`Resetting onboarding metrics session...`, 'warning');
    setTrainingState({
      currentStep: 1,
      isLogActive: true,
      username: '',
      step1Completed: false,
      step2Completed: false,
      step2Subject: 'Mathematics',
      step2Grade: 'SECUNDARIA',
      step2Objectives: 'Learn logic gates and boolean equations.',
      step3Completed: false,
      step4Completed: false,
      step5Completed: false,
      logs: initialTerminalLogs
    });
    setCertDownloaded(false);
    setView('dashboard');
  };

  // Helper calculation of step completion for tracker
  const getStepStatusClass = (stepNum: number) => {
    if (trainingState.currentStep === stepNum) {
      return 'border-[#ff2d78] text-[#ff2d78] bg-[#ff2d78]/10 shadow-[0_0_10px_rgba(255,45,120,0.35)]';
    }
    const isCompleted = 
      (stepNum === 1 && trainingState.step1Completed) ||
      (stepNum === 2 && trainingState.step2Completed) ||
      (stepNum === 3 && trainingState.step3Completed) ||
      (stepNum === 4 && trainingState.step4Completed) ||
      (stepNum === 5 && trainingState.step5Completed);

    if (isCompleted) {
      return 'border-[#00ffcc] text-[#00ffcc] bg-[#00ffcc]/15';
    }
    return 'border-gray-800 text-gray-500 bg-transparent';
  };

  // Steps total count
  const completedCount = 
    (trainingState.step1Completed ? 1 : 0) +
    (trainingState.step2Completed ? 1 : 0) +
    (trainingState.step3Completed ? 1 : 0) +
    (trainingState.step4Completed ? 1 : 0) +
    (trainingState.step5Completed ? 1 : 0);

  return (
    <div id="planea-simulator-view-container" className="grid grid-cols-1 xl:grid-cols-12 gap-6 pb-16 text-white min-h-[calc(100vh-130px)]">
      
      {/* LEFT COLUMN: Terminal Logs (Always visible across steps, 5 Cols layout) */}
      <section className="xl:col-span-4 flex flex-col justify-between bg-[#0b0b14] border border-[#ff2d78]/20 shadow-[0_0_12px_rgba(255,45,120,0.15)] rounded overflow-hidden h-[540px] xl:h-auto">
        <div className="bg-[#11111e] border-b border-[#ff2d78]/25 px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#ff2d78]" />
            <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              {text.terminalLogs}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff2d78] block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffe04a] block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#00ffcc] block"></span>
          </div>
        </div>

        {/* Console Content Screen */}
        <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-y-auto space-y-1.5 scrollbar-thin max-h-[380px] xl:max-h-none">
          {/* Planea OS Watermark header */}
          <div className="text-gray-500 pb-3 border-b border-gray-900 mb-2">
            <div>PLANEA PROTOCOL SYSTEM CLIENT ACTIVE</div>
            <div>STATION: TRAINEE_042_NODE</div>
            <div>CRYPTO ENGINE: ENABLED (SHA-256)</div>
            <div>STATUS: {completedCount === 5 ? 'COMPLIANT_SUCCESS' : 'TRAINING_IN_PROGRESS'}</div>
          </div>

          {trainingState.logs.map((log, idx) => {
            let color = 'text-gray-300';
            let prefix = '>>';
            if (log.type === 'success') { color = 'text-[#00ffcc]'; prefix = '[OK]'; }
            if (log.type === 'error') { color = 'text-[#ff2d78] font-bold'; prefix = '[ERR]'; }
            if (log.type === 'warning') { color = 'text-[#ffe04a]'; prefix = '[WRN]'; }
            if (log.type === 'user') { color = 'text-[#4ea4ff]'; prefix = 'USR:'; }
            
            return (
              <div key={idx} className={`${color} leading-relaxed flex items-start gap-1`}>
                <span className="text-gray-600 select-none shrink-0">[{log.timestamp}]</span>
                <span className="font-bold text-opacity-80 shrink-0">{prefix}</span>
                <span className="break-all">{log.message}</span>
              </div>
            );
          })}
          <div ref={logsEndRef} />
        </div>

        {/* Aria instructor message strip on bottom */}
        <div className="p-4 bg-[#141424] border-t border-gray-900/60 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full border border-[#00ffcc]/30 bg-black shrink-0 flex items-center justify-center text-[#00ffcc] relative">
            <div className="absolute inset-0 border border-[#00ffcc]/35 rounded-full animate-ping opacity-35"></div>
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <span className="font-mono text-[9px] font-bold tracking-wider text-[#00ffcc] block uppercase">
              {text.instructorTitle}
            </span>
            <p className="text-[11px] text-gray-300 font-body mt-1 leading-relaxed leading-normal">
              {trainingState.currentStep === 1 && (lang === 'es' 
                ? 'Autentique con usuario trainee@planea.edu para abrir la central.' 
                : 'Authenticate with trainee@planea.edu to load the academic matrices.')}
              {trainingState.currentStep === 2 && (lang === 'es' 
                ? 'Complete los campos de objectives y seleccione el grado escolar.' 
                : 'Complete the objective targets and select the Grade levels standard.')}
              {trainingState.currentStep === 3 && (lang === 'es' 
                ? 'Use el mouse o pantalla táctil para dibujar su rúbrica manuscrita.' 
                : 'Use your mouse cursor or touch swipe on the glass to execute signature.')}
              {trainingState.currentStep === 4 && (lang === 'es' 
                ? 'La auditoría ha verificado el plan de clase. Presione generar reporte.' 
                : 'Auditing complete. Generating report seals your academic compliance.')}
              {trainingState.currentStep === 5 && (lang === 'es' 
                ? '¡Capacitación completada exitosamente! Exporte su diploma.' 
                : 'Training sequence concludes. Export your verified holographic document.')}
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: Interactive Workstation (8 Cols layout) */}
      <section className="xl:col-span-8 bg-[#11111e] border border-gray-800 rounded p-6 shadow-2xl flex flex-col justify-between min-h-[500px]">
        
        {/* Onboarding Steps Indicators breadcrumb */}
        <div className="border-b border-gray-800/80 pb-4 mb-6 flex flex-wrap justify-between items-center gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-gray-500 uppercase block">
              {text.simulationActive}
            </span>
            <span className="text-sm font-semibold text-white">
              {lang === 'es' ? 'Simulación en Curso' : 'Onboarding simulation stage'}
            </span>
          </div>

          {/* Quick tracker nodes */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div 
                key={s} 
                className={`w-7 h-7 rounded border font-mono font-bold text-xs flex items-center justify-center transition-all ${getStepStatusClass(s)}`}
                title={`Paso ${s}`}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* STEP PANELS CONTAINER */}
        <div className="flex-1 py-4">
          
          {/* PASO 1: Auth screen (Identity step) */}
          {trainingState.currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-headline font-extrabold text-white">
                  Paso 1: {text.identityStep}
                </h3>
                <p className="text-xs text-gray-400 font-body leading-relaxed max-w-xl">
                  {text.identityDesc}
                </p>
              </div>

              {/* Login box */}
              <form onSubmit={handleAuthenticate} className="max-w-md p-6 bg-[#0a0a14] border border-gray-800/80 rounded space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-900">
                  <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00ffcc]" />
                    {text.portalTraining}
                  </span>
                  
                  <span className="text-[9px] font-mono text-[#00ffcc] bg-[#00ffcc]/10 px-2 py-0.5 rounded shadow-[0_0_6px_rgba(0,255,204,0.1)]">
                    {text.sslEncrypted}
                  </span>
                </div>

                <div className="space-y-4 pt-1">
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1.5 uppercase">
                      {text.institutionalUser}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        <User className="w-4 h-4" />
                      </span>
                      <input 
                        type="email"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        className="w-full bg-[#141424] border border-gray-700 rounded px-3 py-2 pl-9 text-xs font-mono text-white focus:outline-none focus:border-[#ff2d78]"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1.5 uppercase">
                      {text.accessPassword}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        <Lock className="w-4 h-4" />
                      </span>
                      <input 
                        type="password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="w-full bg-[#141424] border border-gray-700 rounded px-3 py-2 pl-9 text-xs font-mono text-white focus:outline-none focus:border-[#ff2d78]"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded bg-[#141424] border-gray-700 text-[#ff2d78] focus:ring-[#ff2d78]"
                      />
                      <span>{text.rememberSession}</span>
                    </label>
                    <a href="#" className="text-[#ff2d78] font-bold hover:underline" onClick={(e) => { e.preventDefault(); addLog('Simulation: Recovery credential token generated successfully.', 'warning'); }}>
                      {text.forgotPassword}
                    </a>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-[#ff2d78] text-white font-label font-bold text-xs tracking-wider uppercase py-3 hover:bg-white hover:text-[#ff2d78] hover:shadow-[0_0_12px_#ff2d78] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{text.authenticateAccess}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* PASO 2: Classroom planner */}
          {trainingState.currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-850 pb-4">
                <div>
                  <h3 className="text-xl font-headline font-extrabold text-white">
                    Paso 2: {text.lessonPlanner}
                  </h3>
                  <p className="text-xs text-gray-400 font-body">
                    {text.lessonPlannerSubtitle}
                  </p>
                </div>
                <span className="text-[10px] font-mono bg-[#ffe04a]/10 border border-[#ffe04a]/30 text-[#ffe04a] px-3 py-1 uppercase rounded tracking-wide">
                  {text.simulationMode}
                </span>
              </div>

              {/* Work layout splits to Prediction predictor logic */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <form onSubmit={handleSavePlanner} className="lg:col-span-7 space-y-4 bg-black/40 p-5 rounded border border-gray-900">
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1.5 uppercase">
                      {text.subject}
                    </label>
                    <input 
                      type="text"
                      value={subjectInput}
                      onChange={(e) => setSubjectInput(e.target.value)}
                      className="w-full bg-[#141424] border border-gray-700 rounded px-3 py-2 text-xs font-body text-white focus:outline-none focus:border-[#ff2d78]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1.5 uppercase">
                      {text.grade}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['PRIMARIA', 'SECUNDARIA', 'SUPERIOR'] as const).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGradeInput(g)}
                          className={`py-1.5 font-label font-bold text-xs rounded border transition-all ${
                            gradeInput === g 
                              ? 'bg-[#ffe04a]/15 text-[#ffe04a] border-[#ffe04a] shadow-[0_0_8px_rgba(255,224,74,0.15)]' 
                              : 'bg-transparent border-gray-750 text-gray-400 hover:text-white hover:border-gray-605'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1.5 uppercase">
                      {text.learningObjectives}
                    </label>
                    <textarea 
                      rows={4}
                      value={objectivesInput}
                      onChange={(e) => setObjectivesInput(e.target.value)}
                      placeholder={text.learningObjectivesPlaceholder}
                      className="w-full bg-[#141424] border border-gray-700 rounded px-3 py-2 text-xs font-body text-white focus:outline-none focus:border-[#ff2d78] placeholder-gray-500"
                      required
                    ></textarea>
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button 
                      type="button" 
                      onClick={handlePrevStep}
                      className="border border-gray-700 text-gray-400 font-label font-bold text-xs tracking-wider uppercase px-4 py-2.5 rounded-sm hover:text-white hover:bg-gray-800 transition-all flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{text.back}</span>
                    </button>

                    <button 
                      type="submit"
                      className="bg-[#00ffcc] text-black font-label font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded-sm hover:bg-white hover:shadow-[0_0_12px_#00ffcc] transition-all flex items-center justify-center gap-1.5 flex-1 cursor-pointer"
                    >
                      <span>{text.nextStep}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {/* Predictor sidebar for Paso 2 */}
                <div className="lg:col-span-5 bg-[#141424] border-t-2 border-[#ffe04a] p-5 rounded flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-bold text-[#ffe04a] uppercase tracking-widest flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      {text.analyticsPredictor}
                    </h4>

                    <div className="space-y-3.5 py-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-gray-400">COMPLIANCE FORECAST:</span>
                        <span className="text-[#00ffcc] font-bold">
                          {objectivesInput.length > 20 ? '97% (HIGH)' : '42% (INSUFFICIENT)'}
                        </span>
                      </div>
                      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-[#00ffcc] transition-all" style={{ width: objectivesInput.length > 20 ? '97%' : '42%' }}></div>
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono pt-1">
                        <span className="text-gray-400">{text.linkedResources || 'Linked Resources'}:</span>
                        <span className="text-white font-bold">{subjectInput === 'Mathematics' ? 8 : 4} files</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/30 border border-gray-800 p-3.5 rounded">
                    <p className="text-[11px] text-gray-400 italic font-body leading-relaxed">
                      {text.successQuote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PASO 3: digital handwritten signatures */}
          {trainingState.currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl md:text-2xl font-headline font-extrabold text-white flex items-center gap-2">
                  <Signature className="w-6 h-[#ff2d78] text-[#ff2d78]" />
                  Paso 3: {text.signatureTitle}
                </h3>
                <p className="text-xs text-gray-400 font-body max-w-xl">
                  {text.signatureDesc}
                </p>
              </div>

              {/* Dynamic Pad Canvas element */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 bg-[#0a0a14] border border-[#ff2d78]/25 p-5 rounded space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-900 text-xs font-mono">
                    <span className="text-gray-400 uppercase tracking-widest">
                      {text.drawPrompt}
                    </span>
                    <span className="text-[#ff2d78] uppercase blink">
                      {isCanvasDrawn ? 'CAPTURE_STAMP_READY' : 'WAITING_DRAWING_GESTURES'}
                    </span>
                  </div>

                  {/* HTML5 Canvas Panel */}
                  <div className="relative border border-dashed border-gray-800 rounded overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      width={440}
                      height={180}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full bg-[#06060c] cursor-crosshair block"
                      style={{ height: '180px' }}
                    />
                    
                    {!isCanvasDrawn && (
                      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center text-xs text-gray-600 font-mono space-y-2">
                        <Signature className="w-8 h-8 text-gray-700 animate-pulse" />
                        <span>[ USE CURSOR / TOUCH TO WRITE SIGNATURE STRIP ]</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3 justify-end text-xs">
                    <button 
                      type="button"
                      onClick={clearCanvas}
                      className="px-4 py-2 bg-gray-900 border border-gray-800 hover:border-[#ff2d78] text-gray-300 transition-all rounded-sm font-mono uppercase"
                    >
                      {lang === 'es' ? 'Limpiar Panel' : 'Clear Panel'}
                    </button>
                    
                    <button 
                      type="button"
                      onClick={handleSignConfirm}
                      className="px-5 py-2 bg-[#ff2d78] text-white hover:bg-white hover:text-[#ff2d78] font-label font-bold transition-all rounded-sm uppercase flex items-center gap-1.5"
                    >
                      <span>{text.signBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Compliance info side card for Paso 3 */}
                <div className="lg:col-span-5 bg-[#141424] border-l-2 border-[#ff2d78] p-5 rounded flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-bold text-[#ff2d78] uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-[#ff2d78]" />
                      {text.biometricVerification}
                    </h4>

                    <p className="text-xs text-gray-400 font-body leading-relaxed leading-normal">
                      {text.biometricDesc}
                    </p>

                    <div className="p-3 bg-black/40 rounded border border-gray-800/80 space-y-2 font-mono text-[10px] text-gray-500">
                      <div>STAMP: PLANEA_CRYPTO_SEAL</div>
                      <div>HASH_CODE: SHA-256_E5679A8D...</div>
                      <div>AUTHENTICATOR: COMPLIANT</div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-2">
                    <button 
                      type="button" 
                      onClick={handlePrevStep}
                      className="border border-gray-800 text-gray-400 hover:text-white p-2.5 rounded hover:bg-gray-800 transition-all flex items-center justify-center flex-1 text-xs font-mono"
                    >
                      <ArrowLeft className="w-4 h-4 mr-1" /> BACK
                    </button>
                    <button 
                      type="button" 
                      onClick={handleNextStep}
                      className="border border-gray-800 text-gray-400 hover:text-[#ffe04a] p-2.5 rounded hover:bg-gray-800 transition-all flex items-center justify-center flex-1 text-xs font-mono"
                    >
                      SKIP <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PASO 4: Reports and compliance visualizers */}
          {trainingState.currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl md:text-2xl font-headline font-semibold text-white">
                  Paso 4: {text.step4Title}
                </h3>
                <p className="text-xs text-gray-400 font-body max-w-xl">
                  {text.step4Desc}
                </p>
              </div>

              {/* Dynamic stats metrics charts displays */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Visual SVG indicator */}
                <div className="bg-[#0a0a14] border border-[#ffe04a]/30 p-5 rounded space-y-4">
                  <h4 className="font-label text-xs font-bold text-white uppercase tracking-wider">
                    {text.globalCompliance}
                  </h4>

                  <div className="flex items-center gap-6 justify-center py-4">
                    {/* Circle dial representation */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="56" cy="56" r="48" fill="transparent" stroke="#222" strokeWidth="6" />
                        <circle cx="56" cy="56" r="48" fill="transparent" stroke="#00ffcc" strokeWidth="6" 
                          strokeDasharray="301.59" strokeDashoffset="24.12" className="transition-all duration-1000" />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-2xl font-bold font-headline block">92%</span>
                        <span className="text-[8px] font-mono text-gray-500 uppercase">RATING</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="w-2.5 h-2.5 bg-[#00ffcc] rounded-full"></span>
                        <span>{lang === 'es' ? 'Firma Digital' : 'Biometric Key'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="w-2.5 h-2.5 bg-[#ffe04a] rounded-full"></span>
                        <span>{lang === 'es' ? 'Mapeo Recurso' : 'Resource Alignment'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent system Alerts log row */}
                <div className="bg-[#141424] border border-gray-800 p-5 rounded space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="font-label text-xs font-bold text-[#ff2d78] uppercase tracking-wider mb-3">
                      {text.recentAlerts}
                    </h4>

                    <div className="space-y-2 max-h-[140px] overflow-y-auto">
                      <div className="p-2.5 bg-black/40 rounded border border-gray-800/80 flex items-center justify-between text-xs font-mono">
                        <span className="text-gray-300">Biometric seal linked</span>
                        <span className="text-[#00ffcc] font-bold">STABLE</span>
                      </div>
                      <div className="p-2.5 bg-black/40 rounded border border-gray-800/80 flex items-center justify-between text-xs font-mono">
                        <span className="text-gray-300">Objective-Class sync</span>
                        <span className="text-[#00ffcc] font-bold">ALIGNED</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] text-gray-500 font-mono italic block text-right">
                    PLANEA security protocols certified
                  </span>
                </div>

              </div>

              {/* Complete state */}
              <div className="p-5 bg-[#ff2d78]/5 border border-[#ff2d78]/20 rounded-md space-y-3">
                <p className="text-xs text-gray-300 font-body leading-relaxed">
                  {text.simCompletedDesc}
                </p>

                <div className="flex gap-3 pt-1">
                  <button 
                    type="button" 
                    onClick={handlePrevStep}
                    className="border border-gray-700 text-gray-400 font-label font-bold text-xs tracking-wider uppercase px-4 py-2.5 rounded-sm hover:text-white hover:bg-gray-800 transition-all"
                  >
                    {text.back}
                  </button>

                  <button 
                    type="button" 
                    onClick={handleGenerateFinalReport}
                    className="bg-[#ff2d78] text-white font-label font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-[#ff2d78] hover:shadow-[0_0_12px_#ff2d78] transition-all px-6 py-2.5 rounded-sm flex-1 flex items-center justify-center gap-2"
                  >
                    <span>{text.generateReport}</span>
                    <ArrowRight className="w-4 h-4 animate-bounce" />
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* PASO 5: Exquisite Holographic Diploma Certificate */}
          {trainingState.currentStep === 5 && (
            <div className="space-y-6 animate-fadeIn text-center max-w-2xl mx-auto">
              
              <div className="space-y-2">
                <span className="text-2xl font-black text-[#ff2d78] drop-shadow-[0_0_8px_#ff2d78] uppercase tracking-widest block font-headline">
                  {text.congratulations}
                </span>
                <p className="text-xs text-gray-400 font-body italic">
                  {text.step5Title}
                </p>
              </div>

              {/* Holographic physical diploma box card */}
              <div className="relative border-4 border-double border-[#ff2d78]/50 bg-[#0f0f1d] p-6 md:p-8 rounded shadow-[0_0_24px_rgba(255,45,120,0.3)] overflow-hidden text-center group">
                
                {/* Hologram glimmer scanning glow line moving horizontally across cardboard */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00ffcc]/10 to-transparent w-[30%] -skew-x-12 -translate-x-[150%] group-hover:translate-x-[400%] transition-transform duration-[1800ms] pointer-events-none"></div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 border-b border-gray-800 pb-3">
                    <span>SERIAL: PL_ONB_042</span>
                    <span>VERIFICATION SECURE AUTH: OK</span>
                  </div>

                  <h4 className="text-xl md:text-2xl font-bold text-[#00ffcc] uppercase tracking-wider font-headline py-1">
                    {text.step5Subtitle}
                  </h4>

                  <span className="text-xs text-gray-400 italic font-body block">{text.authorityGrant}</span>

                  <span className="text-2xl md:text-3xl font-black font-headline text-white py-1 block">
                    {trainingState.username || 'trainee@planea.edu'}
                  </span>

                  <p className="text-xs text-gray-400 font-body leading-relaxed max-w-lg mx-auto py-2">
                    {text.certMotto}
                  </p>

                  {/* QR Code and digital symbols */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center pt-4 border-t border-gray-800/40">
                    <div className="text-left font-mono text-[9px] text-gray-500 space-y-1 col-span-2">
                      <div>DATE: 2026-05-23</div>
                      <div>GRADE: HONORS (92%)</div>
                      <div>STAMP: COMPLIATOR_SEAL</div>
                    </div>

                    {/* QR Code representation representation */}
                    <div className="flex flex-col items-center justify-center p-2 bg-white rounded border border-gray-200">
                      <QrCode className="w-10 h-10 text-black" />
                      <span className="text-[7px] font-mono font-bold text-gray-500 mt-1 select-none">PLANEA VERIFIED</span>
                    </div>

                    <div className="text-right text-[10px] font-mono font-bold text-[#00ffcc] uppercase tracking-widest">
                      {text.scanToVerify}
                    </div>
                  </div>
                </div>

              </div>

              {/* Action commands */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <button 
                  onClick={handleExportCertPdf}
                  className={`flex-1 py-3 px-4 font-label font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 transition-all ${
                    certDownloaded 
                      ? 'bg-transparent border border-[#00ffcc] text-[#00ffcc]' 
                      : 'bg-[#ff2d78] text-white hover:bg-white hover:text-[#ff2d78] hover:shadow-[0_0_12px_#ff2d78]'
                  }`}
                >
                  {certDownloaded ? <Check className="w-4.5 h-4.5" /> : <Download className="w-4.5 h-4.5" />}
                  <span>{certDownloaded ? (lang === 'es' ? 'EXPORTADO COMPLETO' : 'SUCCESS EXPORTED') : text.downloadCert}</span>
                </button>

                <button 
                  onClick={handleResetTraining}
                  className="flex-1 bg-transparent border border-gray-800 text-gray-400 hover:text-white hover:border-gray-650 py-3 px-4 font-label font-bold text-xs uppercase tracking-wider rounded transition-all"
                >
                  {text.backDashboard}
                </button>
              </div>

            </div>
          )}

        </div>

      </section>

    </div>
  );
}

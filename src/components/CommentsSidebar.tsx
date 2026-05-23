import { useState } from 'react';
import { Comment, Reply } from '../types';
import { 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Clock, 
  CornerDownRight, 
  Plus, 
  X,
  AlertCircle
} from 'lucide-react';

interface CommentsSidebarProps {
  comments: Comment[];
  setComments: (comments: Comment[]) => void;
  focusedCategory: string | null;
  setFocusedCategory: (category: 'objetivos' | 'contenidos' | 'actividades' | 'general' | null) => void;
}

export default function CommentsSidebar({
  comments,
  setComments,
  focusedCategory,
  setFocusedCategory
}: CommentsSidebarProps) {
  
  // New main comment state
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentStatus, setNewCommentStatus] = useState<boolean>(false); // false = pendiente, true = resuelto
  const [newCommentCategory, setNewCommentCategory] = useState<'objetivos' | 'contenidos' | 'actividades' | 'general'>('general');

  // Inline replies state
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Count active threads
  const activeThreadsCount = comments.length;

  // Toggle Resolution state of a comment
  const handleToggleResolve = (id: string) => {
    setComments(
      comments.map(c => {
        if (c.id === id) {
          return { ...c, isResolved: !c.isResolved };
        }
        return c;
      })
    );
  };

  // Submit Reply to comment
  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;
    
    setComments(
      comments.map(c => {
        if (c.id === commentId) {
          const newReply: Reply = {
            id: `rep-${Date.now()}`,
            author: 'Dra. Elena Rodríguez',
            avatar: 'ER',
            role: 'Docente',
            text: replyText.trim(),
            timestamp: 'Hace unos instantes'
          };
          return {
            ...c,
            replies: [...(c.replies || []), newReply]
          };
        }
        return c;
      })
    );

    setReplyText('');
    setActiveReplyId(null);
  };

  // Submit main comment
  const handleAddComment = () => {
    if (!newCommentText.trim()) return;

    const newComm: Comment = {
      id: `comm-${Date.now()}`,
      author: 'Dr. Ricardo Castillo', // Let's pretend to play the Coordinator role
      avatar: 'RC',
      role: 'Coordinador Académico',
      category: newCommentCategory,
      text: newCommentText.trim(),
      timestamp: 'Justo ahora',
      isResolved: newCommentStatus,
      replies: []
    };

    setComments([...comments, newComm]);
    setNewCommentText('');
    // Switch to focused view of added comment
    setFocusedCategory(newCommentCategory);
  };

  // Filter comments based on focused category toggle
  const filteredComments = focusedCategory 
    ? comments.filter(c => c.category === focusedCategory)
    : comments;

  return (
    <aside className="w-[400px] bg-white border-l border-[#c2c6d3] flex flex-col h-full shadow-lg z-30 shrink-0 select-none">
      
      {/* Title block */}
      <div className="p-6 border-b border-[#c2c6d3]/40 bg-gray-50/50">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-display font-semibold text-[#111c2d] flex items-center gap-2">
            <MessageSquare className="text-[#00346f] w-5 h-5 fill-current" />
            <span>Feedback y Revisión</span>
          </h3>
          {focusedCategory && (
            <button 
              onClick={() => setFocusedCategory(null)}
              className="px-2 py-0.5 bg-[#f0f3ff] text-[#00346f] text-[10px] font-bold rounded hover:bg-[#dee8ff] transition-all flex items-center gap-1 cursor-pointer"
            >
              Ver todos ({comments.length}) <X className="w-2.5 h-2.5" />
            </button>
          )}
        </div>
        <p className="text-xs text-[#737783] mt-1">
          {activeThreadsCount} threads de discusión activos {focusedCategory ? `en "${focusedCategory.toUpperCase()}"` : ''}
        </p>
      </div>

      {/* Discussion stream list */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6">
        {filteredComments.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-3">
            <div className="w-12 h-12 bg-[#dee8ff] rounded-full flex items-center justify-center mx-auto">
              <MessageSquare className="w-5 h-5 text-[#00346f]" />
            </div>
            <p className="text-xs font-semibold text-[#424751]">No hay comentarios en este segmento</p>
            <p className="text-[11px] text-[#737783]">Puedes agregar una observación académica en el panel de abajo.</p>
          </div>
        ) : (
          filteredComments.map((comm) => {
            const isCategoryObjetivos = comm.category === 'objetivos';
            const isCategoryContenidos = comm.category === 'contenidos';
            const isCategoryActividades = comm.category === 'actividades';

            // Category tag style
            let badgeBg = 'bg-gray-100 text-[#424751]';
            if (isCategoryObjetivos) badgeBg = 'bg-[#dee8ff] text-[#00346f]';
            if (isCategoryContenidos) badgeBg = 'bg-[#ffdad6] text-[#ba1a1a] border border-[#ffdad6]';
            if (isCategoryActividades) badgeBg = 'bg-[#d0e1fb] text-[#54647a]';

            return (
              <div key={comm.id} className="space-y-3 animate-fadeIn">
                
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 font-sans font-bold text-[10px] uppercase rounded-full ${badgeBg}`}>
                    {comm.category}
                  </span>
                  <span className="text-[10px] text-[#737783] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {comm.timestamp}
                  </span>
                </div>

                {/* Comment box card */}
                <div className={`p-4 bg-white rounded-xl border transition-all ${
                  comm.isResolved 
                    ? 'border-[#c2c6d3] bg-gray-50/50' 
                    : 'border-[#ba1a1a]/40 shadow-sm ring-1 ring-[#ba1a1a]/5'
                }`}>
                  <div className="flex items-center gap-3 mb-2">
                    {/* Stylized Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      comm.avatar === 'RC' 
                        ? 'bg-[#d0e1fb] text-[#00346f]' 
                        : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      {comm.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-xs text-[#111c2d]">{comm.author}</p>
                      <p className="text-[10px] text-[#737783]">{comm.role}</p>
                    </div>
                  </div>

                  <p className="text-xs text-[#111c2d] leading-relaxed mb-3 font-sans">
                    {comm.text}
                  </p>

                  <div className="flex items-center gap-4 text-[11px] font-bold border-t border-gray-100 pt-3">
                    <button 
                      onClick={() => {
                        setActiveReplyId(comm.id === activeReplyId ? null : comm.id);
                        setReplyText('');
                      }}
                      className="text-[#00346f] hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      Responder
                    </button>

                    <button 
                      onClick={() => handleToggleResolve(comm.id)}
                      className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors ${
                        comm.isResolved 
                          ? 'text-green-600 bg-green-50 hover:bg-green-100'
                          : 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                      }`}
                      title={comm.isResolved ? "Volver a marcar como pendiente" : "Marcar como resuelto"}
                    >
                      {comm.isResolved ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 fill-current text-green-600" />
                          <span>Resuelto</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                          <span>Pendiente</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Reply text entry */}
                  {activeReplyId === comm.id && (
                    <div className="mt-3 flex gap-2 items-center border-t border-gray-100 pt-3 animate-slideDown">
                      <input 
                        type="text" 
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Escribe una respuesta para el hilo..."
                        className="flex-grow p-2 text-[11px] border border-[#c2c6d3] rounded-lg outline-none focus:ring-1 focus:ring-[#00346f]"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddReply(comm.id)}
                      />
                      <button 
                        onClick={() => handleAddReply(comm.id)}
                        className="p-1 px-2.5 bg-[#00346f] text-white rounded-lg text-[10px] font-bold hover:opacity-90"
                      >
                        Enviar
                      </button>
                    </div>
                  )}

                  {/* Embedded peer replies */}
                  {comm.replies && comm.replies.length > 0 && (
                    <div className="mt-4 space-y-3 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                      {comm.replies.map((rep) => (
                        <div key={rep.id} className="flex gap-2">
                          <CornerDownRight className="w-3.5 h-3.5 text-[#737783] shrink-0 mt-1" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-1">
                              <span className="font-bold text-[10px] text-[#111c2d]">{rep.author}</span>
                              <span className="text-[9px] bg-[#d0e1fb] text-[#54647a] px-1 rounded">{rep.role}</span>
                              <span className="text-[9px] text-[#737783] ml-auto">{rep.timestamp}</span>
                            </div>
                            <p className="text-[11px] text-[#424751] font-sans leading-relaxed">
                              {rep.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

              </div>
            );
          })
        )}
      </div>

      {/* New comment input area */}
      <div className="p-6 bg-[#f0f3ff] border-t border-[#c2c6d3]">
        <div className="mb-3">
          <label className="font-sans font-semibold text-xs text-[#424751] block mb-1.5">
            Nueva Observación
          </label>
          <textarea 
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            className="w-full p-3 font-sans text-xs rounded-xl bg-white border border-[#c2c6d3] focus:ring-2 focus:ring-[#00346f] focus:ring-opacity-40 outline-none transition-all placeholder-gray-400 custom-scrollbar resize-none"
            placeholder="Añada una sugerencia o comentario específico aquí..."
            rows={3}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          {/* Controls */}
          <div className="flex gap-1">
            <select 
              value={newCommentStatus ? "resuelto" : "pendiente"}
              onChange={(e) => setNewCommentStatus(e.target.value === "resuelto")}
              className="bg-white border border-[#c2c6d3] rounded px-1.5 py-1 text-[10px] font-sans font-semibold text-[#424751] focus:ring-1 focus:ring-[#00346f] outline-none"
            >
              <option value="pendiente">Pendiente</option>
              <option value="resuelto">Resuelto</option>
            </select>

            <select 
              value={newCommentCategory}
              onChange={(e) => setNewCommentCategory(e.target.value as any)}
              className="bg-white border border-[#c2c6d3] rounded px-1.5 py-1 text-[10px] font-sans font-semibold text-[#424751] focus:ring-1 focus:ring-[#00346f] outline-none"
            >
              <option value="general">Sección: General</option>
              <option value="objetivos">Sección: Objetivos</option>
              <option value="contenidos">Sección: Contenidos</option>
              <option value="actividades">Sección: Actividades</option>
            </select>
          </div>

          {/* Submit */}
          <button 
            onClick={handleAddComment}
            disabled={!newCommentText.trim()}
            className="p-2 bg-[#00346f] text-white rounded-lg hover:opacity-95 transition-opacity flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Publicar observación"
            id="btn-submit-observation"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </aside>
  );
}

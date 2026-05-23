import { ChangeEvent, FormEvent, useState } from "react";
import { 
  BookOpen, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  GraduationCap, 
  Compass,
  Loader2
} from "lucide-react";
import { motion } from "motion/react";
import { UserSession } from "../types";

interface LoginScreenProps {
  onLoginSuccess: (session: UserSession) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Por favor, ingresa tu correo electrónico.");
      return;
    }
    if (!password) {
      setError("Por favor, ingresa tu contraseña institucional.");
      return;
    }

    if (isRegisterMode) {
      if (!name) {
        setError("Por favor, ingresa tu nombre completo.");
        return;
      }
      if (!confirmPassword) {
        setError("Por favor, confirma tu contraseña.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden.");
        return;
      }
      if (password.length < 8) {
        setError("La contraseña debe tener al menos 8 caracteres.");
        return;
      }

      setIsLoading(true);
      fetch('api/auth.php?action=register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password.trim()
        })
      })
      .then(async (res) => {
        setIsLoading(false);
        const data = await res.json().catch((err) => {
          console.error('JSON parse error:', err);
          return {};
        });

        if (res.ok && data.success) {
          setSuccess(data.message || "Usuario docente registrado con éxito. Ahora puedes iniciar sesión.");
          setError("");
          setIsRegisterMode(false);
          setName("");
          setPassword("");
          setConfirmPassword("");
        } else {
          setError(data.error || "No se pudo registrar el usuario. Intenta de nuevo más tarde.");
        }
      })
      .catch((err) => {
        console.error("Registration error:", err);
        setIsLoading(false);
        setError("Error de conexión. Verifica tu conexión a internet y vuelve a intentarlo.");
      });

      return;
    }

    setIsLoading(true);

    fetch('api/auth.php?action=login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        email: email.trim(),
        password: password.trim()
      })
    })
    .then(async (res) => {
      setIsLoading(false);
      const data = await res.json().catch((err) => {
        console.error('JSON parse error:', err);
        return {};
      });

      if (res.ok && data.success) {
        localStorage.setItem('planea_token', data.token);
        onLoginSuccess({
          email: data.user.email,
          name: data.user.nombre,
          institution: "Institución Educativa PLANEA"
        });
      } else {
        setError(data.error || "Credenciales incorrectas o error de servidor");
      }
    })
    .catch((err) => {
      console.error("Login error:", err);
      setIsLoading(false);
      setError("Error de conexión. Verifica tu conexión a internet y vuelve a intentarlo.");
    });
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-12 px-4 select-none overflow-hidden bg-[#f9f9ff]">
      {/* Decorative dots background integrated directly */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          backgroundImage: "radial-gradient(#d8e3fb 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Floating Side Graphic Background Decors (Desktop Only) */}
      <div className="hidden lg:block fixed -right-20 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none text-primary transform rotate-12">
        <GraduationCap size={440} strokeWidth={1} />
      </div>
      <div className="hidden lg:block fixed -left-16 bottom-10 opacity-5 pointer-events-none text-primary transform -rotate-[15deg]">
        <Compass size={330} strokeWidth={1} />
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-[480px] z-10 flex flex-col items-center"
      >
        {/* Branding Title Column */}
        <div className="text-center mb-10 w-full">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-[#004a99] p-3 rounded-full shadow-md flex items-center justify-center text-white">
              <BookOpen size={40} className="stroke-[1.75]" />
            </div>
            <h1 className="font-headline font-bold text-4xl text-[#00346f] ml-4 tracking-tight">
              PLANEA
            </h1>
          </div>
          <h2 className="font-headline font-semibold text-2xl text-[#111c2d] mb-2">
            Bienvenido a PLANEA
          </h2>
          <p className="font-body text-base text-[#424751] max-w-sm mx-auto">
            Ingresa tus credenciales para gestionar tus planificaciones
          </p>
        </div>

        {/* Login Card Panel */}
        <div 
          className="w-full bg-white/95 backdrop-blur-md rounded-xl border border-[#c2c6d3] p-8 md:p-10 shadow-[0px_4px_25px_rgba(0,0,0,0.04)]"
          style={{ backdropFilter: "blur(8px)" }}
        >
          <form onSubmit={handleSubmit} className="space-y-6" id="loginForm">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded border border-red-200">
                {error}
              </div>
            )}

            {/* Email Input Field */}
            <div className="space-y-2">
              <label 
                className="block font-body text-xs font-semibold text-[#111c2d] tracking-wider uppercase" 
                htmlFor="email"
              >
                Email
              </label>
              <div className="relative group">
                <Mail 
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737783] group-focus-within:text-[#00346f] transition-colors" 
                  size={20} 
                  strokeWidth={1.5}
                />
                <input 
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nombre@institucion.edu"
                  value={email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-[#f9f9ff] rounded-lg border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:outline-none focus:ring-0 transition-all text-sm text-[#111c2d] placeholder-[#737783]/60 font-body"
                />
              </div>
            </div>

            {isRegisterMode && (
              <div className="space-y-2">
                <label 
                  className="block font-body text-xs font-semibold text-[#111c2d] tracking-wider uppercase" 
                  htmlFor="name"
                >
                  Nombre completo
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Ana Gómez"
                  value={name}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  className="w-full h-12 pl-4 pr-4 bg-[#f9f9ff] rounded-lg border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:outline-none focus:ring-0 transition-all text-sm text-[#111c2d] placeholder-[#737783]/60 font-body"
                />
              </div>
            )}

            {/* Password Input Field with Forgot Link */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label 
                  className="block font-body text-xs font-semibold text-[#111c2d] tracking-wider uppercase" 
                  htmlFor="password"
                >
                  Contraseña
                </label>
                <button 
                  type="button"
                  onClick={() => alert("Por favor, ponte en contacto con el departamento de soporte de tu institución educativa para restablecer tu cuenta institucional.")}
                  className="font-body text-xs font-semibold text-[#00346f] hover:underline transition-all cursor-pointer"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative group">
                <Lock 
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737783] group-focus-within:text-[#00346f] transition-colors" 
                  size={20} 
                  strokeWidth={1.5}
                />
                <input 
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  className="w-full h-12 pl-12 pr-12 bg-[#f9f9ff] rounded-lg border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:outline-none focus:ring-0 transition-all text-sm text-[#111c2d] placeholder-[#737783]/60 font-body"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737783] hover:text-[#111c2d] transition-colors flex items-center justify-center p-1"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.5} />
                  ) : (
                    <Eye size={18} strokeWidth={1.5} />
                  )}
                </button>
              </div>

              {isRegisterMode && (
                <div className="space-y-2">
                  <label 
                    className="block font-body text-xs font-semibold text-[#111c2d] tracking-wider uppercase" 
                    htmlFor="confirmPassword"
                  >
                    Confirmar contraseña
                  </label>
                  <div className="relative group">
                    <Lock 
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737783] group-focus-within:text-[#00346f] transition-colors" 
                      size={20} 
                      strokeWidth={1.5}
                    />
                    <input 
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                      className="w-full h-12 pl-12 pr-12 bg-[#f9f9ff] rounded-lg border-b-2 border-[#c2c6d3] focus:border-[#00346f] focus:outline-none focus:ring-0 transition-all text-sm text-[#111c2d] placeholder-[#737783]/60 font-body"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Remember Me Option */}
            <div className="flex items-center space-x-2">
              <input 
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4 rounded border-[#c2c6d3] text-[#00346f] focus:ring-[#00346f]"
              />
              <label 
                htmlFor="remember"
                className="font-body text-xs text-[#424751] cursor-pointer"
              >
                Recordar mi sesión en este dispositivo
              </label>
            </div>

            {/* Iniciar Sesión / Registro Action Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full h-12 bg-[#00346f] hover:bg-[#004a99] text-white font-body text-sm font-semibold rounded-lg shadow-sm active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-80 disabled:cursor-wait`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Cargando...
                </>
              ) : (
                <>
                  {isRegisterMode ? 'Registrar docente' : 'Iniciar Sesión'}
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </>
              )}
            </button>
          </form>
          {success && (
            <div className="mt-4 p-3 bg-emerald-50 text-emerald-700 text-sm rounded border border-emerald-200">
              {success}
            </div>
          )}
        </div>

        {/* Footer Contact Metadata */}
        <footer className="mt-8 text-center px-4">
          <p className="font-body text-xs text-[#424751] bg-[#e7eeff] px-6 py-3 rounded-full inline-block font-medium">
            {isRegisterMode ? (
              <>¿Ya tienes cuenta? <button type="button" onClick={() => { setIsRegisterMode(false); setError(""); setSuccess(""); }} className="text-[#00346f] font-semibold hover:underline">Inicia sesión</button></>
            ) : (
              <>¿No tienes cuenta? <button type="button" onClick={() => { setIsRegisterMode(true); setError(""); setSuccess(""); }} className="text-[#00346f] font-semibold hover:underline">Regístrate como docente</button></>
            )}
          </p>
          <div className="mt-4 text-xs text-[#5f687a] px-4 leading-relaxed">
            Al registrarte se generará un usuario con rol <strong>docente</strong>. Si deseas que este usuario tenga permisos administrativos, cambia el valor de <code>rol</code> a <code>admin</code> en la tabla <code>usuarios</code> de la base de datos.
          </div>
          <div className="mt-8 opacity-40 flex justify-center gap-8 text-xs font-semibold tracking-widest text-[#111c2d]">
            <span>INSTITUCIÓN EDUCATIVA</span>
            <span>•</span>
            <span>V. 2024.1.0</span>
          </div>
        </footer>
      </motion.main>
    </div>
  );
}

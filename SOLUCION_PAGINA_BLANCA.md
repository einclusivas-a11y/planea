# 🔴 SOLUCIÓN: Página en blanco en curriculum.free.nf

## ¿Por qué pasa esto?

El servidor está sirviendo el `index.html` **incorrecto** (el de desarrollo), 
que apunta a `/src/main.tsx`. Ese archivo no existe en el servidor, 
por eso la página queda en blanco.

### HTML incorrecto (el que está subido ahora):
```html
<script type="module" src="/src/main.tsx"></script>  ← NO EXISTE en el servidor
```

### HTML correcto (el de `dist/index.html`):
```html
<script type="module" src="/assets/index-Cnqb1AEf.js"></script>  ← compilado ✅
```

---

## ✅ Solución: Subir los archivos correctos

### Paso 1: Regenerar el build (opcional si ya tienes dist/)
```bash
npm run build
```

### Paso 2: Subir por FTP a htdocs/

Sube EXACTAMENTE estos archivos/carpetas de `dist/` al `htdocs/` del servidor:

| Archivo local (en tu PC) | Destino en el servidor |
|---|---|
| `dist/index.html` | `htdocs/index.html` ← REEMPLAZA el actual |
| `dist/assets/` (carpeta completa) | `htdocs/assets/` |
| `dist/.htaccess` | `htdocs/.htaccess` ← REEMPLAZA el actual |

### Paso 3: Verificar que NO subiste estos archivos a htdocs/
- ❌ `src/` (carpeta de desarrollo)
- ❌ `node_modules/`
- ❌ `package.json`
- ❌ El `index.html` de la raíz del proyecto (NO el de dist/)

---

## 🗂️ Estructura correcta en el servidor

```
htdocs/
├── index.html        ← viene de dist/index.html
├── .htaccess         ← viene de dist/.htaccess  
├── assets/
│   ├── index-Cnqb1AEf.js
│   └── index-CI42SbsV.css
└── api/
    ├── db.php
    ├── auth.php
    └── (otros archivos PHP)
```

---

## 🔧 Verificación rápida

Después de subir los archivos, abre en el navegador:
- `http://curriculum.free.nf/assets/index-Cnqb1AEf.js` → debe descargar/mostrar código JS
- `http://curriculum.free.nf/` → debe mostrar la app de PLANEA

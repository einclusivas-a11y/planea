import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon, ChevronUp, ChevronDown } from 'lucide-react';
import { ImagenClase } from '../types';

interface Fase4Props {
  imagenesClases: ImagenClase[];
  onImagenesChange: (imagenes: ImagenClase[]) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const Fase4_ImageGallery: React.FC<Fase4Props> = ({
  imagenesClases,
  onImagenesChange,
  onNext,
  onPrevious,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [claseNumero, setClaseNumero] = useState(1);
  const [tipoImagen, setTipoImagen] = useState<'dibujo' | 'foto' | 'tabla' | 'ejemplo' | 'otro'>('foto');
  const [descripcion, setDescripcion] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = [...e.dataTransfer.files];
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          setPreviewUrl(ev.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPreviewUrl(ev.target?.result as string);
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const agregarImagen = () => {
    if (!previewUrl) {
      alert('Por favor selecciona una imagen');
      return;
    }

    const nuevaImagen: ImagenClase = {
      id: Date.now(),
      actividadId: undefined,
      claseNumero,
      tipo: tipoImagen,
      ruta: previewUrl,
      descripcion,
      ordenamiento: imagenesClases.filter(i => i.claseNumero === claseNumero).length + 1,
    };

    onImagenesChange([...imagenesClases, nuevaImagen]);
    setPreviewUrl(null);
    setDescripcion('');
    setTipoImagen('foto');
  };

  const eliminarImagen = (id: number) => {
    onImagenesChange(imagenesClases.filter(img => img.id !== id));
  };

  const moverImagen = (id: number, direccion: 'arriba' | 'abajo') => {
    const imagen = imagenesClases.find(img => img.id === id);
    if (!imagen) return;

    const imagenesDelClase = imagenesClases.filter(img => img.claseNumero === imagen.claseNumero);
    const indiceActual = imagenesDelClase.findIndex(img => img.id === id);

    if (direccion === 'arriba' && indiceActual > 0) {
      const imagenAnterior = imagenesDelClase[indiceActual - 1];
      const nuevasImagenes = imagenesClases.map(img => {
        if (img.id === id) return { ...img, ordenamiento: imagenAnterior.ordenamiento };
        if (img.id === imagenAnterior.id) return { ...img, ordenamiento: imagen.ordenamiento };
        return img;
      });
      onImagenesChange(nuevasImagenes);
    } else if (direccion === 'abajo' && indiceActual < imagenesDelClase.length - 1) {
      const imagenSiguiente = imagenesDelClase[indiceActual + 1];
      const nuevasImagenes = imagenesClases.map(img => {
        if (img.id === id) return { ...img, ordenamiento: imagenSiguiente.ordenamiento };
        if (img.id === imagenSiguiente.id) return { ...img, ordenamiento: imagen.ordenamiento };
        return img;
      });
      onImagenesChange(nuevasImagenes);
    }
  };

  const clasesConImagenes = new Set(imagenesClases.map(img => img.claseNumero));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Fase 4: Galería de Imágenes</h2>
        <p className="text-gray-600 mt-1">
          Sube imágenes para cada clase: trabajos de estudiantes, pizarras, tablas, ejemplos
        </p>
      </div>

      {/* Zona de carga */}
      <div className="bg-white rounded-lg border-2 border-dashed border-blue-300 p-8">
        <div
          className={`transition-colors ${
            dragActive ? 'bg-blue-50 border-blue-500' : ''
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center space-y-3">
            <ImageIcon className="w-12 h-12 text-blue-500" />
            <div className="text-center">
              <p className="font-semibold text-gray-900">Arrastra imágenes aquí o</p>
              <label className="text-blue-600 cursor-pointer hover:underline">
                selecciona una imagen
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-sm text-gray-500">PNG, JPG, GIF - Máx 10MB</p>
          </div>
        </div>
      </div>

      {/* Preview */}
      {previewUrl && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <img src={previewUrl} alt="Preview" className="w-full h-64 object-contain rounded" />
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Clase/Semana
                </label>
                <input
                  type="number"
                  min="1"
                  max="52"
                  value={claseNumero}
                  onChange={(e) => setClaseNumero(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo de Imagen
                </label>
                <select
                  value={tipoImagen}
                  onChange={(e) => setTipoImagen(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="foto">📸 Fotografía</option>
                  <option value="dibujo">🎨 Dibujo</option>
                  <option value="tabla">📊 Tabla/Gráfico</option>
                  <option value="ejemplo">📝 Ejemplo</option>
                  <option value="otro">📋 Otro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="¿Qué muestra esta imagen?"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  rows={3}
                />
              </div>

              <button
                onClick={agregarImagen}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                <Upload className="inline w-4 h-4 mr-2" />
                Agregar Imagen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Galerías por clase */}
      {clasesConImagenes.size > 0 && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Imágenes Agregadas</h3>
          {Array.from(clasesConImagenes)
            .sort()
            .map((clase) => (
              <div key={clase} className="bg-white rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Clase/Semana {clase}</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagenesClases
                    .filter((img) => img.claseNumero === clase)
                    .sort((a, b) => a.ordenamiento - b.ordenamiento)
                    .map((img, idx, arr) => (
                      <div key={img.id} className="relative group">
                        <img
                          src={img.ruta}
                          alt={img.descripcion}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg transition flex items-center justify-center gap-2">
                          {idx > 0 && (
                            <button
                              onClick={() => moverImagen(img.id, 'arriba')}
                              className="opacity-0 group-hover:opacity-100 transition bg-white rounded-full p-1"
                              title="Mover arriba"
                            >
                              <ChevronUp className="w-4 h-4 text-gray-700" />
                            </button>
                          )}
                          {idx < arr.length - 1 && (
                            <button
                              onClick={() => moverImagen(img.id, 'abajo')}
                              className="opacity-0 group-hover:opacity-100 transition bg-white rounded-full p-1"
                              title="Mover abajo"
                            >
                              <ChevronDown className="w-4 h-4 text-gray-700" />
                            </button>
                          )}
                          <button
                            onClick={() => eliminarImagen(img.id)}
                            className="opacity-0 group-hover:opacity-100 transition bg-red-500 rounded-full p-1"
                            title="Eliminar"
                          >
                            <X className="w-4 h-4 text-white" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 truncate" title={img.descripcion}>
                          {img.tipo} - {img.descripcion || 'Sin descripción'}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Info box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Consejo:</strong> Organiza tus imágenes por clase/semana para que los estudiantes
          vean ejemplos reales de lo que han trabajado en cada sesión.
        </p>
      </div>

      {/* Botones de navegación */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={onPrevious}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          ← Anterior
        </button>
        <div className="flex-1" />
        <button
          onClick={onNext}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
};

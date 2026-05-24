import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search, Dog, Calendar, User, Weight, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mascotasApi } from '@/lib/api';

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  peso: string;
  dueno: string;
  telefono: string;
  ultima_visita: string;
}

export default function Mascotas() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [mascotaEditando, setMascotaEditando] = useState<Mascota | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Cargar mascotas al montar el componente
  useEffect(() => {
    cargarMascotas();
  }, []);

  const cargarMascotas = async () => {
    setLoading(true);
    setError(null);
    
    const response = await mascotasApi.getAll();
    
    if (response.error) {
      setError(response.error);
      // Datos de fallback si la API no responde
      setMascotas([
        { id: 1, nombre: 'Max', especie: 'Perro', raza: 'Labrador', edad: 3, peso: '28 kg', dueno: 'María González', telefono: '300-111-2222', ultima_visita: '2024-01-15' },
        { id: 2, nombre: 'Luna', especie: 'Gato', raza: 'Siamés', edad: 2, peso: '4.5 kg', dueno: 'Carlos Rodríguez', telefono: '300-222-3333', ultima_visita: '2024-02-01' },
      ]);
    } else if (response.data) {
      setMascotas(response.data);
    }
    
    setLoading(false);
  };

  const mascotasFiltradas = mascotas.filter(
    (m) =>
      m.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      m.dueno.toLowerCase().includes(busqueda.toLowerCase()) ||
      m.especie.toLowerCase().includes(busqueda.toLowerCase()) ||
      m.raza.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleAgregar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nuevaMascota = {
      nombre: formData.get('nombre') as string,
      especie: formData.get('especie') as string,
      raza: formData.get('raza') as string,
      edad: parseInt(formData.get('edad') as string) || 0,
      peso: formData.get('peso') as string,
      dueno: formData.get('dueno') as string,
      telefono: formData.get('telefono') as string,
      ultimaVisita: formData.get('ultimaVisita') as string,
    };

    const response = await mascotasApi.create(nuevaMascota);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarMascotas();
      setIsDialogOpen(false);
      alert('Mascota creada exitosamente');
    }
  };

  const handleEditar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!mascotaEditando) return;
    
    const formData = new FormData(e.currentTarget);
    const mascotaActualizada = {
      id: mascotaEditando.id,
      nombre: formData.get('nombre') as string,
      especie: formData.get('especie') as string,
      raza: formData.get('raza') as string,
      edad: parseInt(formData.get('edad') as string) || 0,
      peso: formData.get('peso') as string,
      dueno: formData.get('dueno') as string,
      telefono: formData.get('telefono') as string,
      ultimaVisita: formData.get('ultimaVisita') as string,
    };

    const response = await mascotasApi.update(mascotaActualizada);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarMascotas();
      setMascotaEditando(null);
      setIsDialogOpen(false);
      alert('Mascota actualizada exitosamente');
    }
  };

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar esta mascota?')) return;
    
    const response = await mascotasApi.delete(id);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarMascotas();
      alert('Mascota eliminada exitosamente');
    }
  };

  const getEspecieIcon = () => {
    return <Dog className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Dog className="w-8 h-8 text-[#6B8E9F]" />
            <h1 className="text-3xl font-bold text-gray-800">Gestión de Mascotas</h1>
          </div>
          <p className="text-gray-600">Administra el registro de mascotas de la veterinaria.</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="text-sm">{error}</p>
            <p className="text-xs mt-1">Mostrando datos de ejemplo. Verifica que tu API PHP esté funcionando.</p>
          </div>
        )}

        {/* Actions Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            {/* Buttons */}
            <div className="flex gap-3">
              <Dialog open={isDialogOpen && !mascotaEditando} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-[#6B8E9F] hover:bg-[#5a7a89] text-white flex items-center gap-2 transition-all duration-300 hover:scale-105"
                    onClick={() => setMascotaEditando(null)}
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Agregar Nueva Mascota</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAgregar} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre</Label>
                      <Input id="nombre" name="nombre" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="especie">Especie</Label>
                        <Input id="especie" name="especie" placeholder="Perro, Gato, etc." required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="raza">Raza</Label>
                        <Input id="raza" name="raza" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="edad">Edad (años)</Label>
                        <Input id="edad" name="edad" type="number" min="0" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="peso">Peso</Label>
                        <Input id="peso" name="peso" placeholder="ej: 10 kg" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dueno">Nombre del Dueño</Label>
                      <Input id="dueno" name="dueno" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono del Dueño</Label>
                      <Input id="telefono" name="telefono" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ultimaVisita">Última Visita</Label>
                      <Input id="ultimaVisita" name="ultimaVisita" type="date" required />
                    </div>
                    <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                      Guardar Mascota
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar mascota..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Loader2 className="w-8 h-8 text-[#6B8E9F] animate-spin mx-auto mb-4" />
            <p className="text-gray-500">Cargando mascotas...</p>
          </div>
        )}

        {/* Table */}
        {!loading && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mascota</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Especie / Raza</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Edad / Peso</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Dueño</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Última Visita</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mascotasFiltradas.map((mascota, index) => (
                    <tr
                      key={mascota.id}
                      className={`hover:bg-[#6B8E9F]/5 transition-colors duration-200 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-600">#{mascota.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#6B8E9F]/10 rounded-full flex items-center justify-center text-[#6B8E9F]">
                            {getEspecieIcon()}
                          </div>
                          <p className="font-medium text-gray-800">{mascota.nombre}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="text-sm text-gray-800">{mascota.especie}</p>
                          <p className="text-sm text-gray-500">{mascota.raza}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4 text-[#6B8E9F]" />
                            {mascota.edad} años
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Weight className="w-4 h-4 text-[#6B8E9F]" />
                            {mascota.peso}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <User className="w-4 h-4 text-[#6B8E9F]" />
                            {mascota.dueno}
                          </div>
                          <p className="text-sm text-gray-500">{mascota.telefono}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{mascota.ultima_visita}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <Dialog open={isDialogOpen && mascotaEditando?.id === mascota.id} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                              <button
                                onClick={() => setMascotaEditando(mascota)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                title="Editar"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px]">
                              <DialogHeader>
                                <DialogTitle>Editar Mascota</DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleEditar} className="space-y-4 mt-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-nombre">Nombre</Label>
                                  <Input id="edit-nombre" name="nombre" defaultValue={mascotaEditando?.nombre} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-especie">Especie</Label>
                                    <Input id="edit-especie" name="especie" defaultValue={mascotaEditando?.especie} required />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-raza">Raza</Label>
                                    <Input id="edit-raza" name="raza" defaultValue={mascotaEditando?.raza} required />
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-edad">Edad (años)</Label>
                                    <Input id="edit-edad" name="edad" type="number" min="0" defaultValue={mascotaEditando?.edad} required />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-peso">Peso</Label>
                                    <Input id="edit-peso" name="peso" defaultValue={mascotaEditando?.peso} required />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-dueno">Nombre del Dueño</Label>
                                  <Input id="edit-dueno" name="dueno" defaultValue={mascotaEditando?.dueno} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-telefono">Teléfono del Dueño</Label>
                                  <Input id="edit-telefono" name="telefono" defaultValue={mascotaEditando?.telefono} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-ultimaVisita">Última Visita</Label>
                                  <Input id="edit-ultimaVisita" name="ultimaVisita" type="date" defaultValue={mascotaEditando?.ultima_visita} required />
                                </div>
                                <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                                  Actualizar Mascota
                                </Button>
                              </form>
                            </DialogContent>
                          </Dialog>
                          <button
                            onClick={() => handleEliminar(mascota.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {mascotasFiltradas.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No se encontraron mascotas.</p>
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {!loading && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Total Mascotas</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{mascotas.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Perros</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{mascotas.filter(m => m.especie.toLowerCase() === 'perro').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Gatos</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{mascotas.filter(m => m.especie.toLowerCase() === 'gato').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Otras Especies</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{mascotas.filter(m => !['perro', 'gato'].includes(m.especie.toLowerCase())).length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

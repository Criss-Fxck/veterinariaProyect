import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search, Calendar, Clock, User, Stethoscope, Loader2 } from 'lucide-react';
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
import { citasApi } from '@/lib/api';

interface Cita {
  id: number;
  mascota: string;
  dueno: string;
  doctor: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: 'Pendiente' | 'Completada' | 'Cancelada';
}

export default function Citas() {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [citaEditando, setCitaEditando] = useState<Cita | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Cargar citas al montar el componente
  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas = async () => {
    setLoading(true);
    setError(null);
    
    const response = await citasApi.getAll();
    
    if (response.error) {
      setError(response.error);
      // Datos de fallback si la API no responde
      setCitas([
        { id: 1, mascota: 'Max', dueno: 'María González', doctor: 'Juan Pérez', fecha: '2024-02-20', hora: '09:00', motivo: 'Vacunación', estado: 'Pendiente' },
        { id: 2, mascota: 'Luna', dueno: 'Carlos Rodríguez', doctor: 'María García', fecha: '2024-02-20', hora: '10:30', motivo: 'Consulta general', estado: 'Pendiente' },
      ]);
    } else if (response.data) {
      setCitas(response.data);
    }
    
    setLoading(false);
  };

  const citasFiltradas = citas.filter(
    (c) =>
      c.mascota.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.dueno.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.doctor.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleAgregar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nuevaCita = {
      mascota: formData.get('mascota') as string,
      dueno: formData.get('dueno') as string,
      doctor: formData.get('doctor') as string,
      fecha: formData.get('fecha') as string,
      hora: formData.get('hora') as string,
      motivo: formData.get('motivo') as string,
      estado: 'Pendiente' as const,
    };

    const response = await citasApi.create(nuevaCita);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarCitas();
      setIsDialogOpen(false);
      alert('Cita creada exitosamente');
    }
  };

  const handleEditar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!citaEditando) return;
    
    const formData = new FormData(e.currentTarget);
    const citaActualizada = {
      id: citaEditando.id,
      mascota: formData.get('mascota') as string,
      dueno: formData.get('dueno') as string,
      doctor: formData.get('doctor') as string,
      fecha: formData.get('fecha') as string,
      hora: formData.get('hora') as string,
      motivo: formData.get('motivo') as string,
      estado: formData.get('estado') as Cita['estado'],
    };

    const response = await citasApi.update(citaActualizada);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarCitas();
      setCitaEditando(null);
      setIsDialogOpen(false);
      alert('Cita actualizada exitosamente');
    }
  };

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar esta cita?')) return;
    
    const response = await citasApi.delete(id);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarCitas();
      alert('Cita eliminada exitosamente');
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-700';
      case 'Completada':
        return 'bg-green-100 text-green-700';
      case 'Cancelada':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-[#6B8E9F]" />
            <h1 className="text-3xl font-bold text-gray-800">Gestión de Citas</h1>
          </div>
          <p className="text-gray-600">Administra las citas programadas de la veterinaria.</p>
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
              <Dialog open={isDialogOpen && !citaEditando} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-[#6B8E9F] hover:bg-[#5a7a89] text-white flex items-center gap-2 transition-all duration-300 hover:scale-105"
                    onClick={() => setCitaEditando(null)}
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Agregar Nueva Cita</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAgregar} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="mascota">Nombre de la Mascota</Label>
                      <Input id="mascota" name="mascota" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dueno">Nombre del Dueño</Label>
                      <Input id="dueno" name="dueno" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="doctor">Doctor</Label>
                      <Input id="doctor" name="doctor" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fecha">Fecha</Label>
                        <Input id="fecha" name="fecha" type="date" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hora">Hora</Label>
                        <Input id="hora" name="hora" type="time" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motivo">Motivo</Label>
                      <Input id="motivo" name="motivo" required />
                    </div>
                    <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                      Guardar Cita
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar cita..."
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
            <p className="text-gray-500">Cargando citas...</p>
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
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mascota / Dueño</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Doctor</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Fecha y Hora</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Motivo</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Estado</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {citasFiltradas.map((cita, index) => (
                    <tr
                      key={cita.id}
                      className={`hover:bg-[#6B8E9F]/5 transition-colors duration-200 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-600">#{cita.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#6B8E9F]/10 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-[#6B8E9F]" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{cita.mascota}</p>
                            <p className="text-sm text-gray-500">{cita.dueno}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-[#6B8E9F]" />
                          <span className="text-sm text-gray-600">{cita.doctor}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4 text-[#6B8E9F]" />
                            {cita.fecha}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4 text-[#6B8E9F]" />
                            {cita.hora}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{cita.motivo}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(cita.estado)}`}>
                          {cita.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <Dialog open={isDialogOpen && citaEditando?.id === cita.id} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                              <button
                                onClick={() => setCitaEditando(cita)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                title="Editar"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px]">
                              <DialogHeader>
                                <DialogTitle>Editar Cita</DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleEditar} className="space-y-4 mt-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-mascota">Nombre de la Mascota</Label>
                                  <Input id="edit-mascota" name="mascota" defaultValue={citaEditando?.mascota} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-dueno">Nombre del Dueño</Label>
                                  <Input id="edit-dueno" name="dueno" defaultValue={citaEditando?.dueno} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-doctor">Doctor</Label>
                                  <Input id="edit-doctor" name="doctor" defaultValue={citaEditando?.doctor} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-fecha">Fecha</Label>
                                    <Input id="edit-fecha" name="fecha" type="date" defaultValue={citaEditando?.fecha} required />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-hora">Hora</Label>
                                    <Input id="edit-hora" name="hora" type="time" defaultValue={citaEditando?.hora} required />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-motivo">Motivo</Label>
                                  <Input id="edit-motivo" name="motivo" defaultValue={citaEditando?.motivo} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-estado">Estado</Label>
                                  <select
                                    id="edit-estado"
                                    name="estado"
                                    defaultValue={citaEditando?.estado}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#6B8E9F]"
                                  >
                                    <option value="Pendiente">Pendiente</option>
                                    <option value="Completada">Completada</option>
                                    <option value="Cancelada">Cancelada</option>
                                  </select>
                                </div>
                                <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                                  Actualizar Cita
                                </Button>
                              </form>
                            </DialogContent>
                          </Dialog>
                          <button
                            onClick={() => handleEliminar(cita.id)}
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
            {citasFiltradas.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No se encontraron citas.</p>
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {!loading && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Total Citas</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{citas.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Pendientes</p>
              <p className="text-3xl font-bold text-yellow-600">{citas.filter(c => c.estado === 'Pendiente').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Completadas</p>
              <p className="text-3xl font-bold text-green-600">{citas.filter(c => c.estado === 'Completada').length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Canceladas</p>
              <p className="text-3xl font-bold text-red-600">{citas.filter(c => c.estado === 'Cancelada').length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

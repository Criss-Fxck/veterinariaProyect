import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Search, Stethoscope, Mail, Phone, Loader2 } from 'lucide-react';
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
import { doctoresApi } from '@/lib/api';

interface Doctor {
  id: number;
  nombre: string;
  apellido: string;
  especialidad: string;
  email: string;
  telefono: string;
  horario: string;
}

export default function Doctores() {
  const [doctores, setDoctores] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [doctorEditando, setDoctorEditando] = useState<Doctor | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Cargar doctores al montar el componente
  useEffect(() => {
    cargarDoctores();
  }, []);

  const cargarDoctores = async () => {
    setLoading(true);
    setError(null);
    
    const response = await doctoresApi.getAll();
    
    if (response.error) {
      setError(response.error);
      // Datos de fallback si la API no responde
      setDoctores([
        { id: 1, nombre: 'Juan', apellido: 'Pérez', especialidad: 'Cirugía', email: 'juan.perez@petcare.com', telefono: '300-123-4567', horario: 'Lun-Vie 8:00-16:00' },
        { id: 2, nombre: 'María', apellido: 'García', especialidad: 'Medicina Interna', email: 'maria.garcia@petcare.com', telefono: '300-234-5678', horario: 'Lun-Vie 9:00-17:00' },
      ]);
    } else if (response.data) {
      setDoctores(response.data);
    }
    
    setLoading(false);
  };

  const doctoresFiltrados = doctores.filter(
    (d) =>
      d.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      d.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
      d.especialidad.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleAgregar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nuevoDoctor = {
      nombre: formData.get('nombre') as string,
      apellido: formData.get('apellido') as string,
      especialidad: formData.get('especialidad') as string,
      email: formData.get('email') as string,
      telefono: formData.get('telefono') as string,
      horario: formData.get('horario') as string,
    };

    const response = await doctoresApi.create(nuevoDoctor);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarDoctores(); // Recargar la lista
      setIsDialogOpen(false);
      alert('Doctor creado exitosamente');
    }
  };

  const handleEditar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!doctorEditando) return;
    
    const formData = new FormData(e.currentTarget);
    const doctorActualizado = {
      id: doctorEditando.id,
      nombre: formData.get('nombre') as string,
      apellido: formData.get('apellido') as string,
      especialidad: formData.get('especialidad') as string,
      email: formData.get('email') as string,
      telefono: formData.get('telefono') as string,
      horario: formData.get('horario') as string,
    };

    const response = await doctoresApi.update(doctorActualizado);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarDoctores(); // Recargar la lista
      setDoctorEditando(null);
      setIsDialogOpen(false);
      alert('Doctor actualizado exitosamente');
    }
  };

  const handleEliminar = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este doctor?')) return;
    
    const response = await doctoresApi.delete(id);
    
    if (response.error) {
      alert('Error: ' + response.error);
    } else {
      await cargarDoctores(); // Recargar la lista
      alert('Doctor eliminado exitosamente');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Stethoscope className="w-8 h-8 text-[#6B8E9F]" />
            <h1 className="text-3xl font-bold text-gray-800">Gestión de Doctores</h1>
          </div>
          <p className="text-gray-600">Administra el equipo médico de la veterinaria.</p>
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
              <Dialog open={isDialogOpen && !doctorEditando} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-[#6B8E9F] hover:bg-[#5a7a89] text-white flex items-center gap-2 transition-all duration-300 hover:scale-105"
                    onClick={() => setDoctorEditando(null)}
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Agregar Nuevo Doctor</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAgregar} className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre</Label>
                        <Input id="nombre" name="nombre" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="apellido">Apellido</Label>
                        <Input id="apellido" name="apellido" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="especialidad">Especialidad</Label>
                      <Input id="especialidad" name="especialidad" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input id="telefono" name="telefono" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="horario">Horario</Label>
                      <Input id="horario" name="horario" placeholder="Lun-Vie 8:00-16:00" required />
                    </div>
                    <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                      Guardar Doctor
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar doctor..."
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
            <p className="text-gray-500">Cargando doctores...</p>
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
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Nombre Completo</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Especialidad</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contacto</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Horario</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {doctoresFiltrados.map((doctor, index) => (
                    <tr
                      key={doctor.id}
                      className={`hover:bg-[#6B8E9F]/5 transition-colors duration-200 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-600">#{doctor.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#6B8E9F]/10 rounded-full flex items-center justify-center">
                            <span className="text-[#6B8E9F] font-semibold text-sm">
                              {doctor.nombre[0]}{doctor.apellido[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{doctor.nombre} {doctor.apellido}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doctor.especialidad}</td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4 text-[#6B8E9F]" />
                            {doctor.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4 text-[#6B8E9F]" />
                            {doctor.telefono}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doctor.horario}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <Dialog open={isDialogOpen && doctorEditando?.id === doctor.id} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                              <button
                                onClick={() => setDoctorEditando(doctor)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                title="Editar"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px]">
                              <DialogHeader>
                                <DialogTitle>Editar Doctor</DialogTitle>
                              </DialogHeader>
                              <form onSubmit={handleEditar} className="space-y-4 mt-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-nombre">Nombre</Label>
                                    <Input id="edit-nombre" name="nombre" defaultValue={doctorEditando?.nombre} required />
                                  </div>
                                  <div className="space-y-2">
                                    <Label htmlFor="edit-apellido">Apellido</Label>
                                    <Input id="edit-apellido" name="apellido" defaultValue={doctorEditando?.apellido} required />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-especialidad">Especialidad</Label>
                                  <Input id="edit-especialidad" name="especialidad" defaultValue={doctorEditando?.especialidad} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-email">Email</Label>
                                  <Input id="edit-email" name="email" type="email" defaultValue={doctorEditando?.email} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-telefono">Teléfono</Label>
                                  <Input id="edit-telefono" name="telefono" defaultValue={doctorEditando?.telefono} required />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-horario">Horario</Label>
                                  <Input id="edit-horario" name="horario" defaultValue={doctorEditando?.horario} required />
                                </div>
                                <Button type="submit" className="w-full bg-[#6B8E9F] hover:bg-[#5a7a89]">
                                  Actualizar Doctor
                                </Button>
                              </form>
                            </DialogContent>
                          </Dialog>
                          <button
                            onClick={() => handleEliminar(doctor.id)}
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
            {doctoresFiltrados.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No se encontraron doctores.</p>
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {!loading && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Total Doctores</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{doctores.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Especialidades</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{new Set(doctores.map(d => d.especialidad)).size}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-gray-500 text-sm">Disponibles Hoy</p>
              <p className="text-3xl font-bold text-[#6B8E9F]">{doctores.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

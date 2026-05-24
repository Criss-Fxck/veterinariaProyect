// ============================================================
// CONFIGURACIÓN DE LA API - Cambia esta URL a tu servidor PHP
// ============================================================

// URL base de tu API PHP - MODIFICA ESTO
// Ejemplo: 'http://localhost/veterinaria/api' o 'http://localhost:8080/api'
export const API_BASE_URL = 'http://localhost/veterinaria/api';


// ============================================================
// FUNCIONES AUXILIARES PARA PETICIONES HTTP
// ============================================================

interface ApiResponse<T> {
  data?: T;
  error?: string;
  success?: boolean;
  message?: string;
}

// GET request
export async function get<T>(endpoint: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Error en la petición' };
    }
    
    return { data };
  } catch (error) {
    return { error: 'Error de conexión con el servidor' };
  }
}

// POST request
export async function post<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Error en la petición' };
    }
    
    return { data };
  } catch (error) {
    return { error: 'Error de conexión con el servidor' };
  }
}

// PUT request
export async function put<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Error en la petición' };
    }
    
    return { data };
  } catch (error) {
    return { error: 'Error de conexión con el servidor' };
  }
}

// DELETE request
export async function del<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return { error: data.error || 'Error en la petición' };
    }
    
    return { data };
  } catch (error) {
    return { error: 'Error de conexión con el servidor' };
  }
}

// ============================================================
// API ESPECÍFICA PARA CADA ENTIDAD
// ============================================================

// Doctores API
export const doctoresApi = {
  getAll: () => get<any[]>('doctores.php'),
  getById: (id: number) => get<any>(`doctores.php?id=${id}`),
  create: (data: any) => post<any>('doctores.php', data),
  update: (data: any) => put<any>('doctores.php', data),
  delete: (id: number) => del<any>('doctores.php', { id }),
};

// Citas API
export const citasApi = {
  getAll: () => get<any[]>('citas.php'),
  getById: (id: number) => get<any>(`citas.php?id=${id}`),
  create: (data: any) => post<any>('citas.php', data),
  update: (data: any) => put<any>('citas.php', data),
  delete: (id: number) => del<any>('citas.php', { id }),
};

// Mascotas API
export const mascotasApi = {
  getAll: () => get<any[]>('mascotas.php'),
  getById: (id: number) => get<any>(`mascotas.php?id=${id}`),
  create: (data: any) => post<any>('mascotas.php', data),
  update: (data: any) => put<any>('mascotas.php', data),
  delete: (id: number) => del<any>('mascotas.php', { id }),
};

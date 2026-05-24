<?php
// ============================================================
// API MASCOTAS - CRUD COMPLETO
// ============================================================

require_once 'config.php';
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
$method = $_SERVER['REQUEST_METHOD'];
$conn = getConnection();

switch ($method) {
    // ============================================================
    // GET - Obtener todas las mascotas o una específica
    // ============================================================
    case 'GET':
        try {
            if (isset($_GET['id'])) {
                $stmt = $conn->prepare("SELECT * FROM mascotas WHERE id = ?");
                $stmt->execute([$_GET['id']]);
                $mascota = $stmt->fetch();
                
                if ($mascota) {
                    sendResponse($mascota);
                } else {
                    sendResponse(['error' => 'Mascota no encontrada'], 404);
                }
            } else {
                $stmt = $conn->query("SELECT * FROM mascotas ORDER BY id DESC");
                $mascotas = $stmt->fetchAll();
                sendResponse($mascotas);
            }
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // POST - Crear nueva mascota
    // ============================================================
    case 'POST':
        try {
            $data = getJsonInput();
            
            // Validar datos requeridos
            if (empty($data['nombre']) || empty($data['especie']) || empty($data['dueno'])) {
                sendResponse(['error' => 'Nombre, especie y dueño son requeridos'], 400);
            }
            
            $stmt = $conn->prepare("
                INSERT INTO mascotas (nombre, especie, raza, edad, peso, dueno, telefono, ultima_visita) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $data['nombre'],
                $data['especie'],
                $data['raza'] ?? '',
                $data['edad'] ?? 0,
                $data['peso'] ?? '',
                $data['dueno'],
                $data['telefono'] ?? '',
                $data['ultimaVisita'] ?? date('Y-m-d')
            ]);
            
            $newId = $conn->lastInsertId();
            sendResponse([
                'success' => true,
                'message' => 'Mascota creada exitosamente',
                'id' => $newId
            ], 201);
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // PUT - Actualizar mascota
    // ============================================================
    case 'PUT':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID de la mascota es requerido'], 400);
            }
            
            $stmt = $conn->prepare("
                UPDATE mascotas 
                SET nombre = ?, especie = ?, raza = ?, edad = ?, peso = ?, dueno = ?, telefono = ?, ultima_visita = ?
                WHERE id = ?
            ");
            
            $stmt->execute([
                $data['nombre'],
                $data['especie'],
                $data['raza'] ?? '',
                $data['edad'] ?? 0,
                $data['peso'] ?? '',
                $data['dueno'],
                $data['telefono'] ?? '',
                $data['ultimaVisita'] ?? date('Y-m-d'),
                $data['id']
            ]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Mascota actualizada exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Mascota no encontrada'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // DELETE - Eliminar mascota
    // ============================================================
    case 'DELETE':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID de la mascota es requerido'], 400);
            }
            
            $stmt = $conn->prepare("DELETE FROM mascotas WHERE id = ?");
            $stmt->execute([$data['id']]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Mascota eliminada exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Mascota no encontrada'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    default:
        sendResponse(['error' => 'Método no permitido'], 405);
}
?>

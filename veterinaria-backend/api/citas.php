<?php
// ============================================================
// API CITAS - CRUD COMPLETO
// ============================================================

require_once 'config.php';
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
$method = $_SERVER['REQUEST_METHOD'];
$conn = getConnection();

switch ($method) {
    // ============================================================
    // GET - Obtener todas las citas o una específica
    // ============================================================
    case 'GET':
        try {
            if (isset($_GET['id'])) {
                $stmt = $conn->prepare("SELECT * FROM citas WHERE id = ?");
                $stmt->execute([$_GET['id']]);
                $cita = $stmt->fetch();
                
                if ($cita) {
                    sendResponse($cita);
                } else {
                    sendResponse(['error' => 'Cita no encontrada'], 404);
                }
            } else {
                $stmt = $conn->query("SELECT * FROM citas ORDER BY fecha DESC, hora ASC");
                $citas = $stmt->fetchAll();
                sendResponse($citas);
            }
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // POST - Crear nueva cita
    // ============================================================
    case 'POST':
        try {
            $data = getJsonInput();
            
            // Validar datos requeridos
            if (empty($data['mascota']) || empty($data['dueno']) || empty($data['fecha']) || empty($data['hora'])) {
                sendResponse(['error' => 'Mascota, dueño, fecha y hora son requeridos'], 400);
            }
            
            $stmt = $conn->prepare("
                INSERT INTO citas (mascota, dueno, doctor, fecha, hora, motivo, estado) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $data['mascota'],
                $data['dueno'],
                $data['doctor'] ?? '',
                $data['fecha'],
                $data['hora'],
                $data['motivo'] ?? '',
                $data['estado'] ?? 'Pendiente'
            ]);
            
            $newId = $conn->lastInsertId();
            sendResponse([
                'success' => true,
                'message' => 'Cita creada exitosamente',
                'id' => $newId
            ], 201);
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // PUT - Actualizar cita
    // ============================================================
    case 'PUT':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID de la cita es requerido'], 400);
            }
            
            $stmt = $conn->prepare("
                UPDATE citas 
                SET mascota = ?, dueno = ?, doctor = ?, fecha = ?, hora = ?, motivo = ?, estado = ?
                WHERE id = ?
            ");
            
            $stmt->execute([
                $data['mascota'],
                $data['dueno'],
                $data['doctor'] ?? '',
                $data['fecha'],
                $data['hora'],
                $data['motivo'] ?? '',
                $data['estado'] ?? 'Pendiente',
                $data['id']
            ]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Cita actualizada exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Cita no encontrada'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // DELETE - Eliminar cita
    // ============================================================
    case 'DELETE':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID de la cita es requerido'], 400);
            }
            
            $stmt = $conn->prepare("DELETE FROM citas WHERE id = ?");
            $stmt->execute([$data['id']]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Cita eliminada exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Cita no encontrada'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    default:
        sendResponse(['error' => 'Método no permitido'], 405);
}
?>

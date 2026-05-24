<?php
// ============================================================
// API DOCTORES - CRUD COMPLETO
// ============================================================

require_once 'config.php';
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

$method = $_SERVER['REQUEST_METHOD'];
$conn = getConnection();

switch ($method) {
    // ============================================================
    // GET - Obtener todos los doctores o uno específico
    // ============================================================
    case 'GET':
        try {
            if (isset($_GET['id'])) {
                // Obtener un doctor específico
                $stmt = $conn->prepare("SELECT * FROM doctores WHERE id = ?");
                $stmt->execute([$_GET['id']]);
                $doctor = $stmt->fetch();
                
                if ($doctor) {
                    sendResponse($doctor);
                } else {
                    sendResponse(['error' => 'Doctor no encontrado'], 404);
                }
            } else {
                // Obtener todos los doctores
                $stmt = $conn->query("SELECT * FROM doctores ORDER BY id DESC");
                $doctores = $stmt->fetchAll();
                sendResponse($doctores);
            }
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // POST - Crear nuevo doctor
    // ============================================================
    case 'POST':
        try {
            $data = getJsonInput();
            
            // Validar datos requeridos
            if (empty($data['nombre']) || empty($data['apellido']) || empty($data['especialidad'])) {
                sendResponse(['error' => 'Nombre, apellido y especialidad son requeridos'], 400);
            }
            
            $stmt = $conn->prepare("
                INSERT INTO doctores (nombre, apellido, especialidad, email, telefono, horario) 
                VALUES (?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $data['nombre'],
                $data['apellido'],
                $data['especialidad'],
                $data['email'] ?? '',
                $data['telefono'] ?? '',
                $data['horario'] ?? ''
            ]);
            
            $newId = $conn->lastInsertId();
            sendResponse([
                'success' => true,
                'message' => 'Doctor creado exitosamente',
                'id' => $newId
            ], 201);
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // PUT - Actualizar doctor
    // ============================================================
    case 'PUT':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID del doctor es requerido'], 400);
            }
            
            $stmt = $conn->prepare("
                UPDATE doctores 
                SET nombre = ?, apellido = ?, especialidad = ?, email = ?, telefono = ?, horario = ?
                WHERE id = ?
            ");
            
            $stmt->execute([
                $data['nombre'],
                $data['apellido'],
                $data['especialidad'],
                $data['email'] ?? '',
                $data['telefono'] ?? '',
                $data['horario'] ?? '',
                $data['id']
            ]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Doctor actualizado exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Doctor no encontrado'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    // ============================================================
    // DELETE - Eliminar doctor
    // ============================================================
    case 'DELETE':
        try {
            $data = getJsonInput();
            
            if (empty($data['id'])) {
                sendResponse(['error' => 'ID del doctor es requerido'], 400);
            }
            
            $stmt = $conn->prepare("DELETE FROM doctores WHERE id = ?");
            $stmt->execute([$data['id']]);
            
            if ($stmt->rowCount() > 0) {
                sendResponse([
                    'success' => true,
                    'message' => 'Doctor eliminado exitosamente'
                ]);
            } else {
                sendResponse(['error' => 'Doctor no encontrado'], 404);
            }
            
        } catch (PDOException $e) {
            sendResponse(['error' => $e->getMessage()], 500);
        }
        break;

    default:
        sendResponse(['error' => 'Método no permitido'], 405);
}
?>

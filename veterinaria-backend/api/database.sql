-- ============================================================
-- BASE DE DATOS VETERINARIA PETCARE
-- ============================================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS veterinaria CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE veterinaria;

-- ============================================================
-- TABLA: DOCTORES
-- ============================================================
CREATE TABLE IF NOT EXISTS doctores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    especialidad VARCHAR(100) NOT NULL,
    email VARCHAR(150),
    telefono VARCHAR(20),
    horario VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertar doctores de ejemplo
INSERT INTO doctores (nombre, apellido, especialidad, email, telefono, horario) VALUES
('Juan', 'Pérez', 'Cirugía', 'juan.perez@petcare.com', '300-123-4567', 'Lun-Vie 8:00-16:00'),
('María', 'García', 'Medicina Interna', 'maria.garcia@petcare.com', '300-234-5678', 'Lun-Vie 9:00-17:00'),
('Carlos', 'López', 'Dermatología', 'carlos.lopez@petcare.com', '300-345-6789', 'Mar-Sáb 8:00-14:00'),
('Ana', 'Martínez', 'Oftalmología', 'ana.martinez@petcare.com', '300-456-7890', 'Lun-Mie-Vie 10:00-18:00'),
('Luis', 'Rodríguez', 'Ortopedia', 'luis.rodriguez@petcare.com', '300-567-8901', 'Lun-Vie 7:00-15:00');

-- ============================================================
-- TABLA: CITAS
-- ============================================================
CREATE TABLE IF NOT EXISTS citas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mascota VARCHAR(100) NOT NULL,
    dueno VARCHAR(150) NOT NULL,
    doctor VARCHAR(150) NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    motivo VARCHAR(255),
    estado ENUM('Pendiente', 'Completada', 'Cancelada') DEFAULT 'Pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertar citas de ejemplo
INSERT INTO citas (mascota, dueno, doctor, fecha, hora, motivo, estado) VALUES
('Max', 'María González', 'Juan Pérez', '2024-02-20', '09:00:00', 'Vacunación', 'Pendiente'),
('Luna', 'Carlos Rodríguez', 'María García', '2024-02-20', '10:30:00', 'Consulta general', 'Pendiente'),
('Rocky', 'Ana Martínez', 'Carlos López', '2024-02-21', '14:00:00', 'Revisión de piel', 'Pendiente'),
('Kiki', 'Pedro Sánchez', 'Ana Martínez', '2024-02-21', '16:00:00', 'Chequeo anual', 'Completada'),
('Bella', 'Laura Torres', 'Luis Rodríguez', '2024-02-22', '11:00:00', 'Cirugía menor', 'Cancelada');

-- ============================================================
-- TABLA: MASCOTAS
-- ============================================================
CREATE TABLE IF NOT EXISTS mascotas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raza VARCHAR(100),
    edad INT,
    peso VARCHAR(20),
    dueno VARCHAR(150) NOT NULL,
    telefono VARCHAR(20),
    ultima_visita DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertar mascotas de ejemplo
INSERT INTO mascotas (nombre, especie, raza, edad, peso, dueno, telefono, ultima_visita) VALUES
('Max', 'Perro', 'Labrador', 3, '28 kg', 'María González', '300-111-2222', '2024-01-15'),
('Luna', 'Gato', 'Siamés', 2, '4.5 kg', 'Carlos Rodríguez', '300-222-3333', '2024-02-01'),
('Rocky', 'Perro', 'Bulldog', 5, '22 kg', 'Ana Martínez', '300-333-4444', '2024-01-20'),
('Kiki', 'Ave', 'Loro', 8, '350 g', 'Pedro Sánchez', '300-444-5555', '2024-02-10'),
('Bella', 'Perro', 'Golden Retriever', 4, '30 kg', 'Laura Torres', '300-555-6666', '2024-01-28'),
('Michi', 'Gato', 'Persa', 1, '3.8 kg', 'Juan Pérez', '300-666-7777', '2024-02-15');

-- ============================================================
-- USUARIO PARA LA API (Opcional - más seguro)
-- ============================================================
-- CREATE USER 'veterinaria_user'@'localhost' IDENTIFIED BY 'tu_password_seguro';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON veterinaria.* TO 'veterinaria_user'@'localhost';
-- FLUSH PRIVILEGES;

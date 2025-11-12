CREATE TABLE IF NOT EXISTS roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  hash_password VARCHAR(255) NOT NULL,
  rol_id INT NOT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rol_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS ubicaciones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(120) NOT NULL,
  descripcion VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS equipos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  serie VARCHAR(120) NOT NULL UNIQUE,
  codigo_interno VARCHAR(120) UNIQUE,
  marca VARCHAR(120) NOT NULL,
  modelo VARCHAR(120) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  categoria VARCHAR(100),
  estado ENUM('activo','en_mantenimiento','inactivo','baja') NOT NULL DEFAULT 'activo',
  ubicacion_id INT,
  responsable VARCHAR(120),
  anio_fabricacion YEAR NULL,
  vida_util_meses INT NULL,
  fecha_alta DATE NULL,
  garantia_hasta DATE NULL,
  notas TEXT,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mantenimientos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  equipo_id INT NOT NULL,
  usuario_id INT NOT NULL,
  tipo ENUM('preventivo','correctivo','calibracion','instalacion') NOT NULL,
  fecha DATE NOT NULL,
  descripcion TEXT,
  repuestos_utilizados TEXT,
  costo DECIMAL(10,2),
  proximo_mantenimiento DATE,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_mant_equipo_fecha (equipo_id, fecha)
);

CREATE TABLE IF NOT EXISTS adjuntos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  equipo_id INT NOT NULL,
  tipo ENUM('foto','manual_usuario','manual_servicio','evidencia_mantenimiento','otro') NOT NULL,
  nombre_archivo VARCHAR(255) NOT NULL,
  ruta VARCHAR(500) NOT NULL,
  subido_por INT,
  subido_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

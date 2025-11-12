const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
  });

  // roles
  await conn.query("INSERT IGNORE INTO roles (id, nombre) VALUES (1,'admin'),(2,'usuario')");

  // usuarios
  const adminPass = await bcrypt.hash('admin123', 10);
  const userPass = await bcrypt.hash('user123', 10);
  await conn.query(`INSERT IGNORE INTO usuarios (id,nombre,email,hash_password,rol_id,activo)
    VALUES (1,'Admin Biomédico','admin@hospital.mx','${adminPass}',1,1),
           (2,'Técnico A','tecnico@hospital.mx','${userPass}',2,1)`);

  // ubicaciones
  await conn.query("INSERT IGNORE INTO ubicaciones (id,nombre,descripcion) VALUES (1,'UCI','Unidad de Cuidados Intensivos'), (2,'Quirófano','Sala quirúrgica'), (3,'Pediatría','Servicio de pediatría')");

  // equipos demo
  await conn.query(`INSERT IGNORE INTO equipos (id,serie,codigo_interno,marca,modelo,nombre,categoria,estado,ubicacion_id,responsable)
    VALUES 
    (1,'MX-2025-0001','PAT-001','Philips','IntelliVue MX450','Monitor Multiparámetro','Monitor','activo',1,'Técnico A'),
    (2,'AL-2024-0110','PAT-002','Mindray','BeneFusion VP5','Bomba de Infusión','Bomba','en_mantenimiento',3,'Admin Biomédico'),
    (3,'OX-2023-0777','PAT-003','GE','Carestation 650','Ventilador','Ventilador','activo',2,'')`);

  console.log('Seed listo');
  await conn.end();
}
main().catch(e => { console.error(e); process.exit(1); });

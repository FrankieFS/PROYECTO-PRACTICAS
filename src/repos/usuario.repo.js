import pool from '../config/db.js';

export async function ObtenerUsuarios() {
    const query = 'SELECT * FROM  usuario ORDER BY id';
    const { rows } = await pool.query(query);

    return rows
}

export async function ObtenerUsuarioPorId(id) {
    const query = 'SELECT * FROM usuario WHERE id = $1';
    const { rows } = await pool.query(query, [id]);

    return rows[0];
}

export async function CrearUsuario(usuario) {
    const { nombre, apellido, correo, fecha_nacimiento } = usuario;

    const query = `INSERT INTO usuario (nombre, apellido, correo, fecha_nacimiento)
                   VALUES ($1, $2, $3, $4)
                   RETURNING id, nombre, apellido, correo, fecha_nacimiento`;

    const  { rows } = await pool.query(query, [nombre, apellido, correo, fecha_nacimiento]);
    return rows[0];
}

export async function ActualizarUsuario(id, usuario) {
    const { nombre, apellido, correo, fecha_nacimiento } = usuario;

    const query = `UPDATE usuario SET
                   nombre=$2,
                   apellido=$3,
                   correo=$4,
                   fecha_nacimiento=$5
                   WHERE id = $1
                   RETURNING id, nombre, apellido, correo, fecha_nacimiento`;

    const  { rows } = await pool.query(query, [id, nombre, apellido, correo, fecha_nacimiento]);
    return rows[0];
}

export async function EliminarUsuario(id) {
    const query = 'DELETE FROM usuario WHERE ID = $1';
    const { rowCount } = await pool.query(query, [id])

    return rowCount > 0;
}
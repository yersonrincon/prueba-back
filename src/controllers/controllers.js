const conexion = require("../db/dbconneccion");

class UsuariosService {

    constructor(){
      this.conexionSql = conexion;
    }

    async consultarUsuarios (){
        let  sql = `select * from users`
        const resultSet = await this.conexionSql.executeSqlAsync(sql);
        return resultSet.rows;
        
    }
    async eliminarUsuario (id){
        let  sql = `delete from users where id = ${id}`
        const resultSet = await this.conexionSql.executeSqlAsync(sql);
        return resultSet.rows;      
    }
    async crearUsuario (datos){
        let  sql = `insert into users (nombre,apellido,direccion,edad,genero ) values ('${datos.nombre}', '${datos.apellido}', '${datos.direccion}', ${datos.edad}, '${datos.genero}')`
        const resultSet = await this.conexionSql.executeSqlAsync(sql);
        return resultSet.rows;      
    }
}
module.exports = new UsuariosService(); 

const express = require("express");
const UsuariosService = require("../controllers/controllers");


const routerUsuarios = (app) =>{
    const router = express.Router();
    app.use ('/api/respuesta-datos',router)

     router.get('/usuarios',
        async function (req, res,) {
            const { body: datos } = req;
            let usuarios = await UsuariosService.consultarUsuarios({ datos });
            return res.status(200).json({
                ok: true,
                message: 'consulta exitoso',
                usuarios
            });
        });

        router.delete('/eliminar/:id',
            async function (req, res,) {
           const { id } = req.params;
            let usuarios = await UsuariosService.eliminarUsuario(id);
            return res.status(200).json({
                ok: true,
                message: 'consulta exitoso',
                usuarios
            });
        });

        router.post('/crearUsuario',
            async function (req, res,) {
                 const datos = req.body;     
                let usuarios = await UsuariosService.crearUsuario(datos);
                return res.status(200).json({
                    ok: true,
                    message: 'consulta exitoso',
                    usuarios
                });
             });


}
module.exports = routerUsuarios;
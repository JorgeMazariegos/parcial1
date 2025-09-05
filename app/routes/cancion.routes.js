module.exports = app => {
    const cancion = require("../controllers/cancion.controller.js");
    var router = require("express").Router();
    router.post("/create/", cancion.create);
    router.get("/", cancion.findAll);
    router.get("/:nombre", cancion.findOne);
    router.put("/update/:id", cancion.update);
    router.delete("/delete/:id", cancion.delete);
    app.use("/api/cancion", router);
};

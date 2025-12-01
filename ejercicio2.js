

const empresa = {
    empleados:[
        {nombre:"Manuel", cargo:"Jefe", aniosAntiguedad:10},
        {nombre:"Tony", cargo:"Obrero", aniosAntiguedad:20}
    ],

    aniadirEmpleado : function(nombre,cargo, aniosAntiguedad) {
        this.empleados.push({nombre,cargo,aniosAntiguedad});
    },

    promocion: function (nombre,cargoN) {
       const emp = this.empleados.find((ep) => ep.nombre.toLowerCase() === nombre.toLowerCase().trim());
       if(emp){
        emp.cargo = cargoN;
       }
    },

    buscarEmp: function (nombre) {
        const emp = this.empleados.find((ep) => ep.nombre === nombre);
        return emp;
    },

    listarEmp: function () {
        let listaEmpleados = document.getElementById("listaEmpleados");
        let htmlGenerado="";
        
            this.empleados.forEach((emp) => {
                if(emp.aniosAntiguedad>=5){
                    htmlGenerado += `<li>${emp.nombre}, ${emp.cargo}, ${emp.aniosAntiguedad}</li>`
                }
                 
        });

           listaEmpleados.innerHTML= htmlGenerado;
        
    }

    
}

function init() {

    let btnAgregar = document.getElementById("btnAgregar");

    btnAgregar.addEventListener("click", function (e) {
        e.preventDefault();
        let nombre = document.getElementById("nombre");
        let cargo = document.getElementById("cargo");
        let anios = document.getElementById("anios");

        let n = nombre.value;
        let c = cargo.value;
        let a =Number( anios.value);
        empresa.aniadirEmpleado(n,c,parseInt(a));
        nombre.value = "";
        cargo.value = "";
        anios.value = "";
        empresa.listarEmp();
        
    });

    let btnPromover = document.getElementById("btnPromo");

    btnPromover.addEventListener("click", function(e){
         e.preventDefault();

         let nombrePromo = document.getElementById("nombrePromo");
         let cargoPromo = document.getElementById("cargoPromo");


        let cP = cargoPromo.value;
         let nP = nombrePromo.value;

         empresa.promocion(nP,cP);

         empresa.listarEmp();


    });

    empresa.listarEmp();
    
}

window.onload = init;
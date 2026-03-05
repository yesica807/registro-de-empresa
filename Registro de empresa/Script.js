const selectPais = document.getElementById('pais');
const selectEstado = document.getElementById('estado');
const selectCiudad = document.getElementById('ciudad');
const inputObligaciones = document.getElementById('inputObligaciones');
const obligacionesWrapper = document.getElementById('obligacionesWrapper');

let baseDeDatosColombia = [];

// Carga de Países y Ciudades
async function cargarInformacion() {
    try {
        const respuesta = await fetch("https://raw.githubusercontent.com/marcovega/colombia-json/master/colombia.json");
        baseDeDatosColombia = await respuesta.json();
        
        const resPaises = await fetch("https://countriesnow.space/api/v0.1/countries");
        const jsonPaises = await resPaises.json();
        
        selectPais.innerHTML = '<option value="">Seleccione país</option>';
        jsonPaises.data.forEach(p => {
            let opt = new Option(p.country, p.country);
            if(p.country === "Colombia") opt.selected = true;
            selectPais.add(opt);
        });

        if(selectPais.value === "Colombia") llenarDepartamentos();
    } catch (error) {
        console.error("Error cargando datos:", error);
    }
}

function llenarDepartamentos() {
    selectEstado.innerHTML = '<option value="">Seleccione departamento</option>';
    baseDeDatosColombia.forEach(item => {
        selectEstado.add(new Option(item.departamento, item.departamento));
    });
}

selectEstado.addEventListener('change', function() {
    const nombreDepartamento = this.value;
    selectCiudad.innerHTML = '<option value="">Seleccione ciudad</option>';
    const depEncontrado = baseDeDatosColombia.find(d => d.departamento === nombreDepartamento);
    if (depEncontrado) {
        depEncontrado.ciudades.forEach(c => selectCiudad.add(new Option(c, c)));
    }
});

// Lógica de Tags para Obligaciones
inputObligaciones.addEventListener('input', function() {
    const val = this.value;
    const opciones = document.getElementById('listaObligaciones').options;
    for (let i = 0; i < opciones.length; i++) {
        if (opciones[i].value === val) {
            crearTag(val);
            this.value = '';
            break;
        }
    }
});

function crearTag(texto) {
    const tag = document.createElement('div');
    tag.className = 'tag-badge-kiai';
    tag.innerHTML = `${texto.split(' / ')[0]} <span onclick="this.parentElement.remove()">×</span>`;
    obligacionesWrapper.insertBefore(tag, inputObligaciones);
}

cargarInformacion();
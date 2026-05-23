function agregarTarea(){
    let nuevaTareaTexto = document.getElementById("nuevaTarea").value; //obtener valor del campo de la tarea

    //validamos que no este vacio
    if(nuevaTareaTexto === ""){    
        alert("Por favor ingrese tarea");
        return;
    }

    //crear elemento en la lista
    let nuevaTarea = document.createElement("li");

    nuevaTarea.textContent = nuevaTareaTexto + " ";

    //crear boton eliminar
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar"; //botton eliminar
    botonEliminar.onclick = function(){nuevaTarea.remove();} //eliminar tarea

    //agregar boyon de eliminar al elemento de la lista

    nuevaTarea.appendChild(botonEliminar);

    //agregar el elemento a la lista

    document.getElementById("ListaTareas").appendChild(nuevaTarea);

    //limpiar el cuadro de texto del nombre de tarea

    document.getElementById("nuevaTarea"). value= "";
}
import * as readline from "readline/promises";
import { stdin as input, stdout as output } from "node:process";



interface Tarea {
  titulo: string;
  descripcion: string;
  tareaEscrita: string;
  estadoTarea: string;
  fechaActual: Date;
  dificultadTarea: string;
}

let tareas: Tarea[] = [];
let opcionTitulo: number = 0;

const rl = readline.createInterface({ input, output });

function agregarTarea(
  titulo: string,
  descripcion: string,
  tareaEscrita: string,
  estadoTarea: string,
  fechaActual: Date,
  dificultadTarea: string
): void {
  const tarea: Tarea = {
    titulo,
    descripcion,
    tareaEscrita,
    estadoTarea,
    fechaActual,
    dificultadTarea,
  };

  tareas.push(tarea);
}


async function cargarTarea(): Promise<void> {
  const titulo = await rl.question(`
 ╔════════════════════════════════════════╗
 ║     Ingrese el título de la tarea:     ║
 ╚════════════════════════════════════════╝
 `);

  const descripcion = await rl.question(`
 ╔════════════════════════════════════════╗
 ║   Ingrese la descripción de la tarea:  ║
 ╚════════════════════════════════════════╝
 `);

  const tareaEscrita = await rl.question(`
 ╔════════════════════════════════════════╗
 ║          Ingrese la tarea:             ║
 ╚════════════════════════════════════════╝
 `);

  console.log(`
 ╔════════════════════════════════════════╗
 ║          Ingrese la dificultad:        ║
 ╚════════════════════════════════════════╝
 `);

  console.log(`
    ╔══════════════════════════════════════════════════════════╗
    ║      la dificultad de la tarea:                         ║
    ╚══════════════════════════════════════════════════════════╝
  `);

  const respuestaCargar = await rl.question(`        
        ╔════════════════════════════════════════╗
        ║ 1)🌕🌕🌕                               ║
        ║ 2)🌓🌓🌓                               ║
        ║ 3)🌑🌑🌑                               ║
        ╚════════════════════════════════════════╝
        `);

  let dificultadTarea = "";

  switch (respuestaCargar) {
    case "1":
      dificultadTarea = "🌕🌕🌕";
      break;
    case "2":
      dificultadTarea = "🌓🌓🌓";
      break;
    case "3":
      dificultadTarea = "🌑🌑🌑";
      break;
    default:
      dificultadTarea = "Sin definir";
  }

  const estadoTarea = "TAREA EN ESTADO PENDIENTE";
  const fechaActual = new Date();

  agregarTarea(titulo, descripcion, tareaEscrita, estadoTarea, fechaActual, dificultadTarea);
}

async function mostrarTituloTarea(): Promise<void> {
  for (let i = 0; i < tareas.length; i++) {
    console.log(`
 ╔══════════════════════════════════════════════╗
     Título de tarea número ${i + 1}
 ╚══════════════════════════════════════════════╝
`);
    console.log(tareas[i].titulo, "\n");
  }

  const respuestaTitulo = await rl.question(`
    ╔══════════════════════════════════════════════════════════╗
    ║   Elija el número de la tarea que desea seleccionar      ║
    ║   Si desea salir presione 0.                             ║
    ╚══════════════════════════════════════════════════════════╝
  `);

  opcionTitulo = parseInt(respuestaTitulo, 10);
}

async function mostrarTarea(): Promise<void> {
  while (true) {
    await mostrarTituloTarea();

    if (opcionTitulo === 0) {
      console.clear();
      break;
    } else if (opcionTitulo > 0 && opcionTitulo <= tareas.length) {
      console.clear();

      const t = tareas[opcionTitulo - 1];
      console.log(`
 ╔════════════════════════════════════════╗
 ║           Título de la tarea           ║
 ╚════════════════════════════════════════╝
 ${t.titulo}\n`);

      console.log(`
 ╔════════════════════════════════════════╗
 ║        Descripción de la tarea         ║
 ╚════════════════════════════════════════╝
 ${t.descripcion}\n`);

      console.log(`
 ╔════════════════════════════════════════╗
 ║               La tarea                 ║
 ╚════════════════════════════════════════╝
 ${t.tareaEscrita}\n`);

      console.log(`
 ╔════════════════════════════════════════╗
 ${t.estadoTarea}
 ╚════════════════════════════════════════╝`);

      console.log(`
 ╔════════════════════════════════════════╗
 ║           Dificultad de la tarea       ║
 ╚════════════════════════════════════════╝
 ${t.dificultadTarea}\n`);

      console.log("Fecha y Hora de creación de la tarea:");
      console.log(t.fechaActual);

      await rl.question("");
      console.clear();
      break;
    } else {
      await rl.question("Opción inválida");
      console.clear();
    }
  }
}

async function eliminarTarea(): Promise<void> {
  while (true) {
    await mostrarTituloTarea();

    if (opcionTitulo === 0) {
      console.clear();
      break;
    }

    console.clear();
    tareas.splice(opcionTitulo - 1, 1);
    await rl.question("Tarea eliminada con éxito.");
    console.clear();
    break;
  }
}

async function modificarTarea(): Promise<void> {
  await mostrarTarea();

  while (true) {
    if (opcionTitulo === 0) {
      console.clear();
      break;
    }

    const respuestaCampo = await rl.question(`
 ╔════════════════════════════════════════╗
 ║ ¿Qué desea modificar?                  ║
 ║ 1. Título                              ║
 ║ 2. Descripción                         ║
 ║ 3. Tarea                               ║
 ║ 4. Estado                              ║
 ║ 0. Volver atrás                        ║
 ╚════════════════════════════════════════╝
`);

    const campo = parseInt(respuestaCampo, 10);
    console.clear();

    if (campo === 0) break;

    const tarea = tareas[opcionTitulo - 1];

    switch (campo) {
      case 1:
        tarea.titulo = await rl.question("Ingrese el nuevo título de la tarea: ");
        break;
      case 2:
        tarea.descripcion = await rl.question("Ingrese la nueva descripción: ");
        break;
      case 3:
        tarea.tareaEscrita = await rl.question("Ingrese la nueva tarea: ");
        break;
      case 4:
        const respuestaEstado = await rl.question(`
 ╔════════════════════════════════════════╗
 ║ Elija el estado a cambiar              ║
 ║ 1. En curso                            ║
 ║ 2. Finalizada                          ║
 ╚════════════════════════════════════════╝
`);
        const estado1 = parseInt(respuestaEstado, 10);
        if (estado1 === 1) tarea.estadoTarea = "En curso";
        else if (estado1 === 2) tarea.estadoTarea = "Finalizada";
        break;
      default:
        console.log("Opción inválida.");
    }

    console.clear();
    break;
  }
}


export { cargarTarea, mostrarTarea, eliminarTarea, modificarTarea };
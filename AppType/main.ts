import { cargarTarea, mostrarTarea, eliminarTarea, modificarTarea } from "./gestorTareas";

import { menuBienvenida, menuPrincipal } from "./menus";




import * as readline from "readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });


    let opcion: number = 0;





async function main(): Promise<void> {
  await menuBienvenida();
  console.clear();

  while (true) {
     opcion = await menuPrincipal();


    if (opcion === 0) {
      console.clear();
      console.log("¡Adiós!");
      rl.close();
      break;
    }

    console.clear();

    switch (opcion) {
      case 1:
        await mostrarTarea();
        break;
      case 2:
        await modificarTarea();
        break;
      case 3:
        await cargarTarea();
        console.clear();
        break;
      case 4:
        await eliminarTarea();
        break;
      default:
        console.log("Opción inválida.");
    }
  }
}

main();

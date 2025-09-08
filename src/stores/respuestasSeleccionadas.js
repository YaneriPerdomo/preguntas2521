import { reactive } from "vue";

import { defineStore } from "pinia";

export let informationForm = defineStore(
  "inforForm",
  () => {
    const data = reactive({
      pregunta1: {
        titulo: "1. ¿En qué deporte se especializa la protagonista, Na Hee-do?",
        opciones: ["Boxeo", "Natación", "Esgrima", "Gimnasia"],
        respuestaV: "Esgrima",
        active: false,
        respuesta: "",
        resultado: false,
      },
      pregunta2: {
        titulo:
          "2. ¿Cuál era el trabajo de Baek Yi-jin después de que su familia se declarara en quiebra?",
        opciones: [
          "Músico y repartidor de comida",
          "Periodista deportivo y empleado de una tienda de cómics",
          "Profesor y entrenador de esgrima",
        ],
        respuestaV: "Periodista deportivo y empleado de una tienda de cómics",
        respuesta: "",
        active: false,
        resultado: false,
      }, // Para la selección de un solo valor
    });
    return {
      data
    };
  },
  {
    persist: true,
  }
);

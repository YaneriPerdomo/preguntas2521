<script setup>
import FooterApp from "@/components/FooterApp.vue";
import HeaderApp from "@/components/HeaderApp.vue";
import router from "@/router";
import { useCountFormStore } from "@/stores/count";
import { informationForm } from "@/stores/respuestasSeleccionadas";
import { onBeforeUpdate, onUpdated, reactive } from "vue";

let dataInformationForm = informationForm();
console.clear();
console.info(dataInformationForm.data);

 

function procesarRespuestas() {
  console.log("Respuestas enviadas:");
 

  console.clear();

  alert("Respuestas enviadas! Revisa la consola para ver los resultados.");

  dataInformationForm.data.pregunta1.resultado = true;
  dataInformationForm.data.pregunta2.resultado = true;
  if (
    dataInformationForm.data.pregunta1.respuesta ==
    dataInformationForm.data.pregunta1.respuestaV
  ) {
    console.info("La pregunta numero uno estuvo correcto");
    dataInformationForm.data.pregunta1.active = true;
    console.info((dataInformationForm.data.pregunta1.active = true));
  } else {
    dataInformationForm.data.pregunta1.active = false;
    console.info("La pregunta numero uno estuvo incorrecto");
  }

  if (
    dataInformationForm.data.pregunta2.respuesta ==
    dataInformationForm.data.pregunta2.respuestaV
  ) {
    console.info("La pregunta numero dos estuvo correcto");
    dataInformationForm.data.pregunta2.active = true;
    console.info((dataInformationForm.data.pregunta2.active = true));
  } else {
    dataInformationForm.data.pregunta2.active = false;
    console.info("La pregunta numero dos estuvo incorrecto");
  }

  const countStore = useCountFormStore();

  countStore.incrementCountForm();
  //router.push({ name: "welcome" });
}

onBeforeUpdate(async () => {
  console.info(
    "Se ejecuta justo antes de que el DOM del componente sea actualizado debido a un cambio reactivo"
  );
  if (dataInformationForm.data) {
    console.warn("hubo un cambio en esa variable reactiva!");
  }
});

onUpdated(async () => {
  console.info(
    "Se ejecuta después de que el DOM del componente ha sido actualizado. Es útil para realizar operaciones que dependen del estado más reciente del DOM, por ejemplo, ajustar el desplazamiento de un scroll."
  );
  if (dataInformationForm.data) {
    console.warn("hubo un cambio en esa variable reactiva!");
  }
});
</script>

<template>
  <HeaderApp></HeaderApp>
  <main class="contenedor-principal">
    <div class="titulo-pagina">
      <h1>Preguntas de la serie coreana <strong>2521</strong></h1>
    </div>

    <form @submit.prevent="procesarRespuestas" class="formulario-cuestionario">
      <div class="pregunta-grupo">
        <h2>{{ dataInformationForm.data.pregunta1.titulo }}</h2>
        <div
          v-for="opcion in dataInformationForm.data.pregunta1.opciones"
          :key="opcion"
        >
          <div class="opcion-radio">
            <label>
              <input
                type="radio"
                id="pregunta-grupo"
                :value="opcion"
                name="preguntaUno"
                v-model="dataInformationForm.data.pregunta1.respuesta"
              />
              {{ opcion }}
            </label>
          </div>
        </div>
        <div
          class="resultado"
          v-show="dataInformationForm.data.pregunta1.resultado"
        >
          <div
            :class="
              dataInformationForm.data.pregunta1.active
                ? 'resultado__correcta'
                : 'resultado__incorrecta'
            "
          >
          <!--dataInformationForm.data-->
            <p>
              La pregunta numero uno estuvo
              {{
                dataInformationForm.data.pregunta1.active
                  ? "correcto"
                  : "incorrecto"
              }}
            </p>
          </div>
        </div>
      </div>

      <hr class="separador" />

      <div class="pregunta-grupo">
        <h2>
          {{ dataInformationForm.data.pregunta2.titulo }}
        </h2>
        <select
          v-model="dataInformationForm.data.pregunta2.respuesta"
          class="selector-opciones"
        >
          <option value="" disabled>Seleccione una opción</option>
          <template v-for="value in dataInformationForm.data.pregunta2.opciones">
            <option :value="value">{{ value }}</option>
          </template>
        </select>
        <div
          class="resultado"
          v-show="dataInformationForm.data.pregunta2.resultado"
        >
          <div
            :class="
              dataInformationForm.data.pregunta2.active
                ? 'resultado__correcta'
                : 'resultado__incorrecta'
            "
          >
            <p>
              La pregunta numero uno estuvo
              {{
                dataInformationForm.data.pregunta2.active
                  ? "correcto"
                  : "incorrecto"
              }}
            </p>
          </div>
        </div>
      </div>

      <hr class="separador" />

      <button type="submit" class="boton-enviar">Enviar respuestas</button>
    </form>

    <div>
      <RouterLink :to="{ name: 'welcome' }">
        Volver a la pagina anterior
      </RouterLink>
    </div>
  </main>
  <FooterApp></FooterApp>
</template>

<style scoped>
.separador {
  margin: 0 !important;
  padding: 0rem !important;
}

/* Estilos generales */
body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f4f7f6;
  color: #333;
}

.contenedor-principal {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.titulo-pagina {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.titulo-pagina h1 strong {
  color: #e67e22;
  /* Un color naranja para destacar el nombre */
}

/* Estilos del formulario */
.formulario-cuestionario {
  padding: 1rem;
}

.pregunta-grupo {
  margin-bottom: 1.5rem;
}

.pregunta-grupo h2 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: #34495e;
}

/* Estilos para los radioes */
.opcion-radio {
  margin-bottom: 0.75rem;
}

.opcion-radio label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 1rem;
  color: rgba(47, 47, 47);
}

body > div {
  display: flex !important;
}

.opcion-radio input[type="radio"] {
  margin-right: 0.75rem;
  width: 18px;
  height: 18px;
  accent-color: #3498db;
  /* Color de acento para el radio */
}

/* Estilos para el selector (dropdown) */
.selector-opciones {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f9f9f9;
  font-size: 1rem;
  cursor: pointer;
  box-sizing: border-box;
  /* Asegura que padding no aumente el ancho */
}

.selector-opciones:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

/* Estilos para el separador */
.separador {
  border: 0;
  height: 1px;
  background-image: linear-gradient(
    to right,
    rgba(0, 0, 0, 0),
    rgba(0, 0, 0, 0.1),
    rgba(0, 0, 0, 0)
  );
  margin: 2.5rem 0;
}

/* Estilos para el botón de enviar */
.boton-enviar {
  display: block;
  width: 100%;
  padding: 1rem;
  background-color: #ff8921;
  /* Un color verde amigable */
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.boton-enviar:hover {
  background-color: #f1811f;
}

.resultado__correcta {
  color: #239b55;
  font-weight: bold !important;
}

.resultado__incorrecta {
  color: #cc2e2e;
  font-weight: bold !important;
}
</style>

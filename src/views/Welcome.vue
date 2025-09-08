<script setup>
//import Form2521 from '../components/Form2521.vue'
import FooterApp from "@/components/FooterApp.vue";
import HeaderApp from "@/components/HeaderApp.vue";

import { useRoute } from 'vue-router';
import { onMounted, ref } from 'vue';
import Paragraph from "@/components/Paragraph.vue";
import { useCountFormStore } from "@/stores/count";

const countStore = useCountFormStore();

//countStore.incrementCountForm();

console.info(countStore.countForm);
const route = useRoute();
 

onMounted(() => {
  // Accede al valor del parámetro 'username'
  console.log('El nombre de usuario es:', route.params.id);
});
</script>
<template>
  <HeaderApp />
  <main>
    <div>
      <h1 class="text-black">
        <strong> Preguntas de 2521</strong>
      </h1>
      <Paragraph saludar="hola mi gente">
        <slot name="paragraph">
          Aquí encontrarás unas cuentas preguntas sobre el Kdrama 2521, también conocido
          como Twenty-five Twenty-one, con una calculo final para determinar cuánto sabes
          sobre la serie.
        </slot>
      </Paragraph>
    </div>
    <hr />
    <button class="text-orange">
      <router-link :to="{ name: 'form2521' }" class="text-black">Comenzar</router-link>
    </button>
    
      <span class="intento text-black">
      Intento<template v-if="countStore.countForm > 0" >s</template> : 
      {{ countStore.countForm }}
      </span>
    
  </main>
  <FooterApp></FooterApp>
</template>
<style scoped>
.text-orange>a {
  color: white;
}

.text-orange {
  background: #ff8921;
  padding: 0.5rem;
  border: none;
  color: white;
  border-radius: 1rem;
  padding: 0.5rem 2rem;
}

div {
  width: clamp(500px, 60vh, 120px);
}

strong {
  font-weight: bold !important;
}

h1 {
  text-align: center;
  font-weight: bold !important;
}
</style>

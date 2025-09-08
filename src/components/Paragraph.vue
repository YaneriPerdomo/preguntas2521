<template>
    <p name="paragraph" class="text-black">
        <slot>
        </slot>
 
    </p>
</template>

<script setup>
import { onBeforeMount, onBeforeUpdate, onMounted } from 'vue';

 
const props = defineProps({
    saludar: String
})


//Es un funcion 
onBeforeMount(async () => {
    console.info('Se ejecuta justo antes de que el componente sea montado en el DOM.')
})

onMounted(() => {
    console.info('Se ejecuta después de que el componente ha sido montado y es visible en el DOM')
});

let c;

onBeforeUpdate(() => {
    console.info('Se ejecuta justo antes de que el DOM del componente sea actualizado debido a un cambio reactivo.');

    if(c){
        console.info('hubo un cambio')
    }
})


console.info(props.saludar);
</script>
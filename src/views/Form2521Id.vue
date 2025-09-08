<script setup>
import { useRoute } from 'vue-router';



const route = useRoute();

console.info(route.params.id)
</script>

<template>

    <h1>
    Vista con parametro
    </h1>
</template>
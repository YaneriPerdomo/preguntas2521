import { defineStore } from "pinia";
import { ref } from "vue";

export const useCountFormStore = defineStore("count", () => {
  let countForm = ref(0);

  let incrementCountForm = () => {
    countForm.value++
  };

  return {
    countForm,
    incrementCountForm,
  };
},{
    persist: true,
});
  
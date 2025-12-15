<script setup>
import RecipeFormHeader from './RecipeFormHeader.vue';
import RecipeFormBody from './RecipeFormBody.vue';

const props = defineProps({
		isEdit: { type: Boolean, default: false }
});
</script>

<template>
	<ul class="listp-group">
		<recipe-form-header></recipe-form-header>
		<recipe-form-body :isEdit="isEdit"></recipe-form-body>
	</ul>
</template>

<style scoped>

</style>
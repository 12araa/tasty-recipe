<script setup>
import BaseInput from '../ui/BaseInput.vue';
import BaseTextArea from '../ui/BaseTextArea.vue';
import BaseSelect from '../ui/BaseSelect.vue';
import BaseButton from '../ui/BaseButton.vue';
import { onMounted, reactive, defineProps} from 'vue';
import { ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps({
    isEdit: { type: Boolean, default: false }
});


const store = useStore();
const router = useRouter();
const route = useRoute();

const recipeData = reactive({
	imagelink: "",
	name: "",
	description: "",
	category: "",
	prepTime: 0,
	cookTime: 0,
	totalTime: 0,
	ingredients: [],
	directions: []
})

const checkImage = (e) => {
	const file = e.target.files[0];
	const reader = new FileReader();
	reader.readAsDataURL(file);

	reader.addEventListener("load", () => {
		recipeData.imagelink = reader.result;
	});
};

const ingredientCount = ref(1);
const directionCount = ref(1);

const addIngredient = () => {
	ingredientCount.value++;
}

const addDirection = () => {
	directionCount.value++;
}

const deleteIngredient = (index) => {
	recipeData.ingredients.splice(index, 1);
	ingredientCount.value--;
};

const deleteDirection = (index) => {
	recipeData.directions.splice(index, 1);
	directionCount.value--;
};

const totalTime = () => {
	recipeData.totalTime = parseInt(recipeData.prepTime) + parseInt(recipeData.cookTime);
}

const submitRecipe = async () => {
  try {
    if (props.isEdit) {
      await store.dispatch("recipe/updateRecipe", {
        id: route.params.id, 
        newRecipe: recipeData
      });
			router.push("/user/user-recipe");
    } else {
			await store.dispatch("recipe/addNewRecipe", recipeData);
			router.push("/user/user-recipe");
    }
  } catch (err) {
    console.error(err);
  }
}

onMounted(() => {
    if (props.isEdit) {
        const detailData = store.state.recipe.recipeDetail;
        
        recipeData.imagelink = detailData.imagelink; 
        recipeData.name = detailData.name;
        recipeData.description = detailData.description;
        recipeData.category = detailData.category;
        recipeData.prepTime = detailData.prepTime;
        recipeData.cookTime = detailData.cookTime;
        recipeData.totalTime = detailData.totalTime;
        
        recipeData.ingredients = detailData.ingredients || [];
        recipeData.directions = detailData.directions || [];

        ingredientCount.value = recipeData.ingredients.length;
        directionCount.value = recipeData.directions.length;
    }
});

const fileInputRef = ref(null);
const triggerFileInput = () => {
  fileInputRef.value.$el.querySelector('input').click();
};


</script>

<template>
	<li class="list-group-item">
		<form @submit.prevent="submitRecipe">
			<!-- General Information Start -->
			<div>
				<p class="my-3 fs-5 fw-semibold">General Information</p>
				<div>
					<!-- Image Start -->
					<div class="mb-3"> <div v-if="!recipeData.imagelink">
							<BaseInput
								type="file"
								identity="recipeImage"
								label="Photo Recipe"
								@input="checkImage" 
							></BaseInput>
						</div>

						<div v-else>
							<BaseButton type="button" class="btn-sm px-3 py-2 mb-3" @clickButton="triggerFileInput">
								Choose Recipe Photo
							</BaseButton>

							<div>
								<img :src="recipeData.imagelink" :alt="recipeData.name" class="image">
							</div>
							
							<BaseInput
								type="file"
								identity="recipeImage"
								label=""
								@input="checkImage"
								ref="fileInputRef"
								class="d-none"
							></BaseInput>
						</div>

					</div>
					<!-- Image End -->

					<!-- Recipe Title Start -->
					<div class="mb-3"> <!-- 2 -->
						<BaseInput type="text" identity="recipeTitle" placeholder="Give your recipe a title" label="Title Recipe"
							v-model="recipeData.name">
						</BaseInput>
					</div>
					<!-- Recipe Title  End -->

					<!-- Recipe Description Start -->
					<div class="mb-3"> <!-- 3 -->
						<BaseTextArea identity="recipeDescription" label="Description"
							placeholder="Share story behind recipe and what is make it special" v-model="recipeData.description">
						</BaseTextArea>
					</div>
					<!-- Recipe Description End -->

					<!-- Recipe Cateogry Start -->
					<div class="mb-3"> <!-- 4 -->
						<BaseSelect :data="['Breakfast', 'Lunch', 'Dinner', 'Meals', 'Snacks']" v-model="recipeData.category">
						</BaseSelect>
					</div>
					<!-- Recipe Category End -->
				</div>
			</div>
			<!-- General Information End -->

			<!-- Time Setting Start -->
			<div class="border-top py-1">
				<p class="my-3 fs-5 fw-semibold">Time Setting</p>
				<div>
					<!-- Preparation Time Start -->
					<div class="mb-3"> <!-- 5 -->
						<BaseInput type="number" identity="prepTime" placeholder="0" label="Prep Time"
							v-model="recipeData.prepTime"></BaseInput>
					</div>
					<!-- Preparation Time End -->

					<!-- Cook Time Start -->
					<div class="mb-3"> <!-- 6 -->
						<BaseInput type="number" identity="cookTime" placeholder="0" label="Cook Time"
							v-model="recipeData.cookTime"></BaseInput>
					</div>
					<!-- Cook Time End -->

					<!-- Total Time Start -->
					<div class="mb-3"> <!-- 7 -->
						<BaseInput type="number" identity="totalTime" placeholder="0" label="Total Time"
							v-model="recipeData.totalTime" @totalTimeFocus="totalTime" readonly="1"></BaseInput>
					</div>
					<!-- Total Time End -->
				</div>
			</div>
			<!-- Time Setting End -->

			<!-- Ingredients Start -->
			<div class="border-top py-1">
				<p class="my-3 fs-5 fw-semibold">Ingredients</p>
				<p>
					Enter one ingredient per line. Include the quantity (i.e. cups,
					tablespoons) and any special preparation (i.e. sifted, softened,
					chopped). Use optional headers to organize the different parts of the
					recipe (i.e. Cake, Frosting, Dressing).
				</p>
				<div>
					<div class="mb-3 row" v-for="count in ingredientCount" :key="count">
						<!-- Ingredient Input Start -->
						<div class="col-lg-11 col-11"> <!-- 8 -->
							<BaseInput type="text" identity="ingredient" placeholder="Ex: 1 cups sugar"
								v-model="recipeData.ingredients[count - 1]"></BaseInput>
						</div>
						<!-- Ingredient Input End -->
						<div class="col-lg-1 col-1 col-form-label align-self-end delete-ingredient" style="color: #cb3a31"
						v-if="ingredientCount > 1" @click="deleteIngredient(count - 1)">
							<i class="fa-regular fa-trash-can px-1"></i><span class="d-none d-md-inline">Delete</span>
						</div>
					</div>
				</div>
				<!-- Add More Button Start -->
				<!-- 9 -->
				<base-button class="new-ingredient-btn px-3 py-2" type="button" @clickButton="addIngredient">
					<i class="fa-solid fa-plus me-2"></i>Add More</base-button>
				<!-- Add More Button Start -->
			</div>
			<!-- Ingredients End -->

			<!-- Direction Start -->
			<div class="border-top my-3">
				<p class="my-3 fs-5 fw-semibold">Directions</p>
				<p>
					Explain how to make your recipe, including oven temperatures, baking
					or cooking times, and pan sizes, etc. Use optional headers to organize
					the different parts of the recipe
				</p>
				<div>
					<div class="mb-3 row" v-for="count in directionCount" :key="count">
						<!-- Direction Input Start -->
						<div class="col-lg-11 col-11"><!-- 10 -->
							<BaseInput type="text" identity="direction" placeholder="Ex: 1 cup sugar" 
							v-model="recipeData.directions[count - 1]"></BaseInput>
						</div>
						<!-- Direction Input End -->
						<div class="col-lg-1 col-1 col-form-label align-self-end delete-ingredient" style="color: #cb3a31"
						v-if="directionCount > 1" @click="deleteDirection(count - 1)">
							<i class="fa-regular fa-trash-can px-1"></i><span class="d-none d-md-inline">Delete</span>
						</div>
					</div>
				</div>
				<!-- Add More Button Start -->
				<!-- 11 -->
				<base-button class="new-ingredient-btn px-3 py-2" type="button" @clickButton="addDirection">Add More</base-button>
				<!-- Add More Button End -->
			</div>
			<!-- Direction End -->

			<!-- Form Button Start -->
			<div class="border-top py-3 d-flex my-4 justify-content-end">
				<!-- Cancel Button Start -->
				<!-- 12 -->
				<BaseButton class="cancel-btn px-3 py-2 ms-1">Cancel</BaseButton>
				<!-- Cancel Button End -->

				<!-- Submit Button Start -->
				<!-- 13 -->
				<BaseButton class="submit-recipe px-3 py-2 ms-1">Submit</BaseButton>
				<!-- Submit Button End -->
			</div>
			<!-- Form Button End -->
		</form>
	</li>
</template>

<style scoped>
	.image {
  width: 180px; 
  height: 180px; 
  object-fit: cover; 
  border-radius: 8px; 
}
</style>
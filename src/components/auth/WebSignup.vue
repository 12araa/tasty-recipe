<script setup>
import BaseInput from "../ui/BaseInput.vue";
import BaseButton from "../ui/BaseButton.vue";
import { reactive, ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const signupData = reactive({
  firstname: "",
  lastname: "",
  username: "",
  email: "",
  password: "",
  confirmationPassword: "",
  isLogin: false,
  imageLink: "",
});

const passwordStatusDisplay = ref("none")

const passwordCheck = () => {
  if (signupData.password.length < 8) {
    passwordStatusDisplay.value = "block"
  } else {
    passwordStatusDisplay.value = "none"
  }
};

const confirmationPasswordDoesNotMatch = ref("none");
const confirmationPasswordMatch = ref("none");

const confirmationPasswordCheck = () => {
  if (signupData.confirmationPassword === "") {
    confirmationPasswordDoesNotMatch.value = "none";
    confirmationPasswordMatch.value = "none";
    return;
  }

  if (signupData.password !== signupData.confirmationPassword) {
    confirmationPasswordDoesNotMatch.value = "block";
    confirmationPasswordMatch.value = "none";
    return;
  }

  confirmationPasswordDoesNotMatch.value = "none";
  confirmationPasswordMatch.value = "block";
};

const checkImage = (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.readAsDataURL(file);

  reader.addEventListener("load", () => {
    signupData.imageLink = reader.result;

  });
};

const store = useStore()
const router = useRouter()

const register = async () => {
  if (
    signupData.password !== signupData.confirmationPassword || 
    signupData.password.length <8
  ) {
    signupData.confirmationPassword = "";
    signupData.password = "";
    confirmationPasswordDoesNotMatch.value = "none";
    confirmationPasswordMatch.value = "none";
  } else {
    await store.dispatch ("auth/getRegisterData", signupData);
    router.push("/");
  }
};

</script>

<template>
  <div class="container-fluid py-5" style="background-color: #f5f5f5">
    <div style="background-color: #ffffff" class="p-5 m-auto signup-form">
      <div class="text-center">
        <router-link to="/">
          <img src="@/assets/images/Logo.png" alt="Logo">
        </router-link>
        <h2 class="mt-4">Create your account</h2>
        <p>Enter your details to use all the app features.</p>
      </div>
      <form class="mt-3" @submit.prevent="register">
        <div class="row">
          <div class="col-md-6">
            <!-- Firstname -->
            <base-input type="text" identity="firstname" placeholder="Ex: Jack" label="Firstname" v-model="signupData.firstname">
            </base-input>
          </div>
          <div class="col-md-6">
            <!-- Lastname -->
            <base-input type="text" identity="lastname" placeholder="Ex: Daniel" label="Lastname" v-model="signupData.lastname">
            </base-input>
          </div>
        </div>
        <div class="my-4">
          <!-- Username -->
          <BaseInput type="text" identity="username" placeholder="Your username" label="Username" v-model="signupData.username">
          </BaseInput>
        </div>
        <div class="my-4">
          <!-- Email -->
          <BaseInput type="email" identity="email" placeholder="Your email address" label="Email" v-model="signupData.email">
          </BaseInput>
        </div>
        <div class="my-4"><!-- Password -->
          <BaseInput type="password" identity="password" placeholder="Your password" label="Password"
            v-model="signupData.password" @keyInput="passwordCheck">
          </BaseInput>
          <p class="text-danger mt-1 fw-medium" style="font-size: 11px;" :style="{ display: passwordStatusDisplay }">
            The password field must be at least 8 characters
          </p>
        </div>
        <div class="my-4"><!-- Confirm Password -->
          <BaseInput type="password" identity="confirmationPassword" placeholder="Same with password"
            label="Confirmation Password" v-model="signupData.confirmationPassword"
            @keyInput="confirmationPasswordCheck">
          </BaseInput>
          <p class="text-danger mt-1 fw-medium" style="font-size: 11px;"
            :style="{ display: confirmationPasswordDoesNotMatch }">
            The password confirmation does not match
          </p>
          <p class="text-success mt-1 fw-medium" style="font-size: 11px;"
            :style="{ display: confirmationPasswordMatch }">
            The password confirmation does match
          </p>
        </div>
        <div class="my-4">
          <BaseInput type="file" identity="recipeImage" label="Profile Photo" :isImage="true" @input="checkImage">
            <div>
              <div class="border p-1 mt-2 rounded-circle">
                <img :src="signupData.imageLink" class="rounded-circle" width="140" height="150"
                  style="object-fit: cover;">
              </div>
              <div class="text-center" style="transform: translateY(-24px);">
                <i class="fa-solid fa-camera fs-5 p-2
						rounded-circle bg-white"></i>
              </div>
            </div>
          </BaseInput>
        </div>
        <base-button class="login w-100 my-3"> Register
        </base-button>
      </form>
      <div class="text-center mt-4">
        <p class="fw-semibold">
          Already have account? <span style="color: #4c4ddc">
            <RouterLink to="/login" class="text-decoration-none">Login
            </RouterLink>
          </span>
        </p>
      </div>
    </div>
  </div>
</template>

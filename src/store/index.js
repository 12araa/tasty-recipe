import { createStore } from "vuex";
import auth from "./auth";
import recipe from "./recipe";

export const store = createStore({
	modules: {
		recipe,
		auth
	}
})
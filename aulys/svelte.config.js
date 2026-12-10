import adapter from "@sveltejs/adapter-vercel";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
// import Fa from "svelte-fa/dist/fa.svelte";
// import {
//   faCaretDown,
//   faCaretUp,
// } from "@fortawesome/free-solid-svg-icons/index.es";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://kit.svelte.dev/docs/integrations#preprocessors
  // for more information about preprocessors
  preprocess: vitePreprocess(),

  kit: {
    adapter: adapter({ runtime: "nodejs26.x" }),
  },
};

export default config;

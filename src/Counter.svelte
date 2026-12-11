<script>
  import { state } from "./Counter.svelte.js";
</script>

<button onclick={() => state.count++}>Click me!</button>
<p>Clicked {state.count} times.</p>

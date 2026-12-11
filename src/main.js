import { Island } from "@11ty/is-land";

Island.addInitType("svelte", async (target) => {
  const { mount } = await import("svelte");
  const component = await import(/* @vite-ignore */ target.getAttribute("import"));

  mount(component.default, {
    target: target,
    props: {},
  });
});

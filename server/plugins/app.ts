export default defineNitroPlugin(nitroApp => {
  const serverData = Date.now();

  Object.assign(nitroApp, { serverData });
})
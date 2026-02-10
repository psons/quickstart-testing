# Vue.js Entry Point

The entry point for the Vue.js application is in `public/index.js`.

A new Vue instance is created using:

```javascript
const app = new Vue({
  el: "#app",
  // ...
});
```

The `el: "#app"` property tells Vue to mount the application on the HTML element with the `id` of `app`. This element is located in `public/index.html`:

```html
<div id="app">
  <!-- Vue.js managed content -->
</div>
```

Everything inside this `div` is controlled by the Vue.js application.

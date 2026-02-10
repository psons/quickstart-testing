# Connecting Vue.js in `index.js` to `index.html`

In this project, Vue.js is used to create a reactive UI. The connection between the JavaScript code in `public/index.js` and the HTML in `public/index.html` is established through a Vue instance.

## The Vue Instance

In `public/index.js`, a new Vue instance is created:

```javascript
const app = new Vue({
  el: "#app",
  data: {
    // ...
  },
  methods: {
    // ...
  }
});
```

The `el: "#app"` property tells Vue to mount this instance on the DOM element with the `id="app"`. This is the `<div id="app">` in `public/index.html`. Everything inside this div is now controlled by this Vue instance.

## The `data` and `methods` Attributes

The object passed to the `Vue` constructor has two important properties for managing the application's state and behavior: `data` and `methods`.

### Accessing Methods from HTML

The `methods` object contains all the functions that can be called from the HTML template.

```javascript
// in public/index.js
methods: {
  signIn: async function() {
    // ...
  },
  signUp: async function() {
    // ...
  }
}
```

Any function defined inside the `methods` object, such as `signIn()` and `signUp()`, becomes a method on the Vue instance. Because the instance is mounted on the `#app` element, these methods can be directly used in event handlers within that element in `public/index.html`:

```html
<!-- in public/index.html -->
<button v-on:click.prevent="signIn()">Sign In</button>
<button v-on:click.prevent="signUp()">Sign Up</button>
```

### Accessing Form Input from JavaScript

The `data` object holds the application's state. The `v-model` directive in the HTML creates a two-way binding between a form input and a property in the `data` object.

```html
<!-- in public/index.html -->
<input v-model="emailInput" type="email" placeholder="Email">
<input v-model="passwordInput" type="password" placeholder="Password">
```

```javascript
// in public/index.js
data: {
  emailInput: "",
  passwordInput: "",
  // ...
}
```

The `v-model="emailInput"` directive links the value of the email input field to the `emailInput` property in the `data` object. When the user types into the input field, `this.emailInput` in the Vue instance is automatically updated.

This allows the methods in `index.js` to access the current values of the form fields directly. For example, when `signIn()` is called, it can use `this.emailInput` and `this.passwordInput` to get the user's credentials:

```javascript
// in public/index.js
signIn: async function() {
  console.log("Attempting sign in as", this.emailInput);
  try {
    const user = await auth.signInWithEmailAndPassword(this.emailInput, this.passwordInput);
    // ...
  } catch (e) {
    // ...
  }
},
```

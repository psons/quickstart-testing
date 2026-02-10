/**
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// Initialize Firebase with a test project configuration.
firebase.initializeApp({
  projectId: "fakeproject",
  apiKey: "fakeApiKey"
});

// Get a reference to the Cloud Firestore database service.
const db = firebase.firestore();

// Get a reference to the Firebase Authentication service.
const auth = firebase.auth();

// Connect Firebase Auth to the local emulator. This allows the app
// to communicate with a local, emulated Auth instance instead of the
// production service. This is useful for testing and development.
auth.useEmulator("http://localhost:9099");

// Connect the Firestore SDK to the local emulator. This allows the app
// to communicate with a local, emulated Firestore instance instead of the
// production database. This is useful for testing and development.
db.useEmulator("localhost", 8080);

// Use Vue.js to populate the UI with data
//
// Note: there is no special integration between Vue.js and Firebase, feel free
// to use any JavaScript framework you want in your own code!
const app = new Vue({
  el: "#app",
  data: {
    currentUser: null,
    messages: [],
    msgInput: "",
    emailInput: "",
    passwordInput: "",
  },
  methods: {
    submit: function () {
      console.log("Adding message...");

      // Add a new message to the "messages" collection in Cloud Firestore.
      db.collection("messages").add({
        // The "text" field is set to the value of the message input.
        text: this.msgInput,
        // The "time" field is set to the server's timestamp.
        time: firebase.firestore.FieldValue.serverTimestamp(),
      });

      this.msgInput = "";
    },
    signUp: async function() {
      console.log("Attempting sign up as", this.emailInput);
      try {
        // Create a new user with the provided email and password.
        const user = await auth.createUserWithEmailAndPassword(this.emailInput, this.passwordInput);
        this.setUser(user);
      } catch (e) {
        console.warn(e);
      }
    },
    signIn: async function() {
      console.log("Attempting sign in as", this.emailInput);
      try {
        // Sign in an existing user with the provided email and password.
        const user = await auth.signInWithEmailAndPassword(this.emailInput, this.passwordInput);
        this.setUser(user);
      } catch (e) {
        console.warn(e);
      }
    },
    setUser: function (user) {
      this.currentUser = user;
      if (user != null) {
        console.log("Signed in as ", user);

        // Listen to the messages collection for real-time updates.
        // The onSnapshot method subscribes to the collection. The callback
        // will be called every time the collection changes.
        db.collection("messages")
          .orderBy("time", "asc")
          .onSnapshot((snap) => {
            console.log("Got data from firestore!");
            // The 'snap' object contains the query snapshot.
            // We iterate over the documents in the snapshot, get the data
            // from each document, and update the 'messages' array.
            this.messages = snap.docs.map((doc) => doc.data());
          });
      }
    }
  },
  computed: {
    signedIn: function () {
      return this.currentUser !== null;
    }
  },
  created: function () {
    // Listen to auth state
    this.setUser(auth.currentUser);
    auth.onAuthStateChanged((user) => {
      this.setUser(user);
    });


  },
});

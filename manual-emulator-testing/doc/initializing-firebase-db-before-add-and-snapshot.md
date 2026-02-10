# Where the Firebase Name is Loaded

The `firebase` object is loaded from the Firebase SDKs, which are included as script tags in `public/index.html`:

```html
<!-- Firebase SDKs -->
<script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.1.0/firebase-firestore-compat.js"></script>
```

It is then initialized in `public/index.js`.

# Initializing Firestore DB

In `public/index.js`, the Firestore database is initialized in a few steps.

First, a test project configuration is passed to `firebase.initializeApp`:

```javascript
// Initialize Firebase with a test project configuration.
firebase.initializeApp({
  projectId: "fakeproject",
  apiKey: "fakeApiKey"
});
```

Next, a reference to the Cloud Firestore database service is obtained:

```javascript
// Get a reference to the Cloud Firestore database service.
const db = firebase.firestore();
```

Finally, the db is connected to the local emulator:

```javascript
// Connect the Firestore SDK to the local emulator. This allows the app
// to communicate with a local, emulated Firestore instance instead of the
// production database. This is useful for testing and development.
db.useEmulator("localhost", 8080);
```

Before `db.collection("messages").add` can be called successfully, the `db` object must be in a state where it is initialized and connected to the emulator. This ensures that the app is communicating with the local Firestore instance.

## Effect of Auth Variable

In `public/index.js`, an `auth` variable is initialized to handle user authentication:

```javascript
const auth = firebase.auth();
auth.useEmulator("http://localhost:9099");
```

While user sign-in and sign-up are implemented, the `db.collection("messages").add` call is not directly affected by the user's authentication status. This is because the Firestore security rules in `firestore.rules` for writing to the `messages` collection do not require authentication:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{message} {
      // ...
      allow write: if request.resource.data.keys().hasOnly(['text', 'time'])
    }
  }
}
```

However, it is important to note that reading from the `messages` collection *does* require authentication, as defined in the security rules. Therefore, the `auth` setup is crucial for the application to be able to display messages.

## onSnapshot Authentication Requirement

The call to `db.collection("messages").orderBy("time", "asc").onSnapshot` is a real-time listener that performs a read operation on the "messages" collection. For this to succeed, two conditions must be met:

1.  **DB Initialization:** The `db` object must be initialized and connected to the emulator as described in the [Initializing Firestore DB](#initializing-firestore-db) section.
2.  **User Authentication:** The `firestore.rules` specify that reading from the `messages` collection requires authentication:
    ```
    allow read: if request.auth.token.email != null;
    ```
    Therefore, the `auth` object must be initialized, and a user must be successfully signed in before the `onSnapshot` listener is attached. In `public/index.js`, this is handled by only calling `onSnapshot` inside the `setUser` function when a `user` object is present.
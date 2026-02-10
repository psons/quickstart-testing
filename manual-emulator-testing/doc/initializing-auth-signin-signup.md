# Initializing Firebase Auth and Managing Users

This document explains the process of initializing the Firebase Authentication object, creating user accounts, and signing users in within the context of this example application. It also covers how Firebase Authentication integrates with Firestore Security Rules to protect your data.

The js code steps that follow are implemeted in  public/index.js in this project.
Refer to [Initializing Firestore DB For Add and Snapshot](doc/initializing-firebase-db-before-add-and-snapshot.md) for additional detail about how this project loads the Firebase SDK and initializes the database 

## 1. Initializing the Auth Object

Before you can use any Firebase Authentication features, you need to get an `auth` object instance.

```javascript
// Get a reference to the Firebase Authentication service.
const auth = firebase.auth();
```

For development and testing, it's best practice to use the local Firebase Emulator Suite. To connect the Authentication SDK to the local emulator, you use the `useEmulator` method.

```javascript
// Connect Firebase Auth to the local emulator
auth.useEmulator("http://localhost:9099");
```

This redirects all authentication requests to your local machine, preventing you from accidentally creating or modifying users in your production Firebase project.

## 2. Creating a User Account

To create a new user account, you can use the `createUserWithEmailAndPassword` method. This method takes the user's email and password as arguments and creates a new user in the Firebase Authentication backend (or the local emulator).

```javascript
// Create a new user with the provided email and password.
const user = await auth.createUserWithEmailAndPassword(this.emailInput, this.passwordInput);
```

Upon successful creation, this method returns a `User` object containing information about the newly created user.

## 3. Signing In a User

Before a user signs in, the `auth.currentUser` property is `null`. To sign in an existing user, you use the `signInWithEmailAndPassword` method. This method also takes the user's email and password.

```javascript
// Sign in an existing user with the provided email and password.
const user = await auth.signInWithEmailAndPassword(this.emailInput, this.passwordInput);
```

If the credentials are correct, this method returns the `User` object for the signed-in user. This object, also accessible via `auth.currentUser`, contains properties about the user, such as their unique ID (`uid`), email address (`email`), and whether their email has been verified (`emailVerified`). The presence of this object indicates that the user is successfully authenticated.

## 4. Authorization and Firestore Rules

Firebase Authentication is tightly integrated with other Firebase services like Cloud Firestore. You can define security rules for your database that check if a user is authenticated before allowing them to read or write data.

In this project, the `firestore.rules` file has the following rule for the `messages` collection:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{message} {
      // ...
      allow read: if request.auth.token.email != null;
      // ...
    }
  }
}
```

This rule states that a user can only read documents from the `messages` collection if their authentication token contains an email address (`request.auth.token.email != null`).

When you perform a Firestore query, the Firebase SDK automatically includes the current user's authentication token in the request. The Firestore backend then evaluates your security rules using the information in this token. If the user is not signed in, `request.auth` will be `null`, and the read operation will be denied. This is why a user must be signed in to see the messages in the chat application.

The token itself is created by the Firebase Authentication service upon a successful sign-in. At that point, the server generates both a short-lived ID token and a long-lived refresh token. The Firebase SDK automatically handles these tokens, persisting them in storage (typically IndexedDB in a web browser) to maintain the user's session across page reloads. The SDK includes the ID token in the header of every request sent to a Firebase service. When the ID token expires, the SDK automatically uses the refresh token to obtain a new one from the authentication server without requiring the user to sign in again. This entire process is managed by the SDK, ensuring that requests are always authenticated with a valid token.

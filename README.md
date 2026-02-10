# Firebase Testing Quickstarts

A collection of quickstart samples demonstrating testing patterns for Firebase services.

The repository is broken up by testing strategy:

  * **[Unit testing security rules](unit-test-security-rules/README.md)** - 
  write unit tests for your Realtime Database and Cloud Firestore security
  rules using `mocha` and the `@firebase/rules-unit-testing` library.
    * unit-test-security-rules-v9/doc/Security-Rules-V9-Differences.md
  * **[Unit testing Cloud Functions](unit-test-cloud-functions/README.md)** -
  write unit tests for your Cloud Functions using the `firebase-functions-test` SDK.
  * **[Connect your app to the Emulator Suite](manual-emulator-testing/README.md)** -
  connect the Firebase SDKs in your app directly to the local emulators and manually
  test your app.
    * **[Vue js entry for this UI](manual-emulator-testing/doc/vue-entry-note.md)** - Introduce Vue js in this project
    * **[Vue connects the HTML and JS for signup and signin code](manual-emulator-testing/doc/vue-connect-html-js-for-signup-signin.md)** - describe form handler functions and data usage in Vue js
    * **[Initializing Firebase Auth and Managing Users](manual-emulator-testing/doc/initializing-auth-signin-signup.md)** - describes initializing the auth object, handling user name and password, and the use of tokens behind the scens by the Firebase SDK.
    * **[Initializing Firebase DB](manual-emulator-testing/doc/initializing-firebase-db-before-add-and-snapshot.md)** - Initialize the database object for adding data and autorize to recieve snapshots
    * **[UI and Firebase update cycle (using Vue)](manual-emulator-testing/doc/messages-array-display-store-lifecycle-note.md)** - how the display of messages is updated when new data is received from a Firestore snapshot.

## How to make contributions?

Please read and follow the steps in the [CONTRIBUTING.md](CONTRIBUTING.md)

## License
See [LICENSE](LICENSE)

## Build Status

[![Actions Status][gh-actions-badge]][gh-actions]

[gh-actions]: https://github.com/firebase/quickstart-testing/actions
[gh-actions-badge]: https://github.com/firebase/quickstart-testing/workflows/CI%20Tests/badge.svg

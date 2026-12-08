/* ============================================================================
   firebase-config.js
   Lecture "Foundations of Family Business", University of Siegen
   Dr. Christian Neusser, Chair of Family Business & Entrepreneurial Orientation
   ============================================================================
   Provides the Firebase configuration as window.FIREBASE_CONFIG. The live quiz
   (live-admin.html, live-quiz.html), the polls (poll.html), the word cloud
   (cloud.html) and the class statistics of the self-test (quiz.html) read it
   to connect to the Realtime Database.

   The values below are those of the existing project "osnabrueck-quiz"
   (same technique as the live quiz of the trial lecture in Osnabrueck).
   To use a project of its own, replace all values (steps: create a Firebase
   project, create a Realtime Database in region europe-west1, register a web
   app, copy the configuration shown).

   DATABASE RULES: for the time of the lecture the rules must be open:
       { "rules": { ".read": true, ".write": true } }
   Lock them again after the lecture (".read": false, ".write": false) or
   delete the data. With open rules anyone who knows the database URL can
   read and write.

   Data paths used by this site:
       rooms/<code>/...            live quiz (as in the Osnabrueck version)
       rooms/FBPOLLS/polls/...     polls, word cloud, self-test statistics
============================================================================ */

window.FIREBASE_CONFIG = {
  apiKey:            "AIzaSyA5NGTuVJS03zx5qAzdWLpayHa_aD3uJVk",
  authDomain:        "osnabrueck-quiz.firebaseapp.com",
  databaseURL:       "https://osnabrueck-quiz-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:         "osnabrueck-quiz",
  storageBucket:     "osnabrueck-quiz.firebasestorage.app",
  messagingSenderId: "657293657830",
  appId:             "1:657293657830:web:7e30c1a02a28fc066ddd27"
};

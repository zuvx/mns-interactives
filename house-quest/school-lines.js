/* ============================================================
   House Quest school mode: everything the game says, in one place.

   school.js and school-ui.js take their words from here, and
   House Quest/tools/make-audio.mjs turns every line into an MP3 with
   the project's two voices, so what is shown and what is heard never
   drift apart. Plain English for EAL pupils: no idioms. Pure data, so
   Node can load it too.
   ============================================================ */
(function () {
  'use strict';

  var Lines = {
    /* Wafi and the game (voice: Alice) */
    letsFind: function (colour) { return 'Let\'s find the ' + colour + ' doors!'; },
    find: function (colour, left) { return 'Find the ' + colour + ' doors. ' + left + ' to go!'; },
    goUpstairs: ' Go upstairs!',
    goDownstairs: ' Go downstairs!',
    getCup: 'Get the House Cup from reception!',
    takeCup: 'Take the House Cup to the notice board upstairs!',
    handedIn: 'Points handed in. Well done!',
    openAllFirst: function (left) { return 'Open all 6 chests first! ' + left + ' to go.'; },
    allOpen: 'All the chests are open! Get the House Cup from reception.',
    bump: 'Ouch! You lost a point. Jump on top instead!',
    bumpFree: 'Oops! Jump on top to squash it.',
    squash: 'Squash! It has gone.',
    letter: function (letter, value) { return letter + ' for ' + value + '!'; },
    star: function (perPoint) { return 'Stars! ' + perPoint + ' stars win 1 point.'; },
    thrives: 'You spelled THRIVES!',
    paw: function (found, of) { return 'A golden paw! ' + found + ' of ' + of + ' found.'; },
    door: function (name) { return 'That door goes to ' + name + '.'; },
    decoy: function (theirs, mine) { return 'That door is ' + theirs + '. Find a ' + mine + ' one!'; },
    teacher: function (t) { return t.name + ': ' + t.line; },
    handInLeft: function (left) { return 'You still have ' + left + (left === 1 ? ' chest' : ' chests') + ' to open. Hand in your points now?'; },
    handInNoCup: 'You haven\'t got the House Cup yet. Hand in your points now?',
    handInCarrying: 'You have the House Cup! Hand in your points now?',

    /* Signing in from the house QR code, and sending the points (points.js) */
    scanQr: 'Scan your house QR code to start.',
    SEND: {
      sent: 'Your points are on their way to your house!',
      offline: 'Points not sent yet. Check the Wi-Fi and tap Try again.',
      hours: 'House points only count in school time. See you in class!',
      cap: 'Your house has played all its games this week. Well done, team!',
      code: 'That code didn\'t work. Ask your teacher.'
    },

    /* The THRIVES rivals (voice: Daniel): their name, what they say before the
       question, and what they say once they have changed their mind. */
    RIVALS: {
      sam:       { name: 'Solo Sam', before: 'I\'ll win on my own!', after: 'Teams are better!' },
      gus:       { name: 'Give-up Gus', before: 'It\'s too hard, I quit!', after: 'I\'ll keep trying!' },
      tourist:   { name: 'The Lost Tourist', before: 'Where am I?', after: 'I love Bahrain!' },
      professor: { name: 'Professor Owl', before: 'Bet you can\'t answer this!', after: 'You\'re a real thinker!' }
    },

    /* How to play: six cards before every game (voice: Alice) */
    HOW_TO: [
      'Find the doors in your house colour.',
      'Open a door and answer the question to win points.',
      'Pick up the THRIVES letters and the stars. They give you extra points!',
      'Watch out for Grumbles! Jump on top to squash them.',
      'You might meet Solo Sam, Give-up Gus and their friends. Answer their question to win!',
      'When all your chests are open, get the House Cup from reception. Take it to the notice board upstairs!'
    ],

    /* The ending (voice: Daniel) */
    endWell: 'Well done! Your points are on the board.',
    endZero: 'Thanks for playing! Try again next week.',

    /* Words a 7-year-old learning English trips over; check-school.js keeps them out. */
    IDIOMS: ['cat nap', 'eat my lunch', 'got rid of', 'piece of cake', 'over the moon', 'break a leg']
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = Lines; return; }
  window.SchoolLines = Lines;
})();

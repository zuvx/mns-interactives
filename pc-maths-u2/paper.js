/* Unit 2 Counting and sequences (B) Progress Check (Collins Stage 3, 14 marks), Thursday 26 November
   2026, for the Support Player (Learning Tools/support-player). The paper isn't changed: same six
   questions, same parts, same order, same marks. What changes is how he gets to it (CLAUDE.md,
   "Actividades adaptadas para Hasan"): read aloud, one part at a time, steps to tick, digits on a pad,
   ringing by tapping, the pattern built with buttons. No step gives a number, a jump or a rule.
   Pictures are our own drawings (crayons, penguins, pentagons in progress-check.html), not Collins'
   artwork. Pupil code only: this page may be on a public link. */
window.PAPER = {
  id: "maths-u2-pc",
  title: "Counting and sequences: Progress Check",
  code: "S01",
  intro: "Six questions, one part at a time. An adult is with you.",
  audio: "",   // "audio/" once the Alice clips are recorded; empty = the iPad's British voice
  adjust: { read: true, spell: false, dictate: false, other: ["linking cubes on the table", "steps checklist", "digits on a number pad"] },
  evidenceNote: "Mark scheme: Collins Stage 3 Unit 2, 14 marks. 1a and 2a: the auto mark takes 180–220 and 220–260; the scheme also says \"accept an estimate range up to +20\", so check a wider one. 1b and 2b: suggested 1 when every ring holds 10. Q6: up to 2 marks by professional judgement; the suggestion is 2 when all three parts and sentences are right, 1 when half are.",
  questions: [
    { id: "q1a", n: "1a", type: "range", marks: 1, sceneOf: "q1b", key: [180, 220],
      text: "Estimate how many crayons there are. Give your answer as a range.",
      say: "Question 1 a. Estimate how many crayons there are. Give your answer as a range. Don't count them all. Make a good guess, between a smaller number and a bigger number.",
      frame: ["Between", "and", "crayons."],
      steps: ["Look at the whole picture. Don't count them all.", "Picture a group of 10 crayons. About how many groups like that are there?", "Think of a smaller number and a bigger number. The real answer is in between.", "Tap a box, then tap the digits."] },

    { id: "q1b", n: "1b", type: "group", marks: 1, size: 10, scene: { item: "crayon", total: 200, cols: 16, seed: 7 },
      text: "Draw a ring around a group of 10 crayons, then keep making groups of 10 to help you count them.",
      say: "Question 1 b. Draw a ring around a group of 10 crayons, then keep making groups of 10 to help you count them. Tap 10 crayons, then tap Ring them.",
      steps: ["Tap crayons that are close together. Count out loud as you tap: 1, 2, 3, up to 10.", "Tap Ring them. Your 10 crayons change colour.", "Start a new group of 10. Keep going.", "Made a mistake? Tap Undo last ring."] },

    { id: "q1c", n: "1c", type: "number", marks: 1, sceneOf: "q1b", key: 200,
      text: "How many crayons are there altogether?",
      say: "Question 1 c. How many crayons are there altogether?",
      frame: ["There are", "crayons."],
      steps: ["Count your rings in tens: 10, 20, 30 and so on.", "Any crayons without a ring? Count them on, in ones.", "Tap the box, then tap the digits."] },

    { id: "q2a", n: "2a", type: "range", marks: 1, sceneOf: "q2b", key: [220, 260],
      text: "Estimate how many penguins there are. Give your answer as a range.",
      say: "Question 2 a. Estimate how many penguins there are. Give your answer as a range. Don't count them all. Make a good guess, between a smaller number and a bigger number.",
      frame: ["Between", "and", "penguins."],
      steps: ["Look at the whole picture. Don't count them all.", "Picture a group of 10 penguins. About how many groups like that are there?", "Think of a smaller number and a bigger number. The real answer is in between.", "Tap a box, then tap the digits."] },

    { id: "q2b", n: "2b", type: "group", marks: 1, size: 10, scene: { item: "penguin", total: 240, cols: 16, seed: 11 },
      text: "Draw a ring around a group of 10 penguins, then keep making groups of 10 to help you count them.",
      say: "Question 2 b. Draw a ring around a group of 10 penguins, then keep making groups of 10 to help you count them. Tap 10 penguins, then tap Ring them.",
      steps: ["Tap penguins that are close together. Count out loud as you tap: 1, 2, 3, up to 10.", "Tap Ring them. Your 10 penguins change colour.", "Start a new group of 10. Keep going.", "Made a mistake? Tap Undo last ring."] },

    { id: "q2c", n: "2c", type: "number", marks: 1, sceneOf: "q2b", key: 240,
      text: "How many penguins are there altogether?",
      say: "Question 2 c. How many penguins are there altogether?",
      frame: ["There are", "penguins."],
      steps: ["Count your rings in tens: 10, 20, 30 and so on.", "Any penguins without a ring? Count them on, in ones.", "Tap the box, then tap the digits."] },

    { id: "q3a", n: "3a", type: "seq", marks: 1,
      seq: [324, 327, 330, 333, 336, 339, 342, null, null, null], key: [345, 348, 351],
      text: "Complete the sequence.",
      say: "Question 3 a. Complete the sequence. 324, 327, 330, 333, 336, 339, 342, then three empty boxes.",
      steps: ["Look at the first two numbers. How much do they change by? Use cubes or count on your fingers.", "Check two more numbers side by side. Is it the same change?", "Make the same change from the last number. Put it in the first box.", "Do the same for the next box, and the next."] },

    { id: "q3b", n: "3b", type: "rule", marks: 1, key: ["add", 3],
      text: "What is the rule?",
      say: "Question 3 b. What is the rule? Look at the sequence in question 3 a.",
      steps: ["Look back at question 3a. Do the numbers get bigger or smaller?", "Bigger: tap add. Smaller: tap subtract.", "How much is each change? Tap the box, then the digit."] },

    { id: "q4a", n: "4a", type: "seq", marks: 1,
      seq: [543, 539, null, 531, 527, 523, null, 515, 511, null], key: [535, 519, 507],
      text: "Write the missing numbers.",
      say: "Question 4 a. Write the missing numbers. 543, 539, empty box, 531, 527, 523, empty box, 515, 511, empty box.",
      steps: ["Find two numbers side by side. How much do they change by?", "Check two more numbers side by side. Is it the same change?", "To fill a box, make the same change from the number before it.", "Check: does the number after the box follow on too?"] },

    { id: "q4b", n: "4b", type: "rule", marks: 1, key: ["subtract", 4],
      text: "What is the rule?",
      say: "Question 4 b. What is the rule? Look at the numbers in question 4 a.",
      steps: ["Look back at question 4a. Do the numbers get bigger or smaller?", "Bigger: tap add. Smaller: tap subtract.", "How much is each change? Tap the box, then the digit."] },

    { id: "q5a", n: "5a", type: "seq", marks: 1,
      seq: [884, 890, 896, null, null, 914, 920, 926, null, 938], key: [902, 908, 932],
      text: "Write the missing numbers.",
      say: "Question 5 a. Write the missing numbers. 884, 890, 896, empty box, empty box, 914, 920, 926, empty box, 938.",
      steps: ["Find two numbers side by side. How much do they change by?", "Check two more numbers side by side. Is it the same change?", "To fill a box, make the same change from the number before it.", "Check: does the number after the box follow on too?"] },

    { id: "q5b", n: "5b", type: "rule", marks: 1, key: ["add", 6],
      text: "What is the rule?",
      say: "Question 5 b. What is the rule? Look at the numbers in question 5 a.",
      steps: ["Look back at question 5a. Do the numbers get bigger or smaller?", "Bigger: tap add. Smaller: tap subtract.", "How much is each change? Tap the box, then the digit."] },

    { id: "q6", n: "6", type: "pattern", marks: 2, unit: "pentagon", step: 5, given: 3, parts: [4, 5, 6],
      text: "Adele drew a pattern of shapes that increases each time. Draw the next three parts of Adele's pattern and write the number sentences to describe the pattern.",
      say: "Question 6. Adele drew a pattern of shapes that increases each time. Here are the first three parts of her pattern. Draw the next three parts of Adele's pattern, and write the number sentences to describe the pattern.",
      steps: ["Look at parts 1, 2 and 3. What changes each time? Build them with cubes if it helps.", "Part 4: tap the shape buttons until the picture is right.", "Now its number sentence: tap the number button until it matches, then put the total in the box.", "Do the same for part 5 and part 6."] },
  ],
};

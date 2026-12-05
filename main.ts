// One-Liner Laugh-Off — main.ts
const LINES = [
  "My sleep schedule has trust issues; every night it shows up and every night I stand it up.",
  "I told my WiFi we need to talk about its commitment issues; now it only connects when I'm eating.",
  "Adulthood is just googling how to fix things and hoping the video skips the part where you needed to start last week.",
  "I put 'excellent multitasker' on my resume, which is how I proofread this resume while it was already submitted.",
  "My plants survive on neglect and spite, which is honestly the strongest relationship I have ever maintained.",
  "Gym memberships are subscriptions to a person you briefly imagine after buying the membership.",
];
const pick = LINES[Math.floor(Math.random() * LINES.length)];
console.log(pick);
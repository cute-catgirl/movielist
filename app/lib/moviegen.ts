// moviegen.ts
// December 4, 2026
// Utility functions for generating random movie titles, actors, and years, used as placeholders
// Contains lists of words that are combined together to make titles and actors
// Years are simply random numbers between 1900 and 2100

// WORDS
const nouns: string[] = [
    "Knight",
    "Lesbian",
    "Cat",
    "Hearthian",
    "Sock",
    "Rock",
    "Stone",
    "Robot",
    "LLM",
    "Elephant",
    "Mushroom",
    "Roommate",
    "Git Repo",
    "Emoji",
    "Catgirl",
    "Gamer",
    "Programmer",
    "Tardigrade",
    "Waffle",
    "Pancake",
    "Shark"
]

const adjectives: string[] = [
    "Roaring",
    "Cute",
    "Disastrous",
    "Ambidextrous",
    "Ferocious",
    "Gay",
    "Slightly Deaf",
    "Vibrant",
    "Tiny",
    "Huge",
    "Purple",
    "Invisible",
    "Transgender",
    "Epic",
    "Invisible"
]

const verbs: string[] = [
    "Eat",
    "Kill",
    "Paint",
    "Hack",
    "Delete",
    "Befriend",
    "Invent",
    "Pet",
    "Poke",
    "Defenestrate"
]

const firstNames: string[] = [
    "Mae",
    "Kenzie",
    "Phoebe",
    "Ada",
    "Ben",
    "Connor",
    "Linus",
    "Mohammed",
    "John",
    "Lena",
    "Kate",
    "Bea",
    "Gregg",
    "Angus",
    "Solanum",
    "Miku",
    "Teto",
    "N",
    "Madeline",
    "Chell",
    "Gabe",
    "Toby"
]

const lastNames: string[] = [
    "the invisible cat",
    "",
    "Moon",
    "Monaghan",
    "Atuchina",
    "Lovelace",
    "Torvalds",
    "Al-Haifi",
    "Raine",
    "La'sname",
    "Hatsune",
    "Kasane",
    "Newell",
    "Baker",
    "Bosco",
    "Wick",
    "Fox",
    "Blow",
]

const templates: string[] = [
    "The {adjective} {noun}s",
    "Revenge of the {adjective} {noun}s",
    "Revenge of the {noun}s",
    "The {noun} Movie",
    "{noun}s vs. {noun}s",
    "{noun}: The Movie",
    "How to {verb} a {noun}",
    "{adjective} {noun}",
]

// Helper functions
function pickRandom<Type>(array: Type[]) {
    return array[Math.floor(Math.random() * array.length)];
}

// From https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

// Random movie title
export function randomTitle(): string {
    return pickRandom(templates)
    .replaceAll("{noun}", () => pickRandom(nouns))
    .replaceAll("{adjective}", () => pickRandom(adjectives))
    .replaceAll("{verb}", () => pickRandom(verbs))
}

// Random actor
export function randomActor(): string {
    if (getRandomInt(0,10) == 9) {
        return `${pickRandom(firstNames)} ${pickRandom(lastNames.slice(2))}-${pickRandom(lastNames.slice(2))}`;
    }
    return `${pickRandom(firstNames)} ${pickRandom(lastNames)}`;
}

// Random year
export function randomYear(): string {
    return getRandomInt(1900,2100).toString();
}
// I spent time on this I could've spent doing actual work!
// (it was totally worth it :3)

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
    "Programmer"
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

const actors: string[] = [
    "Hatsune Miku",
    "Kasane Teto",
    "Mae Moon",
    "Kenzie Monaghan",
    "Phoebe Atuchina",
    "Ada Lovelace",
    "Linus Torvalds",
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

function pickRandom<Type>(array: Type[]) {
    return array[Math.floor(Math.random() * array.length)];
}

// From https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
function getRandomInt(min: number, max: number) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

export function randomTitle(): string {
    return pickRandom(templates)
    .replaceAll("{noun}", () => pickRandom(nouns))
    .replaceAll("{adjective}", () => pickRandom(adjectives))
    .replaceAll("{verb}", () => pickRandom(verbs))
}

export function randomActor(): string {
    return pickRandom(actors);
}

export function randomYear(): string {
    return getRandomInt(1900,2100).toString();
}
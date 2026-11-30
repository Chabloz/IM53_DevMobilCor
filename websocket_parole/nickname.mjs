
const adjectives = [
  'Tiny', 'Happy', 'Blue', 'Lucky', 'Cool',
  'Sunny', 'Fuzzy', 'Crazy', 'Swift', 'Clever',
  'Mighty', 'Sleepy', 'Chill', 'Wild', 'Magic',
  'Brave', 'Cosmic', 'Sneaky', 'Bouncy', 'Gentle',
  'Funky', 'Jolly', 'Witty', 'Rapid', 'Shiny'
];

const animals = [
  'Fox', 'Panda', 'Koala', 'Otter', 'Cat',
  'Bear', 'Owl', 'Wolf', 'Tiger', 'Rabbit',
  'Penguin', 'Dolphin', 'Falcon', 'Eagle', 'Lynx',
  'Raccoon', 'Moose', 'Deer', 'Monkey', 'Lemur'
];

const usedNames = new Set();

export function generateNickname() {
  if (usedNames.size >= adjectives.length * animals.length) {
    throw new Error('No more nicknames available');
  }

  let nickname;

  do {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const animal = animals[Math.floor(Math.random() * animals.length)];
    nickname = `${adj} ${animal}`;
  } while (usedNames.has(nickname));

  usedNames.add(nickname);
  return nickname;
}

export function releaseNickname(nickname) {
  usedNames.delete(nickname);
}

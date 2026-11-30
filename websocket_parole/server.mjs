import { WSServerPubSub, WSServerError } from 'wsmini';
import { generateNickname, releaseNickname } from './nickname.mjs';

const wsServer = new WSServerPubSub({
  port: 8888,
  authCallback: () => {
    return {nickname: generateNickname()}
  }
});

const speakersList = [];

function removeSpeaker(id) {
  const index = speakersList.findIndex(user => user.id === id);
  if (index == -1) return;
  speakersList.splice(index, 1);
}

function hasSpeaker(id) {
  const index = speakersList.findIndex(user => user.id === id);
  return index != -1;
}

wsServer.addChannel('speakers', {
  usersCanPub: false,
  hookUnsub: ({ id }) => {
    if (!hasSpeaker(id)) return;
    removeSpeaker(id);
    wsServer.pub('speakers', speakersList);
  }
});

wsServer.addRpc('state', (_, { nickname }) => {
  return {speakers: speakersList, nickname };
});

wsServer.addRpc('request', (data, user) => {
  if (hasSpeaker(user.id)) return;
  speakersList.push(user);
  wsServer.pub('speakers', speakersList);
});

wsServer.addRpc('end', (data, user) => {
  if (!hasSpeaker(user.id)) return;
  removeSpeaker(user.id);
  wsServer.pub('speakers', speakersList);
});

wsServer.start();
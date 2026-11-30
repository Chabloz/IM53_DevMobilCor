import { WSClient } from 'wsmini';

function setSpeakerName(nickname) {
  document.querySelector('#me').textContent = nickname;
}

function disableAllBtn() {
  const btns = document.querySelectorAll('button');
  for (const btn of btns) btn.disabled = true;
}

function btnOn(id) {
  disableAllBtn();
  document.querySelector('#' + id).disabled = false;
}

function updateSpeakerList(speakers) {
  const speakersList = document.querySelector('#speakers-list');
  const currentSpeaker = document.querySelector("#speaker");

  const isSpeaker = speakers[0]?.id === ws.clientId;
  const isWaiting = !isSpeaker && speakers.findIndex(user => user.id === ws.clientId) != -1;

  if (isSpeaker) {
    btnOn('btn-end');
  } else if (isWaiting) {
    btnOn('btn-cancel');
  } else {
    btnOn('btn-request');
  }

  // reset DOM
  currentSpeaker.classList.remove('myself');
  currentSpeaker.textContent = '';
  speakersList.replaceChildren();
  if (speakers.length < 1) return;

  // Set the current speaker
  currentSpeaker.textContent = speakers[0].nickname;
  if (isSpeaker) currentSpeaker.classList.add('myself');

  // Show the waiting list
  const speakersChildren = [];
  for (let i = 1; i < speakers.length; i++) {
    const user = speakers[i];
    const p = document.createElement('p');
    if (user.id === ws.clientId) p.classList.add('myself');
    p.textContent = user.nickname;
    speakersChildren.push(p);
  }
  speakersList.replaceChildren(...speakersChildren);
}

// MAIN code
disableAllBtn();

const ws = new WSClient('ws://localhost:8888');
await ws.connect();

ws.sub('speakers', updateSpeakerList);

const { speakers, nickname } = await ws.rpc('state');
updateSpeakerList(speakers);
setSpeakerName(nickname);

const btnRequest = document.querySelector('#btn-request');
btnRequest.addEventListener('click', () => ws.rpc('request'));

const btnEnd = document.querySelector('#btn-end');
btnEnd.addEventListener('click', () => ws.rpc('end'));

const btnCancel = document.querySelector('#btn-cancel');
btnCancel.addEventListener('click', () => ws.rpc('end'));
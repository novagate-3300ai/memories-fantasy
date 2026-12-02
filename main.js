const cities = {
  reverse: ['비가 하늘로 오르는 도시','강한 감정을 품고 죽은 이들의 기억은 경계를 넘어 이곳에 닿는다. 해가 지지 않는 거리에는 그 기억을 먹고 자라는 잔재가 떠돈다.','역서울의 거꾸로 뒤집힌 풍경'],
  seoul: ['도윤이 달리는 밤거리','2026년 서울. 도윤은 밤에는 배달 스쿠터를 몰고 낮에는 옛 스승의 복싱장에서 일한다. 그에게 익숙한 골목에 경계가 열리며 두 세계가 서로 맞닿는다.','도윤의 옥탑방에서 바라본 서울 야경']
};
const cityButtons = document.querySelectorAll('[data-city]');
for (const button of cityButtons) {
  button.onclick = () => {
    const key = button.dataset.city;
    const [title, copy, alt] = cities[key];
    document.querySelector('#cityTitle').textContent = title;
    document.querySelector('#cityCopy').textContent = copy;
    const img = document.querySelector('#cityImage');
    img.src = 'assets/' + key + '.webp';
    img.alt = alt;
    for (const item of cityButtons) item.setAttribute('aria-pressed',String(item === button));
  };
}
const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
for (const button of document.querySelectorAll('[data-clip]')) {
  button.onclick = () => {
    const path = 'assets/clip' + button.dataset.clip;
    document.querySelector('#clipTitle').textContent = button.textContent;
    video.poster = path + '.webp';
    video.src = path + '.mp4';
    dialog.showModal();
    video.play().catch(() => {});
  };
}
document.querySelector('#close').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});

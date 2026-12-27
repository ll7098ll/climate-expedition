'use strict';
const one = s => document.querySelector(s);
const places = [
  ['darwin','다윈 · 오스트레일리아','붉은 바위 사이를 탐험하는 원정대원'],
  ['siwa','시와 · 이집트','야자나무와 농장 옆을 지나는 수로'],
  ['singapore','싱가포르','울창한 나무 사이로 보이는 공동 주택'],
  ['yakutsk','야쿠츠크 · 러시아','높은 기둥 위에 지은 집과 지상 배관'],
  ['london','런던 · 영국','게임 속 런던 탐험 장면'],
  ['cusco','쿠스코 · 페루','게임 속 쿠스코 탐험 장면']
];
if (one('#scenery')) {
  let i=0;
  function go(step) {
    i=(i+step+places.length)%places.length;
    const [file,place,alt]=places[i];
    one('#scenery').src='assets/'+file+'.jpg';
    one('#scenery').alt=alt;
    one('#location').textContent=place;
  }
  one('#prev').addEventListener('click',()=>go(-1));
  one('#next').addEventListener('click',()=>go(1));
}
const code=one('#code'),preview=one('#preview');
if (code.showModal) {
  document.querySelectorAll('[data-qr],[data-preview]').forEach(a=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    if(a.hasAttribute('data-qr')){
      one('#copy').textContent='주소 복사';
      code.showModal();
    }else{
      one('#zoom').src=a.href;
      one('#zoom').alt=a.querySelector('img').alt.replace(' 크게 보기','');
      preview.showModal();
    }
  }));
  for(const d of [code,preview]) d.addEventListener('click',e=>{
    if(e.target!==d) return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  });
}
one('#copy').onclick=async()=>{
  const link=one('.url');
  try{
    await navigator.clipboard.writeText(link.href);
    one('#copy').textContent='복사 완료';
  }catch{
    const selection=window.getSelection();
    selection.selectAllChildren(link);
    one('#copy').textContent='주소 선택됨';
  }
};

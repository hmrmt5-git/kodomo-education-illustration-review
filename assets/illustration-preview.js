(function(){
  'use strict';
  const map=window.ILLUSTRATION_MAP||{};
  const pageMap={"home":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/home-welcome.webp","alt":"緑の見える相談室の入口で、親子を穏やかに迎える相談員のイラスト","caption":"AI生成のイメージイラスト"},"ai-policy":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/ai-policy.webp","alt":"タブレットの情報を信頼できる大人と一緒に確認する様子のイラスト","caption":"AI生成のイメージイラスト"},"support-guide":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/guide-main.webp","alt":"静かな図書スペースで教育支援の本を広げる生徒と大人のイラスト","caption":"AI生成のイメージイラスト"},"support-guide/advice":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/guide-advice.webp","alt":"家庭のソファで、子どもの話を静かに聴く保護者のイラスト","caption":"AI生成のイメージイラスト"},"support-guide/qa":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/guide-qa.webp","alt":"疑問を整理するための本と小さなメモカードが置かれた机のイラスト","caption":"AI生成のイメージイラスト"},"support-guide/student":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/guide-student.webp","alt":"自分のペースで小道を歩く生徒と見守る大人のイラスト","caption":"AI生成のイメージイラスト"},"support-guide/teacher":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/guide-teacher.webp","alt":"生徒の支援について静かに相談する教職員のイラスト","caption":"AI生成のイメージイラスト"},"concerns/school":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/concerns-school.webp","alt":"玄関で学校かばんを置いた生徒に、保護者がゆっくり寄り添うイラスト","caption":"AI生成のイメージイラスト"},"development/asd":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/development-asd.webp","alt":"それぞれの好きな活動に取り組む生徒と見守る大人のイラスト","caption":"AI生成のイメージイラスト。特定の診断を表すものではありません。"},"development/adhd":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/development-adhd.webp","alt":"生徒と支援者が机の上で課題の手順を一緒に整理するイラスト","caption":"AI生成のイメージイラスト。特定の診断を表すものではありません。"},"development/ld":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/development-ld.webp","alt":"生徒と先生が読みやすい教材を一緒に確認するイラスト","caption":"AI生成のイメージイラスト。特定の診断を表すものではありません。"},"development/senses":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/development-senses.webp","alt":"音や光を調整できる静かな空間で休む生徒のイラスト","caption":"AI生成のイメージイラスト。特定の診断を表すものではありません。"},"school-life":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-main.webp","alt":"緑豊かな学校の中庭でそれぞれの時間を過ごす生徒たちのイラスト","caption":"AI生成のイメージイラスト"},"school-life/school":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-school.webp","alt":"学校の小さな学習室で先生と静かに話す生徒のイラスト","caption":"AI生成のイメージイラスト"},"school-life/parenting":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-parenting.webp","alt":"家庭でお茶を用意しながら生徒と穏やかに会話する保護者のイラスト","caption":"AI生成のイメージイラスト"},"school-life/alternatives":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-alternatives.webp","alt":"自分のペースで創作や学習に取り組める学びの場のイラスト","caption":"AI生成のイメージイラスト"},"school-life/rhythm":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-rhythm.webp","alt":"朝の光を迎えるようにカーテンを開ける生徒のイラスト","caption":"AI生成のイメージイラスト"},"school-life/learning":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-learning.webp","alt":"先生と生徒が学習課題やノートを一緒に整理するイラスト","caption":"AI生成のイメージイラスト"},"school-life/future":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/school-life-future.webp","alt":"高校生が相談員と今後の学び方について考えているイラスト","caption":"AI生成のイメージイラスト"},"reports/fair-2025":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/reports-fair.webp","alt":"教育支援の資料を紹介する交流イベントのイメージイラスト","caption":"活動テーマのイメージイラスト（AI生成）。実際の開催記録ではありません。"},"archive-review":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/archive-index.webp","alt":"活動の記録を大切に保管するアルバムや資料が並ぶ本棚のイラスト","caption":"AI生成のイメージイラスト"},"archive-review/forum":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/archive-forum.webp","alt":"教育について学び合うフォーラムのイメージイラスト","caption":"活動テーマのイメージイラスト（AI生成）。実際の開催記録ではありません。"},"archive-review/materials":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/archive-materials.webp","alt":"保存された活動写真や資料を整理する机のイラスト","caption":"AI生成のイメージイラスト"},"staff-only":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/staff-only.webp","alt":"活動記録の整理やパソコン作業をするセンター職員のイラスト","caption":"AI生成のイメージイラスト"},"site-policy":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/site-policy.webp","alt":"大切な案内文書とノートを丁寧に整えた机のイラスト","caption":"AI生成のイメージイラスト"},"sitemap":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/sitemap.webp","alt":"複数の行き先につながる緑豊かな小道のイラスト","caption":"AI生成のイメージイラスト"},"reports":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/reports-main.webp","alt":"教育支援の資料を準備する人々の協働のイラスト","caption":"活動テーマのイメージイラスト（AI生成）。実際の開催記録ではありません。"},"concerns":{"illustration":"/kodomo-education-illustration-review/assets/illustrations/concerns-main.webp","alt":"心を落ち着けて考えることができる窓辺に座る生徒のイラスト","caption":"AI生成のイメージイラスト"}};
  const reverse=Object.fromEntries(Object.entries(map).map(([k,v])=>[v.illustration,k]));
  const key='kodomo-illustration-preview-v1';
  let mode='illustration';try{if(localStorage.getItem(key)==='photo')mode='photo'}catch(_){}
  let group;
  function path(value){try{return new URL(value,location.href).pathname}catch(_){return ''}}
  function updateImage(img){
    const src=path(img.getAttribute('src')||''), orig=img.dataset.photoSrc|| (map[src]?src:reverse[src]);
    if(!orig||!map[orig])return;
    const v=pageMap[img.dataset.illustrationRoute]||map[orig];
    if(!img.dataset.photoSrc){img.dataset.photoSrc=orig;img.dataset.photoAlt=img.alt||''}
    const wanted=mode==='photo'?orig:v.illustration;
    if(src!==wanted)img.setAttribute('src',wanted);
    const alt=mode==='photo'?(img.dataset.photoAlt||''):v.alt;
    if(img.alt!==alt)img.alt=alt;
    const fig=img.closest('figure'),caption=fig&&fig.querySelector('figcaption');
    if(caption){
      if(!caption.hasAttribute('data-photo-caption'))caption.dataset.photoCaption=caption.textContent||'';
      const val=mode==='photo'?caption.dataset.photoCaption:v.caption;
      if(caption.textContent!==val)caption.textContent=val;
    }
    const archiveLink=fig&&fig.querySelector('[data-archive-original]');
    if(archiveLink)archiveLink.hidden=mode==='photo';
  }
  function render(){
    document.documentElement.dataset.comparisonMode=mode;
    document.querySelectorAll('img').forEach(updateImage);
    if(group)group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  }
  function choose(next){mode=next;try{localStorage.setItem(key,mode)}catch(_){}render()}
  function init(){
    if(!document.getElementById('illustration-compare-bar')){
      const bar=document.createElement('div'); bar.id='illustration-compare-bar';
      bar.innerHTML='<div class="illustration-compare-inner"><span class="illustration-compare-label">確認専用｜写真・イラスト比較試作版</span><div class="illustration-compare-controls" role="group" aria-label="掲載画像の表示方式"><button type="button" data-mode="illustration" aria-pressed="true">イラスト版</button><button type="button" data-mode="photo" aria-pressed="false">写真版</button></div></div>';
      document.body.insertBefore(bar,document.body.firstChild);group=bar.querySelector('.illustration-compare-controls');
      group.addEventListener('click',e=>{const b=e.target.closest('button[data-mode]');if(b)choose(b.dataset.mode)});
    }
    render();
    let scheduled=false;
    const obs=new MutationObserver(changes=>{
      if(!changes.some(c=>c.type==='attributes'||[...c.addedNodes].some(n=>n.nodeType===1&&(n.matches('img')||n.querySelector('img')))))return;
      if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;render()});
    });
    obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

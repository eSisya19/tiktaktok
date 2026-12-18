(() => {
  'use strict';
  const mobile = matchMedia('(max-width: 700px)');
  const q = selector => document.querySelector(selector);
  const main = q('main'), header = q('header'), demo = q('.demo');
  const original = [...main.childNodes], nav = q('.mobile-menu div');
  const oldMenu = [...nav.childNodes], heading = q('.demo-head');
  const oldHeading = [...heading.childNodes];
  const hero = q('.hero'), start = hero.querySelector('.primary-cta'), chat = hero.querySelector('.whatsapp-cta');
  const wa = '<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1.4-5a9.4 9.4 0 1 1 3.7 3.7Z"/><path d="M9 7q-2 1 1.2 5.2t6 3.1l.5-1.5-3-1.4-1 1-2.8-3 1-1L9.5 7Z" stroke-linejoin="round"/></svg>';
  const page = document.createElement('template');
  page.innerHTML = `
    <section class="hero" id="top"><div class="hero-grid">
      <div class="hero-copy"><h1>Your WhatsApp<br>Status, posted<br><em>for you.</em></h1>
      <p class="lead">Add your products once. Sika posts them to your WhatsApp Status and groups every day, at the time you choose.</p></div>
      <div class="hero-visual" role="img" aria-label="A seller using Sika to schedule her weekend collection"></div>
      <div class="actions"><a class="button primary-cta" data-start>Start using Sika</a><a class="button whatsapp-cta" data-chat>${wa} Chat with Sika on WhatsApp</a></div>
    </div></section>
    <div id="mh-demo"></div>
    <section class="mh-panel mh-sellers" id="features">
      <h2>What do you sell?</h2><p>Pick a shop to see an example posting day.</p>
      <div class="mh-choices" role="group" aria-label="Example shop">
        <button aria-pressed="true">Fashion</button><button aria-pressed="false">Beauty</button><button aria-pressed="false">Accessories</button>
      </div>
      <div class="mh-example" aria-live="polite"></div>
      <p class="mh-note">Choose which groups can see your products. Sika rotates the photos so you can show more of your stock.</p>
    </section>
    <section id="start" class="mh-panel mh-setup">
      <h2>Get started in<br><em>three steps.</em></h2>
      <ol><li><strong>Add three photos</strong><p>Choose products you want customers to see.</p></li>
      <li><strong>Pick a posting time</strong><p>Choose when you want Sika to share your photos each day.</p></li>
      <li><strong>Choose a plan and link WhatsApp</strong><p>Watch the short guide, then type your linking code in WhatsApp on the same phone.</p></li></ol>
      <a data-start class="mh-link">Start the tutorial <span aria-hidden="true">↗</span></a>
    </section>
    <section class="mh-panel" id="faq">
      <h2>Questions?</h2>
      <details><summary>Can I try Sika before I pay?</summary><p>You can start the tutorial, add photos and choose a posting time before paying. Choose a plan to link WhatsApp and activate Auto Post.</p></details>
      <details><summary>Do I need a second phone?</summary><p>No. On your phone, open WhatsApp and tap Settings on iPhone or the three dots on Android. Choose Linked devices, then Link a device. Tap “Link with phone number instead” and type the code shown in Sika. Keep it private.</p></details>
      <details><summary>What if my linking code expires?</summary><p>Return to Sika and tap “Get a new code”. If you’ve already paid, you don’t need to pay again.</p></details>
      <details><summary>Can I choose where my photos go?</summary><p>Yes. You can use your Status, groups you’re allowed to post in, or both. Only share with people who expect your posts and respect each group’s rules.</p></details>
      <details><summary>Can I disconnect Sika?</summary><p>Yes. Open Linked devices in WhatsApp, select Sika and tap Log out. Sika will need to be linked again to post.</p></details>
      <details><summary>Who runs Sika?</summary><p>Sika is a WhatsApp posting tool by Cryon Technologies Limited. It’s independent of Sika AG.</p></details>
      <a data-chat class="mh-link">${wa} Ask Sika on WhatsApp</a>
    </section>
    <section id="download" class="mh-panel mh-final">
      <h2>Ready for your<br><em>first post?</em></h2>
      <p>Choose three photos. Sika will guide you through the rest.</p>
      <a class="mh-go" data-start>Start using Sika</a>
      <a href="https://trysikanow.com/download/Sika.apk" download="Sika.apk" class="mh-android">Download for Android</a>
    </section>
    <div class="mh-dock" hidden><a class="mh-go" data-start>Start using Sika</a></div>`;
  const examples = [
    [['dress','New arrivals'],['bag','Weekend bags'],['shoe','Last pairs']],
    [['bottle','Morning skincare'],['bottle','Daily essentials'],['bottle','Evening routine']],
    [['watch','Everyday watches'],['cap','New caps'],['bag','Matching bags']]
  ];
  function select(buttons, change) {
    buttons.forEach((button, i) => button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      change(i);
    });
    change(0);
  }
  let cleanup;
  function layout() {
    if (!mobile.matches) { if (cleanup) cleanup(); return; }
    if (cleanup) return;
    const content = page.content.cloneNode(true);
    content.querySelectorAll('[data-start]').forEach(a=>a.href=start.href);
    content.querySelectorAll('[data-chat]').forEach(a=>{ a.href=chat.href; a.target='_blank'; a.rel='noopener noreferrer'; });
    main.replaceChildren(content);
    q('#mh-demo').replaceWith(demo);
    heading.innerHTML='<h2 id="demo-title">See how Sika works</h2><p>Follow a product from your gallery to your Status. Tap a step to replay it.</p>';
    nav.innerHTML='<a href="#how-it-works">How it works</a><a href="#features">Seller examples</a><a href="#start">Getting started</a><a href="#faq">Questions</a><a href="https://trysikanow.com/download/Sika.apk" download="Sika.apk">Download Android app</a>';
    const menu = q('.mobile-menu');
    function close(e){ if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false; }
    document.addEventListener('click',close);
    document.documentElement.classList.add('mh');
    select(main.querySelectorAll('.mh-choices button'), i => {
      q('.mh-example').innerHTML=examples[i].map(([art,label],j)=>`<div><span class="m-art art-${art}" aria-hidden="true"></span><div><strong>${label}</strong><small>${['Status','Selected groups','Status and groups'][j]}</small></div><time>${['08:00','13:00','17:30'][j]}</time></div>`).join('');
    });
    const dock=q('.mh-dock'), first=q('.actions .primary-cta'), last=q('.mh-final'), tutorial=q('.mh-setup a');
    function update(){
      const link=tutorial.getBoundingClientRect();
      dock.hidden=first.getBoundingClientRect().bottom>header.getBoundingClientRect().bottom || last.getBoundingClientRect().top<innerHeight ||
        (link.top<innerHeight && link.bottom>innerHeight-98) || menu.open;
    }
    addEventListener('scroll',update,{passive:true});addEventListener('resize',update);menu.addEventListener('toggle',update);
    update();
    cleanup=()=>{
      removeEventListener('scroll',update);removeEventListener('resize',update);menu.removeEventListener('toggle',update);
      document.removeEventListener('click',close);menu.open=false;
      document.documentElement.classList.remove('mh');
      nav.replaceChildren(...oldMenu);heading.replaceChildren(...oldHeading);
      main.replaceChildren(...original);cleanup=null;
    };
  }
  layout();
  mobile.addEventListener('change',layout);
})();

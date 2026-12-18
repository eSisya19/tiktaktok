(() => {
  'use strict';
  const mobile = matchMedia('(max-width: 700px)');
  const q = selector => document.querySelector(selector);
  const main = q('main'), header = q('header'), demo = q('.demo');
  const original = [...main.childNodes], nav = q('.mobile-menu div');
  const oldMenu = [...nav.childNodes], heading = q('.demo-head');
  const oldHeading = [...heading.childNodes], ticker = q('.ticker');
  const hero = q('.hero'), start = hero.querySelector('.primary-cta'), chat = hero.querySelector('.whatsapp-cta');
  const how = document.createElement('a');
  how.className = 'mh-how'; how.href = '#how-it-works'; how.textContent = 'How it works';
  const wa = '<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21l1.4-5a9.4 9.4 0 1 1 3.7 3.7Z"/><path d="M9 7q-2 1 1.2 5.2t6 3.1l.5-1.5-3-1.4-1 1-2.8-3 1-1L9.5 7Z" stroke-linejoin="round"/></svg>';
  const countries = [["ZM","Zambia (+260)"],["AO","Angola (+244)"],["AR","Argentina (+54)"],["AU","Australia (+61)"],["AT","Austria (+43)"],["BD","Bangladesh (+880)"],["BE","Belgium (+32)"],["BW","Botswana (+267)"],["BR","Brazil (+55)"],["BI","Burundi (+257)"],["CM","Cameroon (+237)"],["CA","Canada (+1)"],["CN","China (+86)"],["CO","Colombia (+57)"],["CD","Congo (DRC) (+243)"],["CG","Congo (Republic) (+242)"],["CI","Côte d’Ivoire (+225)"],["DK","Denmark (+45)"],["EG","Egypt (+20)"],["SZ","Eswatini (+268)"],["ET","Ethiopia (+251)"],["FR","France (+33)"],["DE","Germany (+49)"],["GH","Ghana (+233)"],["IN","India (+91)"],["ID","Indonesia (+62)"],["IE","Ireland (+353)"],["IT","Italy (+39)"],["KE","Kenya (+254)"],["LS","Lesotho (+266)"],["MW","Malawi (+265)"],["MY","Malaysia (+60)"],["MX","Mexico (+52)"],["MA","Morocco (+212)"],["MZ","Mozambique (+258)"],["NA","Namibia (+264)"],["NL","Netherlands (+31)"],["NZ","New Zealand (+64)"],["NG","Nigeria (+234)"],["NO","Norway (+47)"],["PK","Pakistan (+92)"],["PH","Philippines (+63)"],["PL","Poland (+48)"],["PT","Portugal (+351)"],["QA","Qatar (+974)"],["RW","Rwanda (+250)"],["SA","Saudi Arabia (+966)"],["SN","Senegal (+221)"],["SG","Singapore (+65)"],["ZA","South Africa (+27)"],["SS","South Sudan (+211)"],["ES","Spain (+34)"],["SE","Sweden (+46)"],["CH","Switzerland (+41)"],["TZ","Tanzania (+255)"],["TR","Turkey (+90)"],["UG","Uganda (+256)"],["AE","United Arab Emirates (+971)"],["GB","United Kingdom (+44)"],["US","United States (+1)"],["ZW","Zimbabwe (+263)"]];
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
    <div id="mh-availability"></div>
    <section id="pricing" class="mh-panel">
      <h2>How much is Sika?</h2><p>Use the country of your WhatsApp number to see your web price.</p>
      <label for="mh-country">WhatsApp country</label>
      <select id="mh-country">${countries.map(([code,name])=>'<option value="'+code+'">'+name+'</option>').join('')}</select>
      <div class="mh-plan">
        <div class="mh-plan-name"><strong>Grow</strong><div class="mh-period" role="group" aria-label="Billing period"><button aria-pressed="true">Monthly</button><button aria-pressed="false">Yearly</button></div></div>
        <div aria-live="polite"><div class="mh-price"></div><p class="mh-cost"></p></div>
        <ul><li>Up to 5 posting times a day</li><li>Up to 5 photos per post</li><li>WhatsApp Status and up to 20 groups</li></ul>
        <a data-start class="mh-go">Start using Sika</a>
        <small>You’ll confirm your plan and price in Sika.</small>
      </div>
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
    q('#mh-availability').replaceWith(ticker);
    heading.innerHTML='<h2 id="demo-title">See how Sika works</h2><p>Follow a product from your gallery to your Status. Tap a step to replay it.</p>';
    header.insertBefore(how,q('.mobile-menu'));
    nav.innerHTML='<a href="#how-it-works">How it works</a><a href="#features">Seller examples</a><a href="#start">Getting started</a><a href="#pricing">Pricing</a><a href="#faq">Questions</a><a href="https://trysikanow.com/download/Sika.apk" download="Sika.apk">Download Android app</a>';
    const menu = q('.mobile-menu');
    function close(e){ if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false; }
    document.addEventListener('click',close);
    document.documentElement.classList.add('mh');
    select(main.querySelectorAll('.mh-choices button'), i => {
      q('.mh-example').innerHTML=examples[i].map(([art,label],j)=>`<div><span class="m-art art-${art}" aria-hidden="true"></span><div><strong>${label}</strong><small>${['Status','Selected groups','Status and groups'][j]}</small></div><time>${['08:00','13:00','17:30'][j]}</time></div>`).join('');
    });
    const country=q('#mh-country');
    // A browser language cannot establish the buyer’s phone country.
    country.value='ZM';
    let annual=false;
    function price(){
      const zm=country.value==='ZM';
      q('.mh-price').innerHTML='<strong>'+(zm?(annual?'K500':'K50'):(annual?'$50':'$4'))+'</strong> '+(zm?'':'USD ')+' / '+(annual?'year':'month');
      q('.mh-cost').textContent=zm?(annual?'Pay once a year with mobile money. Save K100 compared with 12 monthly payments.':'Mobile money. Eligible new customers can pay K20 for the first week, then K30 to finish the first month.'):'Card payments only. Check the final charge at checkout.';
    }
    country.onchange=price;
    select(main.querySelectorAll('.mh-period button'),i=>{annual=i===1;price()});
    const dock=q('.mh-dock'), first=q('.actions .primary-cta'), last=q('.mh-final'),plan=q('.mh-plan a'), tutorial=q('.mh-setup a');
    function update(){
      const box=plan.getBoundingClientRect(), link=tutorial.getBoundingClientRect();
      dock.hidden=first.getBoundingClientRect().bottom>66 || last.getBoundingClientRect().top<innerHeight ||
        (box.top<innerHeight && box.bottom>66) || (link.top<innerHeight && link.bottom>innerHeight-98) || menu.open;
    }
    addEventListener('scroll',update,{passive:true});addEventListener('resize',update);menu.addEventListener('toggle',update);
    update();
    cleanup=()=>{
      removeEventListener('scroll',update);removeEventListener('resize',update);menu.removeEventListener('toggle',update);
      document.removeEventListener('click',close);menu.open=false;
      document.documentElement.classList.remove('mh');
      how.remove();header.before(ticker);nav.replaceChildren(...oldMenu);heading.replaceChildren(...oldHeading);
      main.replaceChildren(...original);cleanup=null;
    };
  }
  layout();
  mobile.addEventListener('change',layout);
})();

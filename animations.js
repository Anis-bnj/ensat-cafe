
/* Local animation controller. State changes remain synchronous in script.js. */
window.Motion = (() => {
  'use strict';
  const root = document.documentElement;
  const one = (s, base = document) => base.querySelector(s);
  const all = (s, base = document) => Array.from(base.querySelectorAll(s));
  const progress = one('#read-line');
  const selector = '.stat,.product,.order,.tracking,.cartrow,.hero,.stack>.panel';
  const seen = new WeakMap();
  const running = new WeakMap();
  let scheduled = false, targets = [];
  let previousY = 0, selection = null;
  const behavior = () => 'smooth';

  // Reuse CSS keyframes without leaving a transform behind after playback.
  function run(el, name, lifetime = 850) {
    if (!el) return;
    const timers = running.get(el) || {};
    if (el.classList.contains(name)) {
      el.classList.remove(name);
      void el.offsetWidth;
    }
    if (name === 'picked') {
      clearTimeout(timers.arriving);
      el.classList.remove('arriving');
    }
    el.classList.add(name);
    clearTimeout(timers[name]);
    timers[name] = setTimeout(() => el.classList.remove(name), lifetime);
    running.set(el, timers);
  }
  function transient(className, content, x, y) {
    const el = document.createElement('span');
    el.setAttribute('aria-hidden','true');
    el.className = className;
    el.textContent = content;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.addEventListener('animationend', () => el.remove(), {once:true});
    document.body.append(el);
    setTimeout(() => el.remove(), 1600);
    return el;
  }
  function bounds(el) {
    const box = el.getBoundingClientRect();
    return box.width && box.height ? box : null;
  }
  function enter(el, i, direction) {
    el.style.setProperty('--lag', Math.min(i,5) * 68 + 'ms');
    el.style.setProperty('--dy', (el.matches('.task,.cartrow,.timeline>div') ? 25 : 52) * direction + 'px');
    run(el, 'arriving', 1240);
  }
  // Use the viewport on every scroll frame. A card is rearmed after fully exiting.
  // All content stays visible if JS, animation or the observer is unavailable.
  function frame(force = false) {
    scheduled = false;
    const y = Math.max(0,window.scrollY);
    const dir = y < previousY && !force ? -1 : 1;
    previousY = y;
    const span = root.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (span > 0 ? Math.min(y / span, 1) : 0) + ')';
    const top = one('.cafe .top')?.offsetHeight || 0;
    const queue = [];
    for (const el of targets) {
      if (!el.isConnected) continue;
      const rect = bounds(el);
      if (!rect || rect.bottom <= top || rect.top >= innerHeight) {
        if (!rect || !el.classList.contains('arriving') || rect.bottom < top-55 || rect.top > innerHeight+55) seen.set(el,false);
        continue;
      }
      if (seen.get(el) && !force) continue;
      const needed = Math.min(rect.height * .28, 98, innerHeight * .19);
      const visible = Math.min(rect.bottom,innerHeight) - Math.max(top,rect.top);
      if (visible < needed && !force) continue;
      seen.set(el,true);
      queue.push({el, y:rect.top, x:rect.left});
    }
    queue.sort((a,b)=>dir*(a.y-b.y) || a.x-b.x);
    const moving = new Set(queue.map(({el})=>el));
    let n = 0;
    for (const {el} of queue) {
      const parent = el.parentElement.closest(selector);
      if (parent && moving.has(parent) && !el.matches('.product')) continue;
      enter(el,n++,dir);
    }
  }
  function requestScan() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => frame());
  }
  function pick(id, togglePick = true) {
    selection = id === selection && togglePick ? null : id;
    paintSelection();
    for (const button of all('[data-pick]')) {
      if (button.dataset.pick === id && bounds(button)) {
        run(button.parentElement,'picked');
        run(one('.art',button),'popped');
      }
    }
  }
  function paintSelection() {
    for (const btn of all('[data-pick]')) {
      const selected = btn.dataset.pick === selection;
      btn.setAttribute('aria-pressed',String(selected));
      btn.parentElement.classList.toggle('is-picked',selected);
    }
  }
  // Preserve scroll state when the apps rebuild rows with the same stable key.
  // New or updated rows get their own effect instead of shaking the whole list.
  let known = new Map();
  function refresh(force = false) {
    targets = all(selector);
    const updated = new Map();
    for (const el of targets) {
      if (!el.dataset.key && !el.matches('.stat')) continue;
      const id = el.parentElement.id + '|' + el.classList[0] + '|' +
        (el.dataset.key || one('span',el)?.textContent);
      const old = known.get(id);
      if (old && old !== el && !force && !el.matches('.product')) {
        seen.set(el,seen.get(old));
        if (old.textContent !== el.textContent) {
          if (el.matches('.stat')) run(one('b', el),'popped');
          else if (el.matches('.cartrow,.order,.tracking')) run(el,'picked');
        }
      }
      updated.set(id,el);
    }
    known = updated;
    paintSelection();
    if (force) frame(true);
    else requestScan();
  }
  function onClick(btn) {
    if (btn.hasAttribute('data-cat')) selection = null;
    if (btn.id === 'btnStudent' || btn.id === 'btnStaff') {
      // Observe visibility after both the button handler and the class changes.
      for (const el of targets) if (!el.classList.contains('stat')) seen.delete(el);
      queueMicrotask(() => refresh());
      requestAnimationFrame(() => refresh());
    }
    if (btn.id === 'confirmOrder') {
      selection = null;
      paintSelection();
    }
    if (!btn.hasAttribute('data-add')) return;
    run(btn,'sent',580);
    pick(btn.dataset.add,false);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      run(one('#bag-link'),'popped');
      return;
    }
    const item = btn.closest('.product');
    const symbol = one('.art',item);
    const bag = one('#bag-link');
    let from = bounds(symbol);
    const to = bounds(bag);
    if (!from || !to) return;
    if (from.top < one('.top').offsetHeight || from.bottom > innerHeight) from = bounds(btn);
    const x = from.left + from.width/2, y = from.top + from.height/2;
    const dx = to.left + to.width/2 - x, dy = to.top + to.height/2 - y;
    const arc = transient('flying','',x-28,y-28);arc.append(symbol.querySelector('img').cloneNode(true));
    const path = {
      'lift-x': dx*.08, 'lift-y': Math.max(-y+32,Math.min(-38,dy*.17-16)),
      'via-x': dx*.62, 'via-y':dy*.8, 'tx':dx, 'ty':dy
    };
    for(const [name,value] of Object.entries(path)) arc.style.setProperty('--'+name,value+'px');
    setTimeout(() => {
      if (bag.hidden) return;
      run(bag,'popped');
      run(one('#bag-count'),'popped');
    },720);
  }
  function install() {
    one('#products').addEventListener('change',e => {
      const product = e.target.closest('.product');
      if (product) pick(product.dataset.key,false);
    });
    // Visible cart feedback also when using +/- or removing an item.
    one('#cart').addEventListener('click',e => {
      if (e.target.closest('button')) run(one('#bag-link'),'popped');
    },true);
  }


  function start() {
    for (const ev of ['scroll','resize','pageshow']) window.addEventListener(ev,requestScan,{passive:true});
    if (window.ResizeObserver) new ResizeObserver(requestScan).observe(document.body);
    const changes = new MutationObserver(records => {
      let needsRefresh = false;
      for (const r of records) {
        if (r.target.id === 'toast' && r.type === 'childList') {
          run(r.target,'renotify');
          continue;
        }
        if (r.type === 'attributes' || [...r.addedNodes,...r.removedNodes].some(
            n => n.nodeType === 1 && !n.matches('.gain,.flying'))) needsRefresh = true;
      }
      if (needsRefresh) refresh();
    });
    changes.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
    // Handle selection in addition to the existing form and navigation handlers.
    document.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute('data-pick')) pick(btn.dataset.pick);
      onClick(btn);
    }, true);
    install();
    refresh();
  }
  return {start,behavior};
})();


/* The Orchard: things you send to friends.
   - Challenges: do the same Vault paper as a friend and compare scores. Each of you
     records your own first score after the challenge was sent (share_result).
   - Decks: send a flashcard deck, or the cards you keep missing, to a friend. Cards are
     made from the notes, so a deck is just which cards; it opens on their device.
   Rows live in the friend_shares table (supabase/setup.sql, part 8). Sending also posts a
   short message in Messages, so the friend gets the usual notification.

   window.orchardShares: ready(), friends(), list(), refresh(), challenge(meta),
   sendDeck(key), recordResult(paperId, result). Fires "orchard-shares" on window when
   the list changes. */
(function () {
  "use strict";
  const H = OrchardUtil.esc;
  const say = m => (typeof window.toast === "function" ? window.toast(m) : console.log(m));
  const sbc = () => window.orchardAuth && window.orchardAuth.client;
  const S = { uid: null, friends: [], shares: [], ok: false, setup: false, loading: null };

  const missing = e => e && (e.code === "42P01" || e.code === "PGRST205" || /does not exist|schema cache/i.test(e.message || ""));
  const avatar = p => (window.orchardSocial && window.orchardSocial.avatar) ? window.orchardSocial.avatar(p) : `<span class="nb-avt" aria-hidden="true"><span class="nb-avt-t">${H(String(p.display_name || "?").slice(0, 1).toUpperCase())}</span></span>`;
  const person = id => S.friends.find(f => f.id === id) || { id, display_name: "A friend", handle: "" };
  const changed = () => { window.dispatchEvent(new CustomEvent("orchard-shares")); renderHome(); };

  async function load() {
    const sb = sbc();
    if (!sb || !window.orchardAuth.me) return;
    try {
      const me = await window.orchardAuth.me();
      S.uid = me.id;
      const [rq, sh] = await Promise.all([
        sb.from("friend_requests").select("from_id,to_id,status").eq("status", "accepted"),
        sb.from("friend_shares").select("*").order("created_at", { ascending: false }).limit(200),
      ]);
      if (sh.error) { S.setup = missing(sh.error); S.ok = false; return; }
      const ids = [...new Set((rq.data || []).map(r => r.from_id === S.uid ? r.to_id : r.from_id))];
      let people = [];
      if (ids.length) { const pr = await sb.from("profiles").select("id,display_name,handle,avatar").in("id", ids); people = pr.data || []; }
      S.friends = people.sort((a, b) => String(a.display_name).localeCompare(String(b.display_name)));
      const sig = JSON.stringify([S.friends.map(f => [f.id, f.display_name, f.avatar]), (sh.data || []).map(x => [x.id, x.from_result, x.to_result, x.seen_at])]);
      S.shares = sh.data || [];
      S.ok = true;
      if (sig !== S.sig) { S.sig = sig; changed(); }
    } catch (e) { /* offline or signed out: try again later */ }
  }
  const refresh = () => (S.loading = S.loading || load().finally(() => { S.loading = null; }));

  /* ---------- choosing friends ---------- */
  function pickFriends(title, what) {
    return new Promise(resolve => {
      if (!S.ok) { say(S.setup ? "Sending to friends needs the latest database setup. Ask your admin to run supabase/setup.sql." : "Couldn’t reach your friends list. Check your connection."); return resolve(null); }
      if (!S.friends.length) { say("Add friends in Social first. Then you can send them things."); return resolve(null); }
      const wrap = document.createElement("div");
      wrap.className = "fr-pick-wrap";
      wrap.innerHTML = `<div class="fr-pick" role="dialog" aria-modal="true" aria-labelledby="fr-pick-t">
        <h2 id="fr-pick-t">${H(title)}</h2><p class="fr-what">${H(what)}</p>
        <ul class="fr-people">${S.friends.map(f => `<li><label><input type="checkbox" value="${H(f.id)}">${avatar(f)}<span><b>${H(f.display_name)}</b>${f.handle ? `<small>@${H(f.handle)}</small>` : ""}</span></label></li>`).join("")}</ul>
        <label class="fr-note-l"><span>Add a note (optional)</span><input class="input fr-note" maxlength="120" placeholder="e.g. Bet you can’t beat 60%"></label>
        <div class="fr-acts"><button type="button" class="chip" data-fr="cancel">Cancel</button><button type="button" class="primary" data-fr="send" disabled>Send</button></div>
      </div>`;
      const done = v => { wrap.remove(); removeEventListener("keydown", esc); resolve(v); };
      const esc = e => { if (e.key === "Escape") done(null); };
      addEventListener("keydown", esc);
      wrap.addEventListener("change", () => { wrap.querySelector('[data-fr="send"]').disabled = !wrap.querySelector("input[type=checkbox]:checked"); });
      wrap.addEventListener("click", e => {
        if (e.target === wrap || e.target.closest('[data-fr="cancel"]')) return done(null);
        if (e.target.closest('[data-fr="send"]')) done({ ids: [...wrap.querySelectorAll("input[type=checkbox]:checked")].map(x => x.value), note: wrap.querySelector(".fr-note").value.trim().slice(0, 120) });
      });
      document.body.appendChild(wrap);
      wrap.querySelector("input[type=checkbox]")?.focus();
    });
  }
  async function send(kind, data, ids, message, mine) {
    const sb = sbc();
    const rows = ids.map(to_id => ({ kind, from_id: S.uid, to_id, data, from_result: mine || null }));
    const { error } = await sb.from("friend_shares").insert(rows);
    if (error) { say(/row-level security/i.test(error.message || "") ? "Couldn’t send. You can only send to friends, up to 60 an hour." : "Couldn’t send: " + error.message); return false; }
    // A message too, so it shows up in Messages and notifications (best effort)
    sb.from("messages").insert(ids.map(to_id => ({ from_id: S.uid, to_id, body: message.slice(0, 500) }))).then(() => {}, () => {});
    await refresh();
    return true;
  }

  /* ---------- challenges ---------- */
  async function challenge(m, mine) {
    const name = `${m.subject} ${m.paper}, ${m.series}`;
    const pick = await pickFriends("Challenge a friend", `${name}. You both do the paper and compare scores. Each of you sees the other’s score once you’ve done it yourself.`);
    if (!pick) return;
    const data = { paper: m.id, name, subject: m.subject, total: m.totalMarks, note: pick.note || "" };
    const ok = await send("challenge", data, pick.ids, `⚔️ I’ve challenged you to ${name} in The Vault.${pick.note ? " " + pick.note : ""}`, mine);
    if (ok) say(pick.ids.length === 1 ? "Challenge sent." : `Challenge sent to ${pick.ids.length} friends.`);
  }
  /* Your first score on a challenged paper after it was sent is the one that counts */
  async function recordResult(paperId, result) {
    if (!S.ok) await refresh();
    const sb = sbc(), todo = S.shares.filter(x => x.kind === "challenge" && x.data && x.data.paper === paperId &&
      ((x.from_id === S.uid && !x.from_result) || (x.to_id === S.uid && !x.to_result)));
    if (!todo.length) return;
    await Promise.all(todo.map(x => sb.rpc("share_result", { p_id: x.id, p_result: result, p_seen: true })));
    await refresh();
    say(todo.length === 1 ? "Your score is in for the challenge." : `Your score is in for ${todo.length} challenges.`);
  }

  /* ---------- decks ---------- */
  async function sendDeck(key) {
    if (typeof deckCards !== "function" || typeof deckTitle !== "function") return;
    let [title, sub] = deckTitle(key);
    let sendKey = key, cards = deckCards(key);
    // "Mistakes" are your own missed cards, so send exactly those cards
    if (/^miss:/.test(key)) { sendKey = "cards:" + cards.map(c => c.id).join(","); title = `My missed cards: ${sub}`; sub = `${cards.length} cards`; }
    if (!cards.length) { say("That deck is empty."); return; }
    if (sendKey.length > 15000) { say("That deck is too big to send. Try a smaller one."); return; }
    const pick = await pickFriends("Send a deck", `${title} (${sub}), ${cards.length} cards. It opens on their device with their own progress.`);
    if (!pick) return;
    const ok = await send("deck", { key: sendKey, title, sub, n: cards.length, note: pick.note || "" }, pick.ids, `📚 I’ve sent you a flashcard deck: ${title}. It’s on your Home page.${pick.note ? " " + pick.note : ""}`);
    if (ok) say(pick.ids.length === 1 ? "Deck sent." : `Deck sent to ${pick.ids.length} friends.`);
  }
  function openDeck(x) {
    window.orchardDeckTitles = window.orchardDeckTitles || {};
    window.orchardDeckTitles[x.data.key] = [x.data.title, `From ${person(x.from_id).display_name}`];
    if (typeof deckCards !== "function" || !deckCards(x.data.key).length) { say("Those cards aren’t on the site any more."); return; }
    if (!x.seen_at) sbc().rpc("share_result", { p_id: x.id, p_seen: true }).then(refresh, () => {});
    if (typeof openLauncher === "function") openLauncher(x.data.key);
  }
  async function remove(id) {
    const { error } = await sbc().from("friend_shares").delete().eq("id", id);
    if (error) return say("Couldn’t remove it. Check your connection.");
    S.shares = S.shares.filter(x => x.id !== id); S.sig = null; changed();
  }

  /* ---------- "From your friends" on Home ---------- */
  const scoreText = r => r ? `${r.score}/${r.total}${r.grade !== undefined && r.grade !== null ? ` · grade ${r.grade === 0 ? "U" : r.grade}` : ""}` : "";
  function itemHTML(x) {
    const f = person(x.from_id), when = new Date(x.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
    if (x.kind === "deck") return `<li class="fr-item${x.seen_at ? "" : " fr-new"}">${avatar(f)}<span class="fr-body"><b>${H(x.data.title)}</b><small>${H(f.display_name)} sent you ${x.data.n} flashcards · ${H(when)}${x.data.note ? ` · “${H(x.data.note)}”` : ""}</small></span><span class="fr-acts"><button type="button" class="primary sm" data-fr-open="${x.id}">Open deck</button><button type="button" class="chip sm" data-fr-del="${x.id}" aria-label="Remove">Remove</button></span></li>`;
    return `<li class="fr-item${x.to_result ? "" : " fr-new"}">${avatar(f)}<span class="fr-body"><b>${H(x.data.name)}</b><small>${H(f.display_name)} challenged you · ${H(when)}${x.data.note ? ` · “${H(x.data.note)}”` : ""}${x.to_result ? ` · you scored ${H(scoreText(x.to_result))}` : ""}</small></span><span class="fr-acts"><a class="primary sm" href="#vault/paper/${encodeURIComponent(x.data.paper)}">${x.to_result ? "See results" : "Take it on"}</a></span></li>`;
  }
  function renderHome() {
    const box = document.getElementById("from-friends");
    if (!box) return;
    const inbox = S.shares.filter(x => x.to_id === S.uid && (x.kind === "deck" || !x.to_result || (Date.now() - new Date(x.created_at).getTime() < 7 * 864e5))).slice(0, 6);
    box.hidden = !inbox.length;
    if (!inbox.length) { box.innerHTML = ""; return; }
    box.innerHTML = `<div class="section-head"><h2>From your friends</h2></div><ul class="fr-list">${inbox.map(itemHTML).join("")}</ul>`;
  }
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-fr-open]");
    if (o) { const x = S.shares.find(s => s.id === +o.dataset.frOpen); if (x) openDeck(x); return; }
    const d = e.target.closest("[data-fr-del]");
    if (d) remove(+d.dataset.frDel);
  });

  window.orchardShares = {
    ready: () => S.ok, friends: () => S.friends.slice(), list: () => S.shares.slice(), uid: () => S.uid, person, avatar, scoreText,
    refresh, challenge, sendDeck, recordResult, remove,
  };
  refresh();
  // Pick up new things while the app is open
  setInterval(() => { if (document.visibilityState === "visible") refresh(); }, 90000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") refresh(); });
})();

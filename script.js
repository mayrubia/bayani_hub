"use strict";
    const ITEMS_KEY = "bayani_items";
    const REQUESTS_KEY = "bayani_requests";
    const seedItems = [
      {id:"ITEM-DEMO-001",name:"Cordless Electric Drill",category:"Tools",description:"Cordless drill in good condition. Includes charger and one battery.",owner:"Aling Rosa",location:"Near the community center",status:"available",createdAt:new Date().toISOString()},
      {id:"ITEM-DEMO-002",name:"Beginner Gardening Set",category:"Garden",description:"Hand trowel, small rake, and gardening gloves.",owner:"Marco",location:"Purok 2",status:"available",createdAt:new Date().toISOString()},
      {id:"ITEM-DEMO-003",name:"Filipino Recipe Book",category:"Books",description:"A collection of easy home-cooked Filipino recipes.",owner:"Liza",location:"Purok 1",status:"available",createdAt:new Date().toISOString()}
    ];
    function readStore(key, fallback) {
      try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(value) ? value : fallback; }
      catch { return fallback; }
    }
    function saveStore(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch { showToast("Unable to save. Your browser storage may be full or disabled."); return false; }
    }
    let items = readStore(ITEMS_KEY, null);
    let requests = readStore(REQUESTS_KEY, []);
    if (!items) { items = seedItems; saveStore(ITEMS_KEY, items); }
    const $ = (id) => document.getElementById(id);
    let toastTimer;
    function showToast(message) {
      const toast = $("toast"); toast.textContent = message; toast.classList.remove("hidden");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.add("hidden"), 2800);
    }
    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    }
    function makeId(prefix) { return prefix + "-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2,6).toUpperCase(); }
    function categoryIcon(category) {
      return ({Tools:"🛠️",Books:"📚",Electronics:"🔌",Garden:"🌱",Kitchen:"🍳",Sports:"⚽",Other:"📦"})[category] || "📦";
    }
    function setView(view) {
      ["home","add","requests"].forEach(name => $("view-"+name).classList.toggle("hidden", name !== view));
      document.querySelectorAll(".nav button").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
      if (view === "requests") renderRequests();
      if (view === "home") renderItems();
      window.scrollTo({top:0,behavior:"smooth"});
    }
    function renderStats() {
      $("stat-total").textContent = items.length;
      $("stat-available").textContent = items.filter(x=>x.status==="available").length;
      $("stat-borrowed").textContent = items.filter(x=>x.status==="borrowed").length;
      $("stat-pending").textContent = requests.filter(x=>x.status==="pending").length;
      const pending = requests.filter(x=>x.status==="pending").length;
      $("request-count").textContent = pending ? `(${pending})` : "";
    }
    function renderItems() {
      const query = $("search").value.trim().toLowerCase();
      const category = $("category-filter").value, status = $("status-filter").value;
      const filtered = items.filter(item => {
        const text = [item.name,item.description,item.owner,item.category,item.location].join(" ").toLowerCase();
        return (!query || text.includes(query)) && (category==="all" || item.category===category) && (status==="all" || item.status===status);
      });
      $("items-grid").innerHTML = filtered.length ? filtered.map(item => `
        <article class="item-card">
          <div class="item-top"><div class="item-emoji">${categoryIcon(item.category)}</div><span class="pill ${escapeHTML(item.status)}">${escapeHTML(item.status)}</span></div>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <div class="item-meta"><span>${escapeHTML(item.category)} · ${escapeHTML(item.owner)}</span><span>${escapeHTML(item.location || "Community")}</span></div>
          <div class="card-actions">
            ${item.status==="available" ? `<button class="button small" data-request="${escapeHTML(item.id)}">Request to borrow</button>` : `<button class="button small secondary" disabled>Not available</button>`}
          </div>
        </article>`).join("") : `<div class="empty"><strong>No matching items found</strong>Try another search or add the first item in this category.</div>`;
      renderStats();
    }
    function renderRequests() {
      if (!requests.length) {
        $("requests-list").innerHTML = `<div class="empty"><strong>No borrowing requests yet</strong>When a neighbor requests an item, it will appear here.</div>`;
      } else {
        $("requests-list").innerHTML = requests.slice().reverse().map(req => {
          const item = items.find(x=>x.id===req.itemId);
          return `<div class="request-row">
            <div><strong>${escapeHTML(item ? item.name : "Item no longer listed")}</strong><p>Requested by ${escapeHTML(req.borrower)} · ${new Date(req.requestedAt).toLocaleString()}</p><p>Request ID: ${escapeHTML(req.id)}</p></div>
            <div class="request-actions"><span class="pill ${escapeHTML(req.status)}">${escapeHTML(req.status)}</span>
            ${req.status==="pending" ? `<button class="button small" data-approve="${escapeHTML(req.id)}">Approve</button><button class="button small danger" data-reject="${escapeHTML(req.id)}">Reject</button>` : ""}
            ${req.status==="approved" && item && item.status==="borrowed" ? `<button class="button small secondary" data-return="${escapeHTML(req.id)}">Mark returned</button>` : ""}
            </div>
          </div>`;
        }).join("");
      }
      renderStats();
    }
    function persist() {
      const a = saveStore(ITEMS_KEY, items), b = saveStore(REQUESTS_KEY, requests);
      renderStats(); return a && b;
    }
    document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click",()=>setView(btn.dataset.view)));
    document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click",()=>setView(btn.dataset.go)));
    $("search").addEventListener("input",renderItems);
    $("category-filter").addEventListener("change",renderItems);
    $("status-filter").addEventListener("change",renderItems);
    $("item-form").addEventListener("submit", event => {
      event.preventDefault();
      const name=$("item-name").value.trim(), category=$("item-category").value;
      const owner=$("owner-name").value.trim(), description=$("item-description").value.trim();
      if (!name || !category || !owner || !description) { showToast("Please complete all required fields."); return; }
      items.unshift({id:makeId("ITEM"),name,category,owner,description,location:$("item-location").value.trim(),status:"available",createdAt:new Date().toISOString()});
      if (persist()) { $("item-form").reset(); showToast("Your item has been added to Bayani Hub."); setView("home"); }
    });
    $("items-grid").addEventListener("click", event => {
      const button=event.target.closest("[data-request]"); if (!button) return;
      const item=items.find(x=>x.id===button.dataset.request); if (!item || item.status!=="available") return;
      const borrower=prompt(`Request "${item.name}"\n\nEnter your name:`);
      if (!borrower || !borrower.trim()) { if (borrower !== null) showToast("Please enter your name to submit a request."); return; }
      requests.push({id:makeId("REQ"),itemId:item.id,borrower:borrower.trim(),status:"pending",requestedAt:new Date().toISOString()});
      if (persist()) { showToast("Borrowing request submitted."); renderItems(); }
    });
    $("requests-list").addEventListener("click", event => {
      const btn=event.target.closest("button"); if (!btn) return;
      if (btn.dataset.approve) {
        const req=requests.find(x=>x.id===btn.dataset.approve), item=req && items.find(x=>x.id===req.itemId);
        if (req && item && req.status==="pending" && item.status==="available") { req.status="approved"; item.status="borrowed"; persist(); renderRequests(); showToast("Request approved. Item marked as borrowed."); }
        else showToast("This item is no longer available.");
      }
      if (btn.dataset.reject) {
        const req=requests.find(x=>x.id===btn.dataset.reject); if (req && req.status==="pending") { req.status="rejected"; persist(); renderRequests(); showToast("Request rejected."); }
      }
      if (btn.dataset.return) {
        const req=requests.find(x=>x.id===btn.dataset.return), item=req && items.find(x=>x.id===req.itemId);
        if (req && item && req.status==="approved") { item.status="available"; req.status="returned"; persist(); renderRequests(); showToast("Item marked as returned and available."); }
      }
    });
    renderItems();
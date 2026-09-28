async function loadDestinations() {
  const grid = document.getElementById('destinations-grid');
  try {
    const res = await fetch('destinations.json');
    const data = await res.json();

    grid.innerHTML = data.map(d => `
      <article class="card" data-id="${d.id}">
        <div class="card-img" style="background-image: url('${d.image}')"></div>
        <div class="card-overlay"></div>
        <div class="card-body">
          <span class="card-type">${d.type}</span>
          <h3>${d.name}</h3>
          <p>${d.description}</p>
          <a href="#${sectionMap[d.id] || 'explore'}" class="card-btn">Explore →</a>
        </div>
      </article>
    `).join('');
  } catch (err) {
    grid.innerHTML = '<p>Could not load destinations.</p>';
    console.error(err);
  }
}
const sectionMap = {
  alula: 'alula',
  redsea: 'redsea',
  riyadh: 'riyadh',
  amaala: 'explore',
  jeddah: 'explore',
  aseer: 'explore'
};

loadDestinations();
async function loadAlUla() {
  const grid = document.getElementById('alula-grid');
  try {
    const res = await fetch('alula.json');
    const data = await res.json();

    grid.innerHTML = data.map(item => `
      <article class="card card-sm">
        <div class="card-img" style="background-image: url('${item.image}')"></div>
        <div class="card-overlay"></div>
        <div class="card-body">
          <span class="card-type">${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `).join('');
  } catch (err) {
    grid.innerHTML = '<p>Could not load AlUla experiences.</p>';
    console.error(err);
  }
}

loadAlUla();
async function loadRiyadh() {
  const grid = document.getElementById('riyadh-grid');
  try {
    const res = await fetch('riyadh.json');
    const data = await res.json();
    grid.innerHTML = data.map(item => `
      <article class="card card-sm">
        <div class="card-img" style="background-image: url('${item.image}')"></div>
        <div class="card-overlay"></div>
        <div class="card-body">
          <span class="card-type">${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `).join('');
  } catch (err) {
    grid.innerHTML = '<p>Could not load Riyadh experiences.</p>';
  }
}
loadRiyadh();

/* ---------- AI Planner ---------- */
const planner = {
  interest: null, days: null, budget: null, companion: null
};
let currentStep = 1;
const totalSteps = 4;

document.querySelectorAll('.p-step .opt').forEach(btn => {
  btn.addEventListener('click', () => {
    const step = btn.closest('.p-step');
    const key = step.querySelector('.options').dataset.key;
    step.querySelectorAll('.opt').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    planner[key] = btn.textContent.trim();
    setTimeout(nextStep, 300);
  });
});

function nextStep() {
  if (currentStep < totalSteps) {
    document.querySelector(`.p-step[data-step="${currentStep}"]`).classList.remove('active');
    currentStep++;
    document.querySelector(`.p-step[data-step="${currentStep}"]`).classList.add('active');
  }
  document.getElementById('p-back').style.display = currentStep > 1 ? 'inline-block' : 'none';
  document.getElementById('p-generate').style.display = currentStep === totalSteps ? 'inline-block' : 'none';
}

document.getElementById('p-back').addEventListener('click', () => {
  if (currentStep > 1) {
    document.querySelector(`.p-step[data-step="${currentStep}"]`).classList.remove('active');
    currentStep--;
    document.querySelector(`.p-step[data-step="${currentStep}"]`).classList.add('active');
  }
  document.getElementById('p-generate').style.display = 'none';
  document.getElementById('p-back').style.display = currentStep > 1 ? 'inline-block' : 'none';
});

document.getElementById('p-generate').addEventListener('click', generateExperience);

function pickDestination() {
  const i = (planner.interest || '').toLowerCase();
  if (i.includes('beach') || i.includes('luxury') || i.includes('wellness')) {
    return { name: 'The Red Sea & AMAALA', style: 'Luxury + Sea + Wellness',
      days: ['Arrival & resort check-in, sunset by the beach', 'Snorkeling or diving trip, spa evening', 'Island boat trip, farewell dinner'] };
  }
  if (i.includes('adventure') || i.includes('nature')) {
    return { name: 'AlUla & Aseer', style: 'Adventure + Nature',
      days: ['Sharaan Nature Reserve hike, sunset at Elephant Rock', 'Hegra tombs, stargazing in the desert', 'Aseer mountains and cool weather trails'] };
  }
  return { name: 'AlUla', style: 'Culture + Heritage',
    days: ['AlUla Old Town, Saudi dinner experience', 'Hegra, Elephant Rock, stargazing', 'Sharaan Nature Reserve, Maraya, sunset experience'] };
}

function generateExperience() {
  document.getElementById('planner-box').style.display = 'none';
  const result = document.getElementById('planner-result');
  result.innerHTML = `<div class="loading">✨ AI is designing your Saudi experience...</div>`;
  result.classList.add('show');

  setTimeout(() => {
    const trip = pickDestination();
    const days = trip.days.slice(0, planner.days === '1 Day' ? 1 : planner.days === '2 Days' ? 2 : 3);

    result.innerHTML = `
      <div class="result-card">
        <span class="card-type">Made for you by AI</span>
        <h3>Your ${planner.days || '3 Days'} Saudi Experience</h3>
        <p class="result-sub"><strong>Destination:</strong> ${trip.name} &nbsp;•&nbsp; <strong>Style:</strong> ${trip.style}</p>
        <p class="result-sub"><strong>Budget:</strong> ${planner.budget || '-'} &nbsp;•&nbsp; <strong>Traveling:</strong> ${planner.companion || '-'}</p>
        <div class="result-days">
          ${days.map((d, idx) => `
            <div class="result-day">
              <span class="day-num">Day ${idx + 1}</span>
              <p>${d}</p>
            </div>
          `).join('')}
        </div>
        <div class="result-actions">
          <button class="btn btn-outline dark">❤️ Save Experience</button>
          <button class="btn btn-outline dark">📤 Share</button>
          <button class="btn btn-primary" id="regenerate">🔄 Regenerate</button>
        </div>
      </div>
    `;
    document.getElementById('regenerate').addEventListener('click', () => {
      result.classList.remove('show');
      document.getElementById('planner-box').style.display = 'block';
      currentStep = 1;
      document.querySelectorAll('.p-step').forEach(s => s.classList.remove('active'));
      document.querySelector('.p-step[data-step="1"]').classList.add('active');
      document.getElementById('p-back').style.display = 'none';
      document.getElementById('p-generate').style.display = 'none';
    });
  }, 1800);
}
/* ---------- Events ---------- */
let allEvents = [];

async function loadEvents() {
  try {
    const res = await fetch('events.json');
    allEvents = await res.json();
    renderEvents('All');
  } catch (err) {
    document.getElementById('events-grid').innerHTML = '<p>Could not load events.</p>';
  }
}

function renderEvents(filter) {
  const grid = document.getElementById('events-grid');
  const list = filter === 'All' ? allEvents : allEvents.filter(e => e.location === filter);
  grid.innerHTML = list.map(e => `
    <div class="event-card">
      <span class="event-cat">${e.category}</span>
      <h4>${e.name}</h4>
      <p>${e.location} • ${e.date}</p>
    </div>
  `).join('') || '<p>No events found.</p>';
}

document.getElementById('event-filters').addEventListener('click', e => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  renderEvents(e.target.dataset.filter);
});

loadEvents();
/* ---------- Interactive Map ---------- */
const regionData = {
  alula:  { name: 'AlUla',    tags: 'History • Culture • Adventure' },
  redsea: { name: 'Red Sea',  tags: 'Luxury • Marine • Islands' },
  aseer:  { name: 'Aseer',    tags: 'Mountains • Nature • Cool Weather' },
  riyadh: { name: 'Riyadh',   tags: 'Entertainment • Culture • Dining' },
  jeddah: { name: 'Jeddah',   tags: 'Sea • Culture • Food' },
  tabuk:  { name: 'Tabuk',    tags: 'Nature • Mountains • Coast' },
};

document.querySelectorAll('.map-point').forEach(point => {
  point.addEventListener('click', () => {
    document.querySelectorAll('.map-point').forEach(p => p.classList.remove('active'));
    point.classList.add('active');
    const r = regionData[point.dataset.region];
    document.getElementById('map-info').innerHTML = `
      <h3>${r.name}</h3>
      <p>${r.tags}</p>
    `;
  });
});
/* ---------- Travel Mood ---------- */
const moodMatch = {
  relax:     { name: 'AMAALA',    why: 'Wellness • Luxury • Sea • Nature' },
  adventure: { name: 'AlUla',     why: 'Desert hikes • Nabataean tombs • Nature reserves' },
  romantic:  { name: 'Sheybarah, Red Sea', why: 'Overwater villas • Sunsets • Privacy' },
  culture:   { name: 'Riyadh & Diriyah', why: 'Heritage • Museums • Old Town' },
  sea:       { name: 'The Red Sea', why: 'Islands • Diving • Coral reefs' },
  luxury:    { name: 'AMAALA & Red Sea', why: 'Private islands • 5-star resorts • Wellness' },
};

document.getElementById('mood-grid').addEventListener('click', e => {
  if (!e.target.classList.contains('mood-btn')) return;
  const m = moodMatch[e.target.dataset.mood];
  document.getElementById('mood-result').innerHTML = `
    <div class="mood-card">
      <span class="card-type">Your Saudi Mood Match</span>
      <h3>${m.name}</h3>
      <p>${m.why}</p>
    </div>
  `;
});

/* ---------- Gallery ---------- */
async function loadGallery() {
  const grid = document.getElementById('gallery-grid');
  try {
    const res = await fetch('gallery.json');
    const data = await res.json();
    grid.innerHTML = data.map(g => `
      <div class="gallery-item" style="background-image:url('${g.image}')">
        <span>${g.title}</span>
      </div>
    `).join('');
  } catch (err) {
    grid.innerHTML = '<p>Could not load gallery.</p>';
  }
}
loadGallery();
/* ---------- AI Chat Assistant ---------- */
const chatToggle = document.getElementById('chat-toggle');
const chatBox = document.getElementById('chat-box');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

chatToggle.addEventListener('click', () => chatBox.classList.toggle('open'));
chatClose.addEventListener('click', () => chatBox.classList.remove('open'));

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(text) {
  const t = text.toLowerCase();
  if (t.includes('nature') || t.includes('adventure')) {
    return "For nature and adventure, I'd recommend AlUla — Sharaan Nature Reserve and Elephant Rock are perfect for you. 🏜️";
  }
  if (t.includes('luxury') || t.includes('red sea') || t.includes('beach')) {
    return "Sounds like a Red Sea escape! Shura Island and Sheybarah offer stunning luxury by the water. 🌊";
  }
  if (t.includes('culture') || t.includes('history')) {
    return "You'll love AlUla's Hegra and Old Town, or Diriyah in Riyadh for deep Saudi heritage. 🏛️";
  }
  if (t.includes('relax') || t.includes('wellness')) {
    return "AMAALA is ideal for relaxation — wellness retreats with a calm coastal setting. 🧘";
  }
  return "Great choice! Try our AI Trip Planner above ✨ — answer a few quick questions and I'll build a full itinerary for you.";
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  chatInput.value = '';
  setTimeout(() => addMessage(botReply(text), 'bot'), 600);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });
/* ---------- Scroll Reveal ---------- */
const revealItems = document.querySelectorAll('.section-head, .card, .card-sm, .event-card, .gallery-item, .planner-box, .mood-btn');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => {
  item.classList.add('reveal-hidden');
  revealObserver.observe(item);
});
/* ---------- Navbar on scroll ---------- */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});
/* ---------- Animated Counters ---------- */
document.querySelectorAll('.stat-num').forEach(el => {
  const target = +el.dataset.count;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        let curr = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const timer = setInterval(() => {
          curr += step;
          if (curr >= target) { curr = target; clearInterval(timer); }
          el.textContent = curr + (target === 100 ? '%' : '+');
        }, 25);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  obs.observe(el);
});
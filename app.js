const routes = {
  eastside: {
    title: "Balanced Eastside: gardens, wetland wildlife, Kirkland waterfront",
    image: "./assets/juanita-boardwalk.jpg",
    badge: "Best default today",
    time: "5.5-6.5 hours total",
    drive: "About 60-90 minutes total driving",
    link: "https://www.google.com/maps/dir/Redmond,+WA/Bellevue+Botanical+Garden/Juanita+Bay+Park/Kirkland+Marina+Park/Redmond,+WA",
    why: "Lowest fatigue and highest keeper probability. You get close garden details, wildlife behavior, lake texture, boats, and golden-hour waterfront without crossing Seattle.",
    legs: [
      ["Redmond -> Bellevue Botanical Garden", "20-30 min", "Warm up with flowers, layered paths, leaves, and compressed garden scenes."],
      ["Bellevue -> Juanita Bay Park", "25-35 min", "Main long-lens block: birds, turtles, boardwalks, reeds, and reflections."],
      ["Juanita Bay -> Kirkland Marina Park", "8-15 min", "Golden-hour boats, masts, people, shoreline layers, and casual dinner."],
      ["Kirkland -> Redmond", "20-30 min", "Easy return before fireworks traffic gets weird."]
    ],
    schedule: [
      "2:30 PM leave Redmond",
      "3:00 PM Bellevue Botanical Garden",
      "4:30 PM Juanita Bay Park",
      "6:15 PM Kirkland waterfront",
      "7:45-8:45 PM return depending on dinner"
    ]
  },
  rainier: {
    title: "Rainier Compression: Snoqualmie overlook + Lake Washington south end",
    image: "./assets/snoqualmie-point.jpg",
    badge: "Only if the mountain is out",
    time: "6-7 hours total",
    drive: "About 2-2.5 hours total driving",
    link: "https://www.google.com/maps/dir/Redmond,+WA/Snoqualmie+Point+Park/Gene+Coulon+Memorial+Beach+Park/Meydenbauer+Bay+Park/Redmond,+WA",
    why: "Best route if you want the 300mm to make distance dramatic. Snoqualmie gives Cascade layers; Gene Coulon and Meydenbauer give water, boats, piers, and sunset compression.",
    legs: [
      ["Redmond -> Snoqualmie Point Park", "30-45 min", "Check visibility before you go. Use 200-300mm for mountain ridges, haze layers, and scale."],
      ["Snoqualmie -> Gene Coulon", "40-60 min", "Look for Rainier/lake/boat layers and long shoreline compression."],
      ["Gene Coulon -> Meydenbauer Bay", "20-35 min", "Finish with calmer waterfront silhouettes and pier geometry."],
      ["Meydenbauer -> Redmond", "20-35 min", "Return via 520/405 based on traffic."]
    ],
    schedule: [
      "2:00 PM visibility check and leave",
      "2:45 PM Snoqualmie Point Park",
      "4:30 PM Gene Coulon Memorial Beach Park",
      "6:15 PM Meydenbauer Bay Park",
      "8:00-9:00 PM home"
    ]
  },
  skyline: {
    title: "Seattle Skyline: Kerry Park + Leschi/Lake Washington",
    image: "./assets/kerry-rainier.jpg",
    badge: "Highest traffic risk",
    time: "5-7 hours total",
    drive: "About 1.5-3 hours total driving depending on July 4 traffic",
    link: "https://www.google.com/maps/dir/Redmond,+WA/Kerry+Park/Leschi+Marina/Redmond,+WA",
    why: "Classic Space Needle, skyline, and Rainier alignment if the air is clear. Beautiful with 300mm, but July 4 parking and crowds can burn energy fast.",
    legs: [
      ["Redmond -> Kerry Park", "35-75 min", "Go only if traffic/parking looks sane and Rainier is visible."],
      ["Kerry Park shooting block", "30-60 min", "300mm can stack Space Needle, towers, port cranes, and Rainier."],
      ["Kerry -> Leschi / Lake Washington", "20-35 min", "Masts, boats, Rainier over water, and calmer lake texture."],
      ["Leschi -> Redmond", "30-60 min", "Use live routing; avoid Lake Union fireworks choke points."]
    ],
    schedule: [
      "3:00 PM leave only if traffic is acceptable",
      "4:00 PM Kerry Park",
      "5:30 PM Leschi / Lake Washington",
      "7:00-8:30 PM return or dinner"
    ]
  }
};

const locations = [
  {
    name: "Bellevue Botanical Garden",
    image: "./assets/bellevue-botanical.png",
    route: "Balanced Eastside",
    bestFor: "Flowers, foliage, quiet portraits, path compression",
    time: "45-75 min",
    map: "https://www.google.com/maps/search/?api=1&query=Bellevue+Botanical+Garden",
    notes: "Use 100-200mm for garden paths and 200-300mm for isolating flowers through foreground leaves. Look for shade and dark backgrounds; f/2.8 will turn messy plant beds into clean color fields.",
    caution: "Tripods can be annoying on narrow paths. Stay handheld or monopod-light."
  },
  {
    name: "Juanita Bay Park",
    image: "./assets/juanita-bird.jpg",
    route: "Balanced Eastside",
    bestFor: "Birds, turtles, reeds, wetland boardwalks",
    time: "90-120 min",
    map: "https://www.google.com/maps/search/?api=1&query=Juanita+Bay+Park",
    notes: "This is the long-lens anchor. Work slowly from the boardwalk and observation areas. Pre-focus around perches and reeds, then wait for behavior instead of chasing movement.",
    caution: "The surrounding water is protected wildlife habitat; do not enter by boat, raft, swimming, or other water activity."
  },
  {
    name: "Kirkland Marina Park",
    image: "./assets/juanita-turtle-ducks.jpg",
    route: "Balanced Eastside",
    bestFor: "Sailboats, people, waterfront layers, dinner finish",
    time: "45-90 min",
    map: "https://www.google.com/maps/search/?api=1&query=Kirkland+Marina+Park",
    notes: "Shoot masts as graphic lines, boats against dark water, and candid dock moments. At 300mm, even small shoreline subjects start to feel cinematic.",
    caution: "Holiday waterfront parking can be slow. If it feels crowded, use Juanita longer and skip this."
  },
  {
    name: "Snoqualmie Point Park",
    image: "./assets/snoqualmie-point.jpg",
    route: "Rainier Compression",
    bestFor: "Cascade layers, Mount Si, distant mountain compression",
    time: "45-75 min",
    map: "https://www.google.com/maps/search/?api=1&query=Snoqualmie+Point+Park",
    notes: "This is the cleanest low-effort mountain-view play near Redmond. Use 200-300mm for ridge stacking, haze bands, and small human scale at the overlook.",
    caution: "If visibility is poor, this becomes mostly a pleasant overlook, not the hero shot."
  },
  {
    name: "Gene Coulon Memorial Beach Park",
    image: "./assets/gene-coulon-sunset.jpg",
    route: "Rainier Compression",
    bestFor: "Lake Washington, piers, boats, south-end Rainier angles",
    time: "60-90 min",
    map: "https://www.google.com/maps/search/?api=1&query=Gene+Coulon+Memorial+Beach+Park",
    notes: "Use the 300mm to stack piers, moored boats, shoreline trees, and distant mountain/sky layers. Also good for silhouettes if the mountain is hidden.",
    caution: "Dogs are not permitted in the park. Holiday beach crowds may be high."
  },
  {
    name: "Meydenbauer Bay Park",
    image: "./assets/meydenbauer-bay.png",
    route: "Rainier / Eastside finish",
    bestFor: "Pier silhouettes, Bellevue waterfront, calm golden-hour water",
    time: "45-75 min",
    map: "https://www.google.com/maps/search/?api=1&query=Meydenbauer+Bay+Park",
    notes: "Use the crescent pier, railings, and shoreline curve as foreground geometry. At 300mm, isolate people on the pier against clean water and sky.",
    caution: "Small park, limited angles. Best as a finish, not a whole-day destination."
  },
  {
    name: "Kerry Park",
    image: "./assets/kerry-rainier.jpg",
    route: "Seattle Skyline",
    bestFor: "Space Needle, skyline, Rainier alignment",
    time: "30-60 min",
    map: "https://www.google.com/maps/search/?api=1&query=Kerry+Park+Seattle",
    notes: "The 100-300 is perfect here: shoot wider around 100mm for skyline context, then 200-300mm for compressed Space Needle / Rainier / tower stacks.",
    caution: "Tiny park, heavy crowds, brutal parking on big holidays. Bail quickly if the scene feels more stressful than fun."
  },
  {
    name: "Leschi / Lake Washington",
    image: "./assets/kerry-rainier.jpg",
    route: "Seattle Skyline",
    bestFor: "Masts, Lake Washington, Rainier-over-water compression",
    time: "45-75 min",
    map: "https://www.google.com/maps/search/?api=1&query=Leschi+Marina+Seattle",
    notes: "Look for sailboat masts as vertical foreground lines with Rainier or soft shoreline behind them. This is a strong 300mm use case when the air is clear.",
    caution: "Street parking and holiday traffic can be irritating. Keep it optional."
  }
];

function renderRoute(key = "eastside") {
  const route = routes[key];
  document.querySelector("#routePanel").innerHTML = `
    <article class="route-card">
      <img src="${route.image}" alt="${route.title}">
      <div class="route-copy">
        <span>${route.badge}</span>
        <h3>${route.title}</h3>
        <p>${route.why}</p>
        <div class="route-stats">
          <strong>${route.time}</strong>
          <strong>${route.drive}</strong>
        </div>
        <a class="button small" href="${route.link}" target="_blank" rel="noreferrer">Open route in Google Maps</a>
      </div>
    </article>
  `;
  document.querySelector("#routeNotes").innerHTML = `
    <h3>Driving legs</h3>
    <div class="leg-list">
      ${route.legs.map(([leg, time, note]) => `
        <article>
          <strong>${leg}</strong>
          <span>${time}</span>
          <p>${note}</p>
        </article>`).join("")}
    </div>
    <h3>Loose timeline</h3>
    <ol>
      ${route.schedule.map(item => `<li>${item}</li>`).join("")}
    </ol>
  `;
}

function renderLocations(routeKey = "all") {
  const cards = locations.filter((item) => routeKey === "all" || item.route.toLowerCase().includes(routeKey));
  document.querySelector("#locationGrid").innerHTML = cards.map((item) => `
    <article class="location-card">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <span>${item.route}</span>
        <h3>${item.name}</h3>
        <p><strong>Best for:</strong> ${item.bestFor}</p>
        <p><strong>Time:</strong> ${item.time}</p>
        <p>${item.notes}</p>
        <p><strong>Watch out:</strong> ${item.caution}</p>
        <a class="card-link" href="${item.map}" target="_blank" rel="noreferrer">Open map</a>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-route]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoute(button.dataset.route);
  });
});

renderRoute("eastside");
renderLocations("all");

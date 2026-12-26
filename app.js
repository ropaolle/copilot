const searchInput = document.querySelector("#search");
const platformFilter = document.querySelector("#platform-filter");
const genreFilter = document.querySelector("#genre-filter");
const regionFilter = document.querySelector("#region-filter");
const statusFilter = document.querySelector("#status-filter");
const resetButton = document.querySelector("#reset-filters");
const filtersForm = document.querySelector("#filters");
const gameGrid = document.querySelector("#game-grid");
const loadingMessage = document.querySelector("#loading-message");
const errorMessage = document.querySelector("#error-message");
const emptyMessage = document.querySelector("#empty-message");
const resultCount = document.querySelector("#result-count");
const gameDialog = document.querySelector("#game-dialog");
const detailCover = document.querySelector("#detail-cover");
const detailCoverBackdrop = document.querySelector("#detail-cover-backdrop");
const detailCoverFrame = document.querySelector("#detail-cover-frame");
const detailCoverFallback = document.querySelector("#detail-cover-fallback");
const detailPlatform = document.querySelector("#detail-platform");
const detailTitle = document.querySelector("#detail-title");
const detailDate = document.querySelector("#detail-date");
const detailTags = document.querySelector("#detail-tags");
const detailDescription = document.querySelector("#detail-description");
const detailFacts = document.querySelector("#detail-facts");

const platformNames = {
  gamecube: "GameCube",
  ps4: "PlayStation 4",
  wii: "Wii",
  wiiware: "WiiWare",
};

let games = [];

function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function formatPlatform(type) {
  return platformNames[type] ?? type.toUpperCase();
}

function formatGenre(genre) {
  const abbreviations = new Map([
    ["fps", "FPS"],
    ["jrpg", "JRPG"],
    ["rpg", "RPG"],
  ]);
  return abbreviations.get(genre.toLocaleLowerCase())
    ?? genre.charAt(0).toLocaleUpperCase() + genre.slice(1);
}

function getGenres(game) {
  return String(game.genre ?? "")
    .split(",")
    .map((genre) => genre.trim())
    .filter(Boolean);
}

function setOptions(select, values, formatLabel = (value) => value) {
  for (const value of values) {
    select.add(new Option(formatLabel(value), value));
  }
}

function setCover(image, backdrop, frame, fallback, game, altText, showFrontOnly = false) {
  image.hidden = false;
  backdrop.hidden = false;
  frame.hidden = false;
  fallback.hidden = true;
  image.alt = altText;
  frame.classList.toggle(
    "cover-image-frame--front-only",
    showFrontOnly && (game.type === "wii" || game.type === "gamecube" || game.type === "wiiware"),
  );
  const showFallback = () => {
    image.hidden = true;
    backdrop.hidden = true;
    frame.hidden = true;
    fallback.hidden = false;
    image.onerror = null;
    backdrop.onerror = null;
  };
  image.onerror = showFallback;
  backdrop.onerror = showFallback;
  const src = `./gallery/${encodeURIComponent(game.type)}/${encodeURIComponent(game.id)}.webp`;
  image.src = src;
  backdrop.src = src;
}

function getGameStates(game) {
  const states = [];
  if (game.playing) states.push({ label: "Playing", className: "" });
  if (game.completed) states.push({ label: "Completed", className: "state-chip--completed" });
  if (!game.playing && !game.completed) states.push({ label: "Not started", className: "" });
  return states;
}

function createGameCard(game) {
  const article = createElement("article", "game-card");
  article.setAttribute("role", "listitem");

  const button = createElement("button", "game-card__button");
  button.type = "button";
  button.setAttribute("aria-label", `View details for ${game.name}`);
  button.addEventListener("click", () => showGameDetails(game));

  const art = createElement("div", "game-card__art");
  const backdrop = createElement("img", "cover-backdrop");
  backdrop.alt = "";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.loading = "lazy";
  backdrop.decoding = "async";

  const frame = createElement("div", "cover-image-frame");
  const image = createElement("img");
  image.loading = "lazy";
  image.decoding = "async";
  const fallback = createElement("span", "cover-fallback", "Cover unavailable");
  fallback.hidden = true;
  setCover(image, backdrop, frame, fallback, game, "", true);
  frame.append(image);

  const platform = createElement("span", "platform-chip", formatPlatform(game.type));
  art.append(backdrop, frame, fallback, platform);

  const body = createElement("div", "game-card__body");
  const year = typeof game.date === "string" ? game.date.slice(0, 4) : "";
  if (year) body.append(createElement("span", "game-card__year", year));
  body.append(createElement("h3", "game-card__title", game.name));

  const genres = createElement("div", "game-card__genres");
  for (const genre of getGenres(game).slice(0, 2)) {
    genres.append(createElement("span", "genre-chip", formatGenre(genre)));
  }
  if (genres.childElementCount > 0) body.append(genres);

  for (const state of getGameStates(game)) {
    body.append(createElement("span", `state-chip ${state.className}`.trim(), state.label));
  }

  button.append(art, body);
  article.append(button);
  return article;
}

function getVisibleGames() {
  const query = normalize(searchInput.value.trim());
  const selectedPlatform = platformFilter.value;
  const selectedGenre = genreFilter.value;
  const selectedRegion = regionFilter.value;
  const selectedStatus = statusFilter.value;

  return games
    .filter((game) => {
      const searchableText = normalize([
        game.name,
        game.id,
        game.description,
        game.type,
        game.region,
        ...getGenres(game),
      ].join(" "));

      return (!query || searchableText.includes(query))
        && (selectedPlatform === "all" || game.type === selectedPlatform)
        && (selectedGenre === "all" || getGenres(game).includes(selectedGenre))
        && (selectedRegion === "all" || game.region === selectedRegion)
        && (selectedStatus === "all"
          || (selectedStatus === "playing" && Boolean(game.playing))
          || (selectedStatus === "completed" && Boolean(game.completed))
          || (selectedStatus === "backlog" && !game.playing && !game.completed));
    })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
}

function renderGames() {
  const visibleGames = getVisibleGames();
  const fragment = document.createDocumentFragment();
  for (const game of visibleGames) fragment.append(createGameCard(game));
  gameGrid.replaceChildren(fragment);

  resultCount.textContent = `Showing ${visibleGames.length} of ${games.length} ${
    games.length === 1 ? "game" : "games"
  }`;
  emptyMessage.hidden = visibleGames.length > 0;
}

function formatDate(dateValue) {
  if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return dateValue || "Release date unknown";
  }

  const date = new Date(`${dateValue}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateValue;
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(date);
}

function appendFact(label, value) {
  if (!value) return;
  detailFacts.append(createElement("dt", "", label), createElement("dd", "", value));
}

function showGameDetails(game) {
  detailTitle.textContent = game.name;
  detailPlatform.textContent = formatPlatform(game.type);
  detailDate.textContent = formatDate(game.date);
  detailDescription.textContent = game.description || "No description is available for this game.";
  detailTags.replaceChildren(
    ...getGenres(game).map((genre) => createElement("span", "genre-chip", formatGenre(genre))),
    ...getGameStates(game).map((state) =>
      createElement("span", `state-chip ${state.className}`.trim(), state.label)),
  );

  detailFacts.replaceChildren();
  appendFact("Region", game.region);
  appendFact("Game ID", game.id);

  setCover(
    detailCover,
    detailCoverBackdrop,
    detailCoverFrame,
    detailCoverFallback,
    game,
    `Cover art for ${game.name}`,
  );
  gameDialog.showModal();
}

function populateFilters() {
  const uniqueSorted = (values) => [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

  setOptions(platformFilter, uniqueSorted(games.map((game) => game.type)), formatPlatform);
  setOptions(genreFilter, uniqueSorted(games.flatMap(getGenres)), formatGenre);
  setOptions(regionFilter, uniqueSorted(games.map((game) => game.region)));
}

async function loadGames() {
  try {
    const response = await fetch("./data/games.json");
    if (!response.ok) throw new Error(`The catalog request failed (${response.status}).`);

    const data = await response.json();
    if (!Array.isArray(data) || data.some((game) =>
      !game || typeof game.id !== "string" || typeof game.name !== "string" || typeof game.type !== "string")) {
      throw new Error("The catalog data is not in the expected format.");
    }

    games = data;
    document.querySelector("#total-count").textContent = String(games.length);
    document.querySelector("#playing-count").textContent =
      String(games.filter((game) => game.playing).length);
    document.querySelector("#completed-count").textContent =
      String(games.filter((game) => game.completed).length);

    populateFilters();
    loadingMessage.hidden = true;
    renderGames();
  } catch (error) {
    loadingMessage.hidden = true;
    errorMessage.textContent = `The collection could not be loaded. ${
      error instanceof Error ? error.message : String(error)
    }`;
    errorMessage.hidden = false;
    console.error("Could not load the game collection.", error);
  }
}

for (const filter of [platformFilter, genreFilter, regionFilter, statusFilter]) {
  filter.addEventListener("change", renderGames);
}
searchInput.addEventListener("input", renderGames);
filtersForm.addEventListener("submit", (event) => event.preventDefault());
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  platformFilter.value = "all";
  genreFilter.value = "all";
  regionFilter.value = "all";
  statusFilter.value = "all";
  renderGames();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && gameDialog.open) {
    gameDialog.close();
    return;
  }
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && target.matches("input, select, textarea, [contenteditable='true']")) return;
  event.preventDefault();
  searchInput.focus();
});

loadGames();

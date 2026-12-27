const repositoryList = document.querySelector("#repository-list");
const repositoryCount = document.querySelector("#repository-count");

function formatDate(dateString) {
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
}

function createRepositoryRow(event) {
  const item = document.createElement("li");
  item.className = "repository-row";

  const details = document.createElement("div");
  details.className = "repository-details";

  const link = document.createElement("a");
  link.className = "repository-name";
  link.href = event.repository.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = event.repository.name;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = event.repository.description;

  const language = document.createElement("span");
  language.className = "repository-language";
  language.textContent = event.repository.language;

  const date = document.createElement("time");
  date.className = "repository-date";
  date.dateTime = event.starredAt;
  date.textContent = formatDate(event.starredAt);

  details.append(link, description);
  item.append(details, language, date);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const events = await response.json();
    const sortedEvents = events.toSorted((first, second) =>
      second.starredAt.localeCompare(first.starredAt)
    );

    repositoryList.replaceChildren(...sortedEvents.map(createRepositoryRow));
    repositoryCount.textContent = `${sortedEvents.length} saved`;
  } catch {
    repositoryList.replaceChildren();
    const message = document.createElement("li");
    message.className = "list-message list-error";
    message.textContent = "Repositories could not be loaded. Please try again later.";
    repositoryList.append(message);
    repositoryCount.textContent = "Unavailable";
  }
}

loadRepositories();
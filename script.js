// ===== Utility Helpers =====

function showLoader(id) {
  document.getElementById(id).innerHTML = '<div class="loader"></div>';
}

function showError(id, message) {
  document.getElementById(id).innerHTML =
    `<p class="error-text">⚠️ ${message}</p>`;
}

// ===== 1. Dog Finder =====

async function fetchDog() {
  const displayId = 'display-dog';
  showLoader(displayId);

  try {
    const res = await fetch('https://dog.ceo/api/breeds/image/random');
    const data = await res.json();

    if (data.status === 'success') {
      document.getElementById(displayId).innerHTML =
        `<img src="${data.message}" alt="Random dog" />`;
    } else {
      showError(displayId, 'Could not load a dog image.');
    }
  } catch (err) {
    showError(displayId, 'Network error – please try again.');
  }
}

// ===== 2. Joke Generator =====

async function fetchJoke() {
  const displayId = 'display-joke';
  showLoader(displayId);

  try {
    const res = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await res.json();

    document.getElementById(displayId).innerHTML = `
      <div class="joke-text">
        <p class="joke-setup">${data.setup}</p>
        <p class="joke-punchline">${data.punchline}</p>
      </div>`;
  } catch (err) {
    showError(displayId, 'Failed to fetch a joke.');
  }
}

// ===== 3. Random User =====

async function fetchUser() {
  const displayId = 'display-user';
  showLoader(displayId);

  try {
    const res = await fetch('https://randomuser.me/api/');
    const data = await res.json();
    const user = data.results[0];

    document.getElementById(displayId).innerHTML = `
      <div class="user-card">
        <img src="${user.picture.large}" alt="${user.name.first}" />
        <div class="user-info">
          <p class="user-name">${user.name.first} ${user.name.last}</p>
          <p class="user-email">${user.email}</p>
          <p class="user-location">📍 ${user.location.city}, ${user.location.country}</p>
        </div>
      </div>`;
  } catch (err) {
    showError(displayId, 'Failed to fetch a user.');
  }
}

// ===== 4. Posts (JSONPlaceholder) =====

async function fetchPosts() {
  const displayId = 'display-posts';
  showLoader(displayId);

  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const posts = await res.json();

    const html = posts
      .map(
        (post) => `
      <div class="post-item">
        <h3>${post.title}</h3>
        <p>${post.body.slice(0, 100)}…</p>
      </div>`
      )
      .join('');

    document.getElementById(displayId).innerHTML = html;
  } catch (err) {
    showError(displayId, 'Failed to load posts.');
  }
}

const list = document.getElementById('list');
const empty = document.getElementById('empty');
const input = document.getElementById('title');
const errorBox = document.getElementById('error');

// Relative URL: works because the backend serves this page.
const API = '/api/tasks';

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  list.innerHTML = '';
  empty.hidden = tasks.length > 0;

  tasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', `Mark "${task.title}" as done`);
    checkbox.addEventListener('change', () => update(task.id, { done: checkbox.checked }));

    const title = document.createElement('span');
    title.textContent = task.title;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Delete';
    del.addEventListener('click', () => remove(task.id));

    li.append(checkbox, title, del);
    list.appendChild(li);
  });
}

async function load() {
  try {
    errorBox.textContent = '';
    render(await request(API));
  } catch (err) {
    errorBox.textContent = `Could not load tasks: ${err.message}`;
  }
}

async function add() {
  try {
    errorBox.textContent = '';
    await request(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input.value }),
    });
    input.value = '';
    await load();
  } catch (err) {
    errorBox.textContent = err.message;
  }
}

async function update(id, changes) {
  try {
    await request(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    });
    await load();
  } catch (err) {
    errorBox.textContent = err.message;
  }
}

async function remove(id) {
  try {
    await request(`${API}/${id}`, { method: 'DELETE' });
    await load();
  } catch (err) {
    errorBox.textContent = err.message;
  }
}

document.getElementById('add').addEventListener('click', add);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });

load();

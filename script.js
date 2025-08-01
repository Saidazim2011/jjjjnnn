// app.js
const API = "https://688af4942a52cabb9f4f7b3b.mockapi.io/api/contacts"; // НОВЫЙ, ПРАВИЛЬНЫЙ

const nameInput = document.getElementById('name');
const numberInput = document.getElementById('number');
const addBtn = document.getElementById('addBtn');
const contactList = document.getElementById('contactList');

// GET: Загрузить контакты
async function loadContacts() {
  contactList.innerHTML = '';
  const res = await fetch(API);
  const data = await res.json();

  data.forEach(contact => {
    const div = document.createElement('div');
    div.className = 'contact';
    div.innerHTML = `
      <div>
        <strong>${contact.name}</strong><br>
        <small>${contact.number}</small>
      </div>
      <div>
        <button onclick="editContact(${contact.id}, '${contact.name}', '${contact.number}')">✏️</button>
        <button onclick="deleteContact(${contact.id})">🗑️</button>
      </div>
    `;
    contactList.appendChild(div);
  });
}

// POST: Добавить контакт
addBtn.onclick = async () => {
  const name = nameInput.value.trim();
  const number = numberInput.value.trim();
  if (!name || !number) return alert('Заполни поля');

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, number })
  });

  nameInput.value = '';
  numberInput.value = '';
  loadContacts();
};

// DELETE: Удалить
async function deleteContact(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadContacts();
}

// PUT: Обновить (в простом варианте через prompt)
async function editContact(id, oldName, oldNumber) {
  const name = prompt('New name:', oldName);
  const number = prompt('New number:', oldNumber);
  if (!name || !number) return;

  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, number })
  });

  loadContacts();
}

// Запуск при загрузке
loadContacts();

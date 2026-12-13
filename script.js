const modulesData = [
  {
    title: "Module 1: Глагол to be",
    desc: "Базовые правила: кто ты и откуда",
    topics: ["Утверждение (I am a student)", "Отрицание (She is not here)", "Вопросы (Are you ready?)"]
  },
  {
    title: "Module 2: Present Simple",
    desc: "Действия, которые мы делаем регулярно",
    topics: ["Правило добавления -s/-es", "Глаголы do/does", "Наречия частоты"]
  },
  {
    title: "Module 3: Семья и друзья",
    desc: "Лексика для описания близких",
    topics: ["Члены семьи", "Притяжательные местоимения", "Описание внешности"]
  }
];

const container = document.getElementById('modules-container');

modulesData.forEach((mod, index) => {
  // Создаем карточку
  const card = document.createElement('div');
  card.className = 'module-card';

  // Внутреннее наполнение карточки
  card.innerHTML = `
    <button class="module-header" onclick="toggleModule(this)">
      <div>
        <p class="module-title">${mod.title}</p>
        <p class="module-desc">${mod.desc}</p>
      </div>
      <div class="arrow">▼</div>
    </button>
    <div class="module-content">
      ${mod.topics.map((t, i) => `
        <div class="topic">
          <div class="topic-num">${i + 1}</div>
          <span>${t}</span>
        </div>
      `).join('')}
      <button class="start-btn" onclick="alert('Тест по модулю ${index + 1} скоро появится!')">Начать контрольную</button>
    </div>
  `;

  container.appendChild(card);
});

// Функция для открытия/закрытия модуля
window.toggleModule = function(button) {
  const content = button.nextElementSibling;
  button.classList.toggle('active');
  content.classList.toggle('active');
};

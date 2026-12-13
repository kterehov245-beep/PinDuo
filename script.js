// База данных наших модулей (пока в коде, потом вынесем в JSON)
const modulesData = [
  {
    title: "Модуль 1: Глагол to be",
    desc: "Самое важное в начале пути",
    icon: "🌟",
    topics: [
      { id: "t1", name: "Утверждение (I am a student)", status: "Не начато", icon: "🟢" },
      { id: "t2", name: "Отрицание (She is not here)", status: "Не начато", icon: "🔴" },
      { id: "t3", name: "Вопросы (Are you ready?)", status: "Не начато", icon: "🔵" }
    ]
  },
  {
    title: "Модуль 2: Present Simple",
    desc: "Действия, которые мы делаем регулярно",
    icon: "⚡",
    topics: [
      { id: "t4", name: "Правило добавления -s/-es", status: "Не начато", icon: "📝" },
      { id: "t5", name: "Вспомогательные глаголы do/does", status: "Не начато", icon: "🛠" },
      { id: "t6", name: "Наречия частоты (always, never)", status: "Не начато", icon: "⏱" }
    ]
  },
  {
    title: "Модуль 3: Семья и друзья",
    desc: "Лексика для описания близких",
    icon: "👨‍👩‍👧‍👦",
    topics: [
      { id: "t7", name: "Члены семьи", status: "Не начато", icon: "👤" },
      { id: "t8", name: "Притяжательные местоимения (my, his)", status: "Не начато", icon: "🔗" },
      { id: "t9", name: "Описание внешности", status: "Не начато", icon: "👀" }
    ]
  }
];

const container = document.getElementById('modules-container');

// Генерируем HTML для всех модулей
modulesData.forEach((mod, index) => {
  const card = document.createElement('div');
  card.className = 'module-card';

  // Создаем карточки для каждой темы внутри модуля
  const topicsHTML = mod.topics.map(topic => `
    <div class="topic-card" onclick="startTopic('${topic.name}')">
      <div class="topic-icon">${topic.icon}</div>
      <div class="topic-info">
        <p class="topic-title">${topic.name}</p>
        <p class="topic-status">${topic.status}</p>
      </div>
    </div>
  `).join('');

  card.innerHTML = `
    <button class="module-header" onclick="toggleModule(this)">
      <div>
        <p class="module-title">${mod.title}</p>
        <p class="module-desc">${mod.desc}</p>
      </div>
      <div class="arrow-container">▼</div>
    </button>
    <div class="module-content">
      ${topicsHTML}
    </div>
  `;

  container.appendChild(card);
});

// Функция открытия/закрытия модуля
window.toggleModule = function(button) {
  const content = button.nextElementSibling;
  button.classList.toggle('active');
  
  if (content.classList.contains('active')) {
    content.classList.remove('active');
    content.style.maxHeight = null;
  } else {
    content.classList.add('active');
    content.style.maxHeight = content.scrollHeight + "px";
  }
};

// Функция запуска конкретной темы
window.startTopic = function(topicName) {
  // Пока просто показываем уведомление. Скоро здесь будет переход на экран урока!
  alert(`Вы зашли в тему: "${topicName}"\n\nЗдесь скоро появится теория и упражнения.`);
};

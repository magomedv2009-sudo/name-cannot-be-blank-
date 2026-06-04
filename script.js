/**
 * Скрипт интерактивного взаимодействия для «Сайта-помощника студента ИСП»
 * Реализованные возможности:
 * 1. Переключение тем оформления (светлая/тёмная) с сохранением состояния в localStorage.
 * 2. Фильтрация карточек полезных ссылок по категориям (Git, Python, Web, Инструменты).
 * 3. Интерактивная база знаний: генерация случайного ИТ-термина с анимацией и сохранением последнего термина в localStorage.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ (Светлая/Тёмная) + localStorage
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeText = themeToggleBtn.querySelector('.theme-text');

  // Функция для применения темы
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      themeIcon.className = 'bi bi-sun-fill';
      themeText.textContent = 'Светлая тема';
    } else {
      document.body.classList.remove('dark-theme');
      themeIcon.className = 'bi bi-moon-stars-fill';
      themeText.textContent = 'Темная тема';
    }
  };

  // Проверка сохраненной темы в localStorage при загрузке страницы
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);

  // Обработчик события при клике на переключатель темы
  themeToggleBtn.addEventListener('click', () => {
    const isDarkNow = document.body.classList.contains('dark-theme');
    const newTheme = isDarkNow ? 'light' : 'dark';
    
    // Применяем и сохраняем
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  });


  // ==========================================================================
  // 2. ФИЛЬТРАЦИЯ ПОЛЕЗНЫХ ССЫЛОК (Filter System)
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const linkCards = document.querySelectorAll('.link-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Убираем класс active у всех кнопок фильтрации
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // 2. Добавляем active текущей нажатой кнопке
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      // 3. Фильтруем карточки
      linkCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================================================
  // 3. ИНТЕРАКТИВНАЯ БАЗА ЗНАНИЙ (Случайный термин) + localStorage
  // ==========================================================================
  
  // Массив профессиональных терминов для 1 курса ИСП (минимум 10 по ТЗ, здесь 12)
  const terms = [
    {
      title: "API (Application Programming Interface)",
      definition: "Интерфейс прикладного программирования. Это набор готовых классов, процедур, функций и структур, предоставляемых приложением или операционной системой для использования во внешних программных продуктах.",
      category: "Разработка",
      icon: "bi-share-fill"
    },
    {
      title: "Компиляция",
      definition: "Трансляция программы, написанной на языке высокого уровня, в эквивалентную программу на машинном языке, которая затем может быть непосредственно исполнена процессором.",
      category: "Основы ИТ",
      icon: "bi-file-earmark-binary"
    },
    {
      title: "Git Commit",
      definition: "Операция фиксации изменений в системе контроля версий Git. Создает снимок (snapshot) текущего состояния проекта, позволяя при необходимости вернуться к этой версии кода в будущем.",
      category: "Контроль версий",
      icon: "bi-git"
    },
    {
      title: "IP-адрес",
      definition: "Уникальный сетевой адрес узла (компьютера, маршрутизатора) в компьютерной сети, построенной на основе стека протоколов TCP/IP. Бывает IPv4 (32 бит) и IPv6 (128 бит).",
      category: "Сети",
      icon: "bi-globe2"
    },
    {
      title: "DNS (Domain Name System)",
      definition: "Система доменных имен. Компьютерная распределенная система для получения информации о доменах. Чаще всего используется для получения IP-адреса по имени хоста (например, yandex.ru -> 77.88.55.242).",
      category: "Сети",
      icon: "bi-search"
    },
    {
      title: "IDE (Integrated Development Environment)",
      definition: "Интегрированная среда разработки. Комплекс программных средств, используемый программистами для разработки программного обеспечения (содержит редактор кода, отладчик, средства автоматизации сборки).",
      category: "Инструменты",
      icon: "bi-window-sidebar"
    },
    {
      title: "Фронтенд (Frontend)",
      definition: "Разработка клиентской части интерфейса. Это всё, что видит и с чем взаимодействует пользователь в своём браузере (HTML-разметка, CSS-стилизация и интерактивный JavaScript-код).",
      category: "Разработка",
      icon: "bi-layout-sidebar-inset"
    },
    {
      title: "Бэкенд (Backend)",
      definition: "Серверная часть приложения, которая скрыта от глаз пользователя. Отвечает за хранение и обработку данных, бизнес-логику веб-ресурса, работу с базами данных и интеграцию по API.",
      category: "Разработка",
      icon: "bi-server"
    },
    {
      title: "Рекурсия",
      definition: "Алгоритмический прием, при котором функция вызывает саму себя либо непосредственно, либо косвенно. Обязательно должна содержать базовый случай для предотвращения бесконечного цикла.",
      category: "Алгоритмы",
      icon: "bi-arrow-repeat"
    },
    {
      title: "База данных",
      definition: "Представленная в объективной форме совокупность систематизированных материалов, организованная особым образом с целью быстрого поиска и обработки данных с помощью СУБД (например, PostgreSQL, MySQL).",
      category: "Базы данных",
      icon: "bi-database-fill-gear"
    },
    {
      title: "Переменная",
      definition: "Именованная область памяти, адрес которой можно использовать для обращения к данным и изменения их в ходе выполнения программы. Имеет имя (идентификатор), тип и значение.",
      category: "Основы ИТ",
      icon: "bi-input-cursor"
    },
    {
      title: "Интерпретатор",
      definition: "Программа-транслятор, выполняющая непосредственное построчное или покомандное выполнение исходного кода программы без предварительного преобразования его в машинный код.",
      category: "Основы ИТ",
      icon: "bi-lightning-charge"
    }
  ];

  const termCard = document.getElementById('term-card');
  const termTitle = document.getElementById('term-title');
  const termDef = document.getElementById('term-def');
  const termIcon = document.getElementById('term-icon');
  const termMeta = document.getElementById('term-meta');
  const nextTermBtn = document.getElementById('next-term-btn');

  let lastIndex = -1; // Для отслеживания, чтобы термин не повторялся дважды подряд

  // Функция для отображения конкретного термина по индексу
  const displayTerm = (index) => {
    const term = terms[index];
    
    // Добавляем класс анимации
    termCard.classList.add('pulse');
    
    // Обновляем контент в DOM
    termTitle.textContent = term.title;
    termDef.textContent = term.definition;
    termMeta.textContent = `Категория: ${term.category}`;
    termIcon.className = `bi ${term.icon}`;

    // Удаляем класс анимации после завершения, чтобы ее можно было запустить повторно
    setTimeout(() => {
      termCard.classList.remove('pulse');
    }, 400);

    // Сохраняем индекс последнего выбранного термина
    localStorage.setItem('lastTermIndex', index);
    lastIndex = index;
  };

  // Метод получения случайного элемента без повторений подряд
  const showRandomTerm = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * terms.length);
    } while (randomIndex === lastIndex && terms.length > 1);

    displayTerm(randomIndex);
  };

  // Настройка клика по кнопке
  nextTermBtn.addEventListener('click', showRandomTerm);

  // Инициализация базы знаний: проверяем localStorage, был ли сохранен последний совет
  const savedTermIndex = localStorage.getItem('lastTermIndex');
  if (savedTermIndex !== null && savedTermIndex >= 0 && savedTermIndex < terms.length) {
    displayTerm(parseInt(savedTermIndex, 10));
  } else {
    // Если сохраненного значения нет, показываем первый случайный термин при загрузке
    showRandomTerm();
  }

  // ==========================================================================
  // ДОПОЛНИТЕЛЬНО: Интерактивная подсветка пунктов меню при прокрутке (ScrollSpy)
  // ==========================================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const handleScrollSpy = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // Смещение для корректного переключения

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScrollSpy);
});

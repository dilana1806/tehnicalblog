import "../sass/style.scss";

 const buttons = document.querySelectorAll('.menu button');
    const sections = document.querySelectorAll('.section');

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        // Убираем активный класс со всех кнопок
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Показываем нужную секцию
        const target = button.getAttribute('data-target');
        sections.forEach(section => {
          section.classList.toggle('active', section.id === target);
        });
      });
    });
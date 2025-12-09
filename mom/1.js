document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const startScreen = document.getElementById('startScreen');
    const congratsScreen = document.getElementById('congratsScreen');
    const modal = document.getElementById('modal');
    const cakeIcon = document.getElementById('cakeIcon');
    const closeModal = document.getElementById('closeModal');
    const dateForm = document.getElementById('dateForm');
    const birthDateInput = document.getElementById('birthDate');
    const checkAnswerBtn = document.getElementById('checkAnswer');
    const returnToStartBtn = document.getElementById('returnToStart');
    const heartsContainer = document.getElementById('heartsContainer');
    
    // Правильная дата и ответ
    const CORRECT_DATE = '09.12.1984';
    const CORRECT_ANSWER = ['М', 'А', 'М', 'А'];
    
    // Автоматическая расстановка точек в поле ввода даты
    birthDateInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length >= 2) {
            value = value.substring(0, 2) + '.' + value.substring(2);
        }
        if (value.length >= 5) {
            value = value.substring(0, 5) + '.' + value.substring(5, 9);
        }
        
        e.target.value = value;
    });
    
    // Обработка отправки формы с датой
    dateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const enteredDate = birthDateInput.value.trim();
        
        if (enteredDate === CORRECT_DATE) {
            // Плавный переход на экран поздравления
            startScreen.style.opacity = '0';
            startScreen.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                startScreen.classList.remove('active');
                congratsScreen.classList.add('active');
                birthDateInput.value = '';
                
                // Анимация появления второго экрана
                setTimeout(() => {
                    congratsScreen.style.opacity = '1';
                    congratsScreen.style.transform = 'translateY(0)';
                }, 10);
            }, 300);
        } else {
            // Анимация ошибки
            birthDateInput.style.animation = 'shake 0.5s';
            setTimeout(() => {
                birthDateInput.style.animation = '';
            }, 500);
            
            // Показать сообщение об ошибке
            setTimeout(() => {
                alert('Дата неверна. Попробуй ещё раз! 😊');
                birthDateInput.focus();
            }, 300);
        }
    });
    
    // Добавляем стиль для анимации встряски
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
    
    // Открытие модального окна с тортиком
    cakeIcon.addEventListener('click', function() {
        modal.classList.add('active');
        createHearts(); // Запуск анимации сердечек
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        modal.classList.remove('active');
    });
    
    // Закрытие модального окна при клике на фон
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Возврат на начальный экран
    returnToStartBtn.addEventListener('click', function() {
        // Плавный переход обратно
        congratsScreen.style.opacity = '0';
        congratsScreen.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            congratsScreen.classList.remove('active');
            startScreen.classList.add('active');
            
            // Сбрасываем все состояния на втором экране
            resetSecondScreen();
            
            // Анимация появления первого экрана
            setTimeout(() => {
                startScreen.style.opacity = '1';
                startScreen.style.transform = 'translateY(0)';
            }, 10);
        }, 300);
    });
    
    // Функция создания красивых падающих сердечек SVG
    function createHearts() {
        // Очищаем предыдущие сердечки
        heartsContainer.innerHTML = '';
        
        // Создаем 25 сердечек
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart-svg');
                
                // Создаем SVG сердечко
                const svgNS = "http://www.w3.org/2000/svg";
                const svg = document.createElementNS(svgNS, "svg");
                svg.setAttribute("viewBox", "0 0 24 24");
                svg.setAttribute("width", "36");
                svg.setAttribute("height", "36");
                
                // Розово-персиковое сердечко
                const path = document.createElementNS(svgNS, "path");
                path.setAttribute("d", "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z");
                path.setAttribute("fill", "#FF8E9D"); // Розово-персиковый цвет
                
                svg.appendChild(path);
                heart.appendChild(svg);
                
                // Случайная позиция по горизонтали
                const leftPos = 5 + Math.random() * 90;
                heart.style.left = leftPos + 'vw';
                
                // Случайная скорость падения (2-4 секунды)
                const duration = 2 + Math.random() * 2;
                heart.style.animationDuration = duration + 's';
                
                // Случайный размер (30-50px)
                const size = 30 + Math.random() * 20;
                svg.setAttribute("width", size);
                svg.setAttribute("height", size);
                
                // Случайная задержка появления
                const delay = Math.random() * 0.5;
                heart.style.animationDelay = delay + 's';
                
                // Случайное начальное вращение
                const rotation = Math.random() * 360;
                heart.style.transform = `rotate(${rotation}deg)`;
                
                // Добавляем плавающую анимацию
                path.style.animation = `heartFloat ${1.5 + Math.random()}s ease-in-out infinite`;
                path.style.animationDelay = `${Math.random()}s`;
                
                heartsContainer.appendChild(heart);
                
                // Удаляем сердечко после завершения анимации
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, (duration + delay) * 1000);
                
            }, i * 100); // Задержка между появлением сердечек
        }
    }
    
    // Работа с фотографиями на втором экране
    const photoItems = document.querySelectorAll('.photo-item');
    
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            // Убираем активный класс у всех фотографий
            photoItems.forEach(photo => {
                if (photo !== this) {
                    photo.classList.remove('active');
                }
            });
            
            // Добавляем/убираем активный класс текущей фотографии
            this.classList.toggle('active');
        });
    });
    
    // Работа с полями ввода ответа
    const answerInputs = document.querySelectorAll('.answer-input');
    
    answerInputs.forEach((input, index) => {
        // Обработка ввода
        input.addEventListener('input', function(e) {
            const value = e.target.value.toUpperCase();
            
            // Если ввели букву
            if (value && /[А-Я]/.test(value)) {
                this.value = value;
                this.classList.add('filled');
                
                // Переходим к следующему полю
                if (index < answerInputs.length - 1) {
                    answerInputs[index + 1].focus();
                }
            } else {
                this.value = '';
                this.classList.remove('filled');
            }
        });
        
        // Обработка удаления (Backspace)
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && !this.value && index > 0) {
                answerInputs[index - 1].focus();
                answerInputs[index - 1].value = '';
                answerInputs[index - 1].classList.remove('filled');
            }
        });
    });
    
    // Проверка ответа
    checkAnswerBtn.addEventListener('click', function() {
        const userAnswer = Array.from(answerInputs).map(input => input.value.toUpperCase());
        
        // Проверяем, заполнены ли все поля
        if (userAnswer.some(letter => !letter)) {
            // Анимация встряски для пустых полей
            answerInputs.forEach((input, index) => {
                if (!input.value) {
                    input.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        input.style.animation = '';
                    }, 500);
                }
            });
            
            setTimeout(() => {
                alert('Заполните все буквы!');
            }, 300);
            return;
        }
        
        // Проверяем правильность ответа
        const isCorrect = userAnswer.every((letter, index) => letter === CORRECT_ANSWER[index]);
        
        if (isCorrect) {
            // Правильный ответ - анимация успеха
            answerInputs.forEach(input => {
                input.style.animation = 'none';
                void input.offsetWidth; // Перезапуск анимации
                input.style.animation = 'fadeIn 0.5s';
                input.style.borderColor = '#10B981';
                input.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.2)';
            });
            
            checkAnswerBtn.style.animation = 'none';
            void checkAnswerBtn.offsetWidth;
            checkAnswerBtn.style.animation = 'fadeIn 0.5s';
            
            setTimeout(() => {
                checkAnswerBtn.classList.add('hidden');
                returnToStartBtn.classList.remove('hidden');
                returnToStartBtn.style.animation = 'fadeIn 0.5s ease-out';
                
                // Добавляем небольшую анимацию для кнопки возврата
                setTimeout(() => {
                    returnToStartBtn.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        returnToStartBtn.style.transform = 'scale(1)';
                    }, 200);
                }, 100);
            }, 500);
        } else {
            // Неправильный ответ - анимация ошибки
            answerInputs.forEach(input => {
                input.style.animation = 'none';
                void input.offsetWidth;
                input.style.animation = 'shake 0.5s';
                input.style.borderColor = '#EF4444';
                input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.2)';
                
                setTimeout(() => {
                    input.style.borderColor = '';
                    input.style.boxShadow = '';
                }, 500);
            });
            
            checkAnswerBtn.style.animation = 'none';
            void checkAnswerBtn.offsetWidth;
            checkAnswerBtn.style.animation = 'shake 0.5s';
            
            // Сбрасываем поля после небольшой задержки
            setTimeout(() => {
                alert('Ничего страшного, попробуй ещё раз! 😊');
                
                answerInputs.forEach(input => {
                    input.value = '';
                    input.classList.remove('filled');
                    input.style.borderColor = '';
                    input.style.boxShadow = '';
                });
                
                answerInputs[0].focus();
            }, 500);
        }
    });
    
    // Функция сброса состояния второго экрана
    function resetSecondScreen() {
        // Сбрасываем фотографии
        photoItems.forEach(photo => {
            photo.classList.remove('active');
        });
        
        // Сбрасываем поля ввода
        answerInputs.forEach(input => {
            input.value = '';
            input.classList.remove('filled');
            input.style.borderColor = '';
            input.style.boxShadow = '';
            input.style.animation = '';
        });
        
        // Показываем кнопку проверки, скрываем кнопку возврата
        checkAnswerBtn.classList.remove('hidden');
        returnToStartBtn.classList.add('hidden');
        checkAnswerBtn.style.animation = '';
        returnToStartBtn.style.animation = '';
    }
    
    // Фокус на поле ввода даты при загрузке
    setTimeout(() => {
        birthDateInput.focus();
    }, 300);
});
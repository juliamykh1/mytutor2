// === ЛР №2: Динамічний список ===
const addBtn = document.getElementById('addBtn');
const topicInput = document.getElementById('topicInput');
const topicList = document.getElementById('topicList');

if (addBtn) {
    addBtn.addEventListener('click', function() {
        const text = topicInput.value.trim();
        if (text === '') return alert("Введіть тему!");
        
        const li = document.createElement('li');
        li.innerHTML = `${text} <button class="delete-btn">Видалити</button>`;
        topicList.appendChild(li);
        topicInput.value = '';
    });
}

// Видалення (працює для всіх кнопок)
document.addEventListener('click', function(e) {
    if (e.target && e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
    }
});

// Оновлена функція завантаження курсів для ЛР №4
async function loadCourses(category) {
    const container = document.getElementById('coursesContainer');
    if (!container) return;

    // 1. Показуємо повідомлення про завантаження (вимога методички)
    container.innerHTML = "<p>Отримання даних з сервера...</p>";

    // 2. Імітуємо затримку AJAX-запиту (наприклад, 800мс)
    setTimeout(() => {
        try {
            // Масив даних (імітація JSON-відповіді від API)
            const mockData = [
                { id: 1, name: "Алгебра 7-9 клас", price: 400, category: "school", description: "Базові теми та підготовка до ДПА." },
                { id: 2, name: "Підготовка до НМТ", price: 600, category: "exam", description: "Повний розбір тестових завдань." },
                { id: 3, name: "Геометрія", price: 450, category: "school", description: "Планіметрія та стереометрія." },
                { id: 4, name: "Математика (Профіль)", price: 550, category: "exam", description: "Складні задачі та параметри." }
            ];

            // 3. Фільтрація даних за параметром (Вимога ЛР №4)
            const filteredData = category === 'all' 
                ? mockData 
                : mockData.filter(item => item.category === category);

            container.innerHTML = ""; // Очищуємо контейнер

            if (filteredData.length === 0) {
                container.innerHTML = "<p>Курсів не знайдено.</p>";
                return;
            }

            // 4. Відображення карток (Вимога ЛР №4)
            filteredData.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <p style="color: #2980b9; font-weight: bold;">Ціна: ${item.price} грн</p>
                `;
                container.appendChild(card);
            });

        } catch (error) {
            container.innerHTML = "<p style='color:red;'>Помилка завантаження даних.</p>";
        }
    }, 800);
}

// === ЛР №5: AJAX POST (Форма) ===
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const formData = new FormData(orderForm);
        const name = formData.get('userName');
        if (!name) return alert("Заповніть ім'я!");

        try {
            const dataObj = Object.fromEntries(formData.entries());
            await fetch('https://672664532793280802c0190a.mockapi.io/api/v1/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataObj)
            });
            orderForm.style.display = 'none';
            document.getElementById('resultBlock').style.display = 'block';
            document.getElementById('resultContent').innerHTML = `<p>Дякуємо, ${name}! Дані надіслано.</p>`;
        } catch (err) {
            alert("Помилка відправки");
        }
    });
}

// Запуск при завантаженні
document.addEventListener('DOMContentLoaded', () => loadCourses('all'));
const nameInput = document.querySelector('input[placeholder="Тільки літери"]');

if (nameInput) {
    nameInput.addEventListener('input', function() {
        // Видаляємо всі цифри за допомогою регулярного виразу
        this.value = this.value.replace(/[0-9]/g, '');
        
        // Можна також додати візуальну підказку
        if (/\d/.test(this.value)) {
            this.style.borderColor = "red";
        } else {
            this.style.borderColor = "";
        }
    });
}
orderForm.addEventListener('submit', function(event) {
    const nameValue = document.getElementById('userName').value;
    
    // Регулярний вираз: перевіряємо, чи є в рядку хоча б одна цифра
    const hasNumber = /\d/.get(nameValue);

    if (hasNumber) {
        event.preventDefault(); // Зупиняємо відправку
        alert("Помилка: Ім'я не може містити цифри!");
        return;
    }
    
    // Далі ваш код відправки ЛР5...
});

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const closeModal = document.getElementById('closeModal');
    const contactBtn = document.getElementById('contactBtn');
    const bookBtns = document.querySelectorAll('.book-btn');
    const bookingForm = document.getElementById('bookingForm');

    function openModal(title, text) {
        modalTitle.textContent = title;
        modalText.textContent = text;
        modal.classList.remove('hidden');
    }

    contactBtn.addEventListener('click', () => {
        openModal('Связаться с нами', 'Оставьте контакты, и менеджер ответит на ваши вопросы.');
    });

    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const place = btn.getAttribute('data-place');
            openModal(`Бронирование: ${place}`, `Заполните форму для бронирования тура по направлению «${place}».`);
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо! Ваша заявка успешно отправлена.');
        bookingForm.reset();
        modal.classList.add('hidden');
    });
});

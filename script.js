// Переменные
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const modalL = document.getElementById('modalLead');
const modalF = document.getElementById('modalFeedback');
const toast = document.getElementById('toast');

// Мобильное меню
burger.onclick = () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
};

document.querySelectorAll('.nav a').forEach(link => {
    link.onclick = () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
});

// Модалки
document.querySelectorAll('.open-lead-modal').forEach(b => {
    b.onclick = () => { modalL.classList.add('modal-active'); document.body.style.overflow = 'hidden'; };
});

document.querySelectorAll('.open-feedback-modal').forEach(b => {
    b.onclick = () => { modalF.classList.add('modal-active'); document.body.style.overflow = 'hidden'; };
});

document.querySelectorAll('.modal-close').forEach(b => {
    b.onclick = () => {
        modalL.classList.remove('modal-active');
        modalF.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
    };
});

// Обработка форм + Уведомление
document.querySelectorAll('form').forEach(form => {
    form.onsubmit = (e) => {
        e.preventDefault();
        
        // Закрываем модалки
        modalL.classList.remove('modal-active');
        modalF.classList.remove('modal-active');
        document.body.style.overflow = 'auto';

        // Показываем Toast
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 4000);
        
        form.reset();
    };
});

window.onclick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        modalL.classList.remove('modal-active');
        modalF.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
    }
};
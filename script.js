document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('cursor');
    const links = document.querySelectorAll('a, button, .card');

    // Движение курсора
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Эффект при клике (всплеск)
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        cursor.style.backgroundColor = 'rgba(255, 204, 0, 0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'rgba(255, 204, 0, 0.2)';
    });

    // Эффект при наведении на активные элементы
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.width = '50px';
            cursor.style.height = '50px';
            cursor.style.border = '2px solid #fff';
            cursor.style.backgroundColor = 'rgba(0,0,0,0.5)';
        });

        link.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.border = '2px solid var(--paper-white)';
            cursor.style.backgroundColor = 'rgba(255, 204, 0, 0.2)';
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url-input');
    const webFrame = document.getElementById('web-frame');
    const btnGo = document.getElementById('btn-go');
    const btnBack = document.getElementById('btn-back');
    const btnForward = document.getElementById('btn-forward');
    const btnRefresh = document.getElementById('btn-refresh');
    const btnTheme = document.getElementById('btn-theme');

    // Тема
    const saved = localStorage.getItem('qwen-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);

    btnTheme.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('qwen-theme', next);
    });

    // Навигация
    const navigate = (url) => {
        let target = url.trim();
        if (!target) return;
        if (!/^https?:\/\//i.test(target)) target = 'https://' + target;
        urlInput.value = target;
        webFrame.src = target;
    };

    btnGo.addEventListener('click', () => navigate(urlInput.value));
    urlInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') navigate(urlInput.value);
    });

    // Кнопки навигации (ограничены политиками iframe, но работают для разрешённых страниц)
    const safeCall = (fn) => {
        try { fn(); } catch { console.warn('Действие ограничено безопасностью iframe'); }
    };

    btnBack.addEventListener('click', () => safeCall(() => webFrame.contentWindow.history.back()));
    btnForward.addEventListener('click', () => safeCall(() => webFrame.contentWindow.history.forward()));
    btnRefresh.addEventListener('click', () => safeCall(() => webFrame.contentWindow.location.reload()));

    // Стартовая страница
    navigate('https://qwenlm.github.io/');
});
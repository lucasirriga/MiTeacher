// app.js

document.addEventListener('DOMContentLoaded', () => {
    // === Aplicação de Memória de Estado (LocalStorage) ===
    
    // 1. Gerenciamento de Tema
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.querySelector('.theme-text');
    
    // Recupera tema do localStorage
    const savedTheme = localStorage.getItem('miTeacher_theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        updateThemeUI('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        if (isDark) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('miTeacher_theme', 'light');
            updateThemeUI('light');
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('miTeacher_theme', 'dark');
            updateThemeUI('dark');
        }
    });

    function updateThemeUI(theme) {
        if (theme === 'dark') {
            themeIcon.textContent = 'light_mode';
            if(themeText) themeText.textContent = 'Modo Claro';
        } else {
            themeIcon.textContent = 'dark_mode';
            if(themeText) themeText.textContent = 'Modo Escuro';
        }
    }

    // 2. Gerenciamento de Aplicativos
    const appsList = [
        {
            id: 'app_sorteador',
            title: 'Sorteador Acadêmico',
            desc: 'Realize sorteios interativos de questões acadêmicas para os alunos, com banco de dados personalizado.',
            icon: 'casino',
            color: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
            url: 'sorteador.html'
        },
        {
            id: 'app_chamada',
            title: 'Chamada Digital',
            desc: 'Realize o controle de presença dos alunos de forma rápida, com relatórios automáticos.',
            icon: 'checklist',
            color: 'linear-gradient(135deg, #10b981, #059669)',
            url: '#'
        },
        {
            id: 'app_lousa',
            title: 'Lousa Interativa',
            desc: 'Quadro branco virtual para desenhar esquemas e explicar conceitos livremente.',
            icon: 'draw',
            color: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            url: '#'
        },
        {
            id: 'app_quiz',
            title: 'Quiz Maker',
            desc: 'Crie pequenos questionários formativos para avaliar o aprendizado ao final da aula.',
            icon: 'quiz',
            color: 'linear-gradient(135deg, #f59e0b, #d97706)',
            url: '#'
        },
        {
            id: 'app_notas',
            title: 'Diário de Notas',
            desc: 'Planilhas simplificadas para lançar e calcular as médias dos alunos do semestre.',
            icon: 'grade',
            color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            url: '#'
        },
        {
            id: 'app_planner',
            title: 'Class Planner',
            desc: 'Organize seu plano de aula da semana com cronogramas e anexos.',
            icon: 'calendar_month',
            color: 'linear-gradient(135deg, #ec4899, #db2777)',
            url: '#'
        },
        {
            id: 'app_comportamento',
            title: 'Medalhas & Engajamento',
            desc: 'Sistema de pontos para recompensar bons comportamentos e participações.',
            icon: 'workspace_premium',
            color: 'linear-gradient(135deg, #f43f5e, #e11d48)',
            url: '#'
        },
        {
            id: 'app_gerador_provas',
            title: 'Gerador Master de Provas',
            desc: 'Gere avaliações inteiras em A4 (Múltipla Escolha e Discursivas) através do Gemini baseadas em livros ou PDFs.',
            icon: 'text_snippet',
            color: 'linear-gradient(135deg, #d946ef, #a21caf)',
            url: 'gerador_provas.html'
        }
    ];

    // Recuperar favoritos do LocalStorage
    // Estrutura: Array de IDs ["app_chamada", "app_quiz"]
    let favoriteApps = JSON.parse(localStorage.getItem('miTeacher_favorites')) || [];

    const appsGrid = document.getElementById('apps-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';

    function renderApps() {
        appsGrid.innerHTML = ''; // Limpar grid atual

        let appsToRender = appsList;
        if (currentFilter === 'favorites') {
            appsToRender = appsList.filter(app => favoriteApps.includes(app.id));
        }

        if (appsToRender.length === 0) {
            appsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 3rem;">
                    <span class="material-symbols-outlined" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;">heart_broken</span>
                    <p>Nenhum aplicativo encontrado nos favoritos.</p>
                </div>
            `;
            return;
        }

        appsToRender.forEach(app => {
            const isFav = favoriteApps.includes(app.id);
            const card = document.createElement('div');
            card.className = 'app-card';
            
            card.innerHTML = `
                <div class="app-header">
                    <div class="app-icon" style="background: ${app.color};">
                        <span class="material-symbols-outlined">${app.icon}</span>
                    </div>
                    <button class="fav-btn ${isFav ? 'favorited' : ''}" data-id="${app.id}" title="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
                        <span class="material-symbols-outlined">favorite</span>
                    </button>
                </div>
                <div class="app-info">
                    <h4>${app.title}</h4>
                    <p>${app.desc}</p>
                </div>
                <div class="app-actions">
                    <button class="btn-primary" onclick="window.location.href='${app.url}'">Abrir App</button>
                </div>
            `;
            
            appsGrid.appendChild(card);
        });

        // Adicionar eventos aos novos botões de favorito
        document.querySelectorAll('.fav-btn').forEach(btn => {
            btn.addEventListener('click', toggleFavorite);
        });
    }

    function toggleFavorite(e) {
        const btn = e.currentTarget;
        const appId = btn.getAttribute('data-id');
        
        if (favoriteApps.includes(appId)) {
            // Remover
            favoriteApps = favoriteApps.filter(id => id !== appId);
            btn.classList.remove('favorited');
            btn.title = "Adicionar aos favoritos";
        } else {
            // Adicionar
            favoriteApps.push(appId);
            btn.classList.add('favorited');
            btn.title = "Remover dos favoritos";
        }
        
        // Salvar persistencia de estado no LocalStorage
        localStorage.setItem('miTeacher_favorites', JSON.stringify(favoriteApps));

        // Se estivermos visualizando a aba "Favoritos", devemos re-renderizar
        if (currentFilter === 'favorites') {
            renderApps();
        }
    }

    // Configurar filtros
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            const targetBtn = e.target;
            targetBtn.classList.add('active');
            
            currentFilter = targetBtn.getAttribute('data-filter');
            renderApps();
        });
    });

    // Renderizar a tela inicial
    renderApps();
});

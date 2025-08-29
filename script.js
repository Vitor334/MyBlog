// Dados dos livros (simulando um banco de dados)
const booksData = [
    {
        id: 1,
        title: "Vidas Secas",
        author: "Graciliano Ramos",
        tags: ["livro"],
        image: "/assets/VidasSecas.jpg"
    },
    {
        id: 2,
        title: "Graciliano Ramos",
        author: "...",
        tags: ["biografia"],
        image: "/assets/Ramos.jpg"
    },
    {
        id: 3,
        title: "A Ilíada de Homero - Adaptada para jovens",
        author: "Frederico Lourenço",
        tags: ["livro"],
        image: "/assets/Iliada.jpg"
    },
    {
        id: 4,
        title: "Homero",
        author: "...",
        tags: ["biografia"],
        image: "/assets/Homero.jpg"
    },
    {
        id: 5,
        title: "O Menino do pijama listrado",
        author: "John Boyne",
        tags: ["livro"],
        image: "/assets/PijamaListrado.jpg"
    },
    {
        id: 6, // Adicionei um ID que estava faltando
        title: "John Boyne",
        author: "...",
        tags: ["biografia"],
        image: "/assets/Boyne.jpg"
    }
];

const bookReviews = {
    1: { title: "Análise de Vidas Secas", filename: "/texts/vidas_secas.txt" },
    2: { title: "Sobre Graciliano Ramos", filename: "/texts/graciliano.txt" },
    3: { title: "Resenha: A Ilíada de Homero Adaptada", filename: "/texts/iliada.txt" },
    4: { title: "Conhecendo Homero", filename: "/texts/homero.txt" },
    5: { title: "Análise: O Menino do Pijama Listrado", filename: "/texts/pijama_listrado.txt" },
    6: { title: "Perfil: John Boyne", filename: "/texts/boyne.txt" }
};

async function loadContents() {
    const loadPromises = Object.keys(bookReviews).map(async (key) => {
        try {
            const response = await fetch(bookReviews[key].filename);
            const content = await response.text();
            bookReviews[key].content = content.trim();
        } catch (err) {
            console.error(`Erro ao carregar ${bookReviews[key].filename}:`, err);
            bookReviews[key].content = "Conteúdo não disponível";
        }
    });
    
    await Promise.all(loadPromises);
    console.log("Todos os conteúdos carregados:", bookReviews);
    return bookReviews;
}

// Uso
loadContents().then(() => {
    // Seu código aqui
});

// Elementos da DOM
const homeLink = document.getElementById('home-link');
const aboutLink = document.getElementById('about-link');
const mainContent = document.getElementById('main-content');
const filtersSidebar = document.getElementById('filters-sidebar');
const pageCss = document.getElementById('page-css');

// Função para carregar conteúdo
async function loadPage(page) {
    try {
        const response = await fetch(`${page}.html`);
        const content = await response.text();
        mainContent.innerHTML = content;
        
        // Carregar CSS específico da página
        pageCss.href = `${page}.css`;
        
        // Atualizar navegação
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        document.getElementById(`${page}-link`).classList.add('active');
        
        // Mostrar/ocultar sidebar de filtros
        filtersSidebar.style.display = page === 'home' ? 'block' : 'none';
        
        // Se for a página home, renderizar os livros
        if (page === 'home') {
            renderBooks();
        }
        
        // Se for a página book-review, verificar se há um livro para carregar
        // Na função loadPage, modifique a verificação do book-review:
        if (page === 'book-review') {
        // Aguarde o próximo ciclo de evento para garantir que o DOM esteja totalmente carregado
            setTimeout(() => {
            if (window.currentBookId) {
                loadBookData(window.currentBookId);
                }
            }, 0);
}
    } catch (error) {
        console.error('Erro ao carregar a página:', error);
    }
}

// Navegação entre páginas
homeLink.addEventListener('click', function(e) {
    e.preventDefault();
    loadPage('home');
});

aboutLink.addEventListener('click', function(e) {
    e.preventDefault();
    loadPage('about');
});

// Renderizar livros
function renderBooks() {
    // Obter filtros selecionados
    const filterCheckboxes = document.querySelectorAll('input[name="filter"]');
    const selectedFilters = Array.from(filterCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);
    
    // Limpar container
    const booksContainer = document.getElementById('books-container');
    if (booksContainer) {
        booksContainer.innerHTML = '';
        
        // Filtrar e renderizar livros
        booksData.forEach(book => {
            // Verificar se o livro corresponde aos filtros selecionados
            if (selectedFilters.includes('todos') || 
                book.tags.some(tag => selectedFilters.includes(tag))) {
                
                const bookCard = document.createElement('div');
                bookCard.className = 'book-card';
                bookCard.innerHTML = `
                    <div class="book-image">
                        ${book.image === 'placeholder' ? 'Imagem do Livro' : `<img src="${book.image}" alt="${book.title}">`}
                    </div>
                    <div class="book-info">
                        <h3 class="book-title">${book.title}</h3>
                        <p class="book-author">${book.author}</p>
                        <div class="book-tags">
                            ${book.tags.map(tag => `<span class="tag ${tag}">${tag.charAt(0).toUpperCase() + tag.slice(1)}</span>`).join('')}
                        </div>
                    </div>
                `;
                
                // Adicionar evento de clique para redirecionar para a página do livro
                bookCard.addEventListener('click', function() {
                    loadBookReviewPage(book.id);
                });
                
                booksContainer.appendChild(bookCard);
            }
        });
        
        // Adicionar eventos de filtro
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', renderBooks);
        });
    }
}

// Carregar a página inicial por padrão
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.includes('about') ? 'about' : 'home';
    loadPage(currentPage);
});

// Função para carregar a página de avaliação
function loadBookReviewPage(bookId) {
    // Salvar o ID do livro atual globalmente
    window.currentBookId = bookId;
    
    // Carregar a página de avaliação
    loadPage('book-review');
}

// ... (mantenha o código anterior até a função loadPage)

async function loadPage(page) {
    try {
        const response = await fetch(`${page}.html`);
        const content = await response.text();
        mainContent.innerHTML = content;
        
        // Carregar CSS específico da página
        pageCss.href = `${page}.css`;
        
        // Atualizar navegação - VERIFICAR SE O ELEMENTO EXISTE
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        
        const pageLink = document.getElementById(`${page}-link`);
        if (pageLink) {
            pageLink.classList.add('active');
        } else {
            console.warn(`Link de navegação para ${page} não encontrado`);
        }
        
        // Mostrar/ocultar sidebar de filtros
        if (filtersSidebar) {
            filtersSidebar.style.display = page === 'home' ? 'block' : 'none';
        }
        
        // Se for a página home, renderizar os livros
        if (page === 'home') {
            renderBooks();
        }
        
        // Se for a página book-review, verificar se há um livro para carregar
        if (page === 'book-review') {
            // Usar MutationObserver para esperar o DOM estar pronto
            waitForDOMReady().then(() => {
                console.log('DOM pronto, carregando livro:', window.currentBookId);
                if (window.currentBookId) {
                    loadBookData(window.currentBookId);
                }
            });
        }
    } catch (error) {
        console.error('Erro ao carregar a página:', error);
    }
}

// Nova função para esperar o DOM estar pronto
function waitForDOMReady() {
    return new Promise((resolve) => {
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            setTimeout(resolve, 0);
        } else {
            document.addEventListener('DOMContentLoaded', resolve);
        }
    });
}

// ... (mantenha o código anterior até a função loadBookData)

// Função para carregar os dados do livro na página de avaliação
function loadBookData(bookId) {
    console.log('Carregando dados do livro:', bookId);
    
    // Encontrar o livro pelos dados
    const book = booksData.find(b => b.id === bookId);
    
    if (!book) {
        console.error('Livro não encontrado');
        return;
    }
    
    // Preencher informações básicas do livro
    const bookTitleElement = document.getElementById('book-title');
    const bookAuthorElement = document.getElementById('book-author');
    
    if (bookTitleElement) {
        bookTitleElement.textContent = book.title;
        console.log('Título definido:', book.title);
    } else {
        console.error('Elemento book-title não encontrado');
    }
    
    if (bookAuthorElement) {
        bookAuthorElement.textContent = book.author;
        console.log('Autor definido:', book.author);
    } else {
        console.error('Elemento book-author não encontrado');
    }
    
    loadBookImage(bookId);
    console.log('Imagem carregada');

    // Limpar e preencher tags existentes
    const tagsContainer = document.getElementById('book-tags');
    if (tagsContainer) {
        tagsContainer.innerHTML = '';
        book.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = `tag ${tag}`;
            tagElement.textContent = tag.charAt(0).toUpperCase() + tag.slice(1);
            tagsContainer.appendChild(tagElement);
        });
        console.log('Tags carregadas:', book.tags);
    } else {
        console.error('Elemento book-tags não encontrado');
    }
    
    // Carregar a resenha crítica
    loadCriticalReview(bookId);
    console.log('Resenha crítica carregada');
    
    // Configurar o formulário de avaliação (se existir)
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Avaliação enviada com sucesso!');
            reviewForm.reset();
        });
    }
}

// Método para carregar resenha crítica
function loadCriticalReview(bookId) {
    console.log('Tentando carregar resenha para livro:', bookId);
    
    const reviewContainer = document.getElementById('critical-review-content');
    
    if (!reviewContainer) {
        console.error('Container de resenha não encontrado');
        console.log('Procurando por critical-review-content...');
        console.log('Elementos na página:', document.querySelectorAll('*').length);
        return;
    }
    
    console.log('Container de resenha encontrado');
    
    if (bookReviews[bookId]) {
        const review = bookReviews[bookId];
        console.log('Resenha encontrada:', review.title);
        
        reviewContainer.innerHTML = `
            <h4>${review.title}</h4>
            <div class="review-content">
                <p>${review.content}</p>
            </div>
        `;
        
        console.log('Resenha carregada no container');
    } else {
        console.log('Nenhuma resenha encontrada para este livro');
        reviewContainer.innerHTML = `
            <div class="no-review">
                <p>Resenha em desenvolvimento. Volte em breve!</p>
            </div>
        `;
    }
}

// Método para carregar resenha crítica
function loadCriticalReview(bookId) {
    const reviewContainer = document.getElementById('critical-review-content');
    
    if (!reviewContainer) {
        console.error('Container de resenha não encontrado');
        return;
    }
    
    if (bookReviews[bookId]) {
        const review = bookReviews[bookId];
        reviewContainer.innerHTML = `
            <h4>${review.title}</h4>
            <div class="review-content">
                <p>${review.content}</p>
            </div>
        `;
    } else {
        reviewContainer.innerHTML = `
            <div class="no-review">
                <p>Resenha em desenvolvimento. Volte em breve!</p>
            </div>
        `;
    }
}

// Método para adicionar resenha via string
function addReviewFromString(bookId, reviewTitle, reviewContent) {
    bookReviews[bookId] = {
        title: reviewTitle,
        content: reviewContent
    };
    // Recarregar a resenha se estiver na página certa
    if (window.currentBookId === bookId) {
        loadCriticalReview(bookId);
    }
}

// Método para carregar resenha de arquivo externo
async function loadReviewFromFile(bookId, filePath) {
    try {
        const response = await fetch(filePath);
        const content = await response.text();
        
        // Assumindo que o arquivo tem título na primeira linha e conteúdo no restante
        const lines = content.split('\n');
        const title = lines[0];
        const reviewContent = lines.slice(1).join('\n');
        
        addReviewFromString(bookId, title, reviewContent);
    } catch (error) {
        console.error('Erro ao carregar resenha do arquivo:', error);
    }
}

// Adicione esta função para carregar a imagem do livro:
function loadBookImage(bookId) {
    const book = booksData.find(b => b.id === bookId);
    const bookImageElement = document.querySelector('.book-image-large');
    
    if (book && bookImageElement) {
        if (book.image && book.image !== 'placeholder') {
            bookImageElement.innerHTML = `<img src="${book.image}" alt="${book.title}" style="width:100%; height:100%; object-fit: cover;">`;
        } else {
            bookImageElement.textContent = 'Imagem não disponível';
        }
    }
}
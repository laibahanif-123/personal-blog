
const allPosts = [
    {
        id: 1,
        title: 'Getting Started with React',
        category: 'Tech',
        image: 'https://placehold.co/400x250/007bff/ffffff?text=React+Basics',
        description: 'A beginner\'s guide to setting up your first React project and understanding the basics of components and props. Learn to build interactive UIs efficiently.',
        date: '2023-10-26'
    },
    {
        id: 2,
        title: '10 Must-Visit Places in Japan',
        category: 'Travel',
        image: 'https://placehold.co/400x250/28a745/ffffff?text=Japan+Travel',
        description: 'Explore the beauty of Japan, from the bustling streets of Tokyo to the serene temples of Kyoto. Discover hidden gems and local cuisine.',
        date: '2023-10-25'
    },
    {
        id: 3,
        title: 'Introduction to Web Accessibility',
        category: 'Tech',
        image: 'https://placehold.co/400x250/6c757d/ffffff?text=Accessibility',
        description: 'Learn why web accessibility is crucial and how to implement basic accessibility features in your web projects. Make the web for everyone.',
        date: '2023-10-17'
    },
    {
        id: 4,
        title: 'Crafting Web Foundations: Your HTML Journey',
        category: 'Tech',
        image: 'https://placehold.co/400x250/6c757d/ffffff?text=HTML+Master',
        description: 'Embark on an exciting journey to master HTML, the backbone of the web! Discover how to structure captivating content and lay the groundwork for stunning websites with ease.',
        date: '2025-8-5'
    },
    {
        id: 5,
        title: 'Introduction to CSS Styling',
        category: 'Tech',
        image: 'https://placehold.co/400x250/ff66cc/ffffff?text=CSS+Basics',
        description: 'Understand how CSS works and how to style your webpages effectively with properties, selectors, and responsive design.',
        date: '2025-08-05'
    },
    {
        id: 6,
        title: 'Getting Started with SQL Queries',
        category: 'Tech',
        image: 'https://placehold.co/400x250/ffcc00/000000?text=SQL+Basics',
        description: 'A guide to basic SQL commands for beginners including SELECT, INSERT, UPDATE, DELETE and filtering data with WHERE.',
        date: '2025-08-05'
    }
];


const postListDiv = document.getElementById('postList');
const categoryFilterDiv = document.getElementById('categoryFilter');
const paginationControlsDiv = document.getElementById('paginationControls');
const searchInput = document.getElementById('searchInput');

let currentCategory = 'All';
let currentPage = 1;
const postsPerPage = 6; 
let searchTerm = '';

/**
 * Renders a single blog post card.
 * @param {Object} post - The post object.
 * @returns {HTMLElement} The created post card element.
 */
function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';

    card.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="post-image" onerror="this.onerror=null;this.src='https://placehold.co/400x250/cccccc/333333?text=Image+Not+Found';">
        <div class="post-content">
            <h3 class="post-title">${post.title}</h3>
            <p class="post-description">${post.description}</p>
            <div class="post-meta">
                <span class="post-category px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">${post.category}</span>
                <span class="post-date text-gray-500 text-xs">${post.date}</span>
            </div>
        </div>
    `;
    return card;
}


function renderPosts() {
    postListDiv.innerHTML = ''; 

    
    let filteredAndSearchedPosts = allPosts;
    if (currentCategory !== 'All') {
        filteredAndSearchedPosts = filteredAndSearchedPosts.filter(post => post.category === currentCategory);
    }

    
    if (searchTerm) {
        filteredAndSearchedPosts = filteredAndSearchedPosts.filter(post =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

   
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToDisplay = filteredAndSearchedPosts.slice(startIndex, endIndex);

    if (postsToDisplay.length === 0) {
        postListDiv.innerHTML = '<p class="text-center text-gray-600 col-span-full">No posts found matching your criteria.</p>';
    } else {
        postsToDisplay.forEach(post => {
            postListDiv.appendChild(createPostCard(post));
        });
    }

    renderPagination(filteredAndSearchedPosts.length);
}


function renderCategoryFilters() {
    
    const categories = ['All', ...new Set(allPosts.map(post => post.category))].sort();
    categoryFilterDiv.innerHTML = ''; 

    categories.forEach(category => {
        const button = document.createElement('button');
        button.textContent = category;
        button.className = `category-button ${currentCategory === category ? 'active' : ''}`;
        button.addEventListener('click', () => {
            currentCategory = category;
            currentPage = 1; 
            renderPosts();
           
            Array.from(categoryFilterDiv.children).forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
        categoryFilterDiv.appendChild(button);
    });
}

/**
 * Renders the pagination controls.
 * @param {number} totalFilteredPosts - The total number of posts after filtering and searching.
 */
function renderPagination(totalFilteredPosts) {
    paginationControlsDiv.innerHTML = ''; 
    const totalPages = Math.ceil(totalFilteredPosts / postsPerPage);

    if (totalPages <= 1) return; 

   
    const prevButton = document.createElement('button');
    prevButton.textContent = 'Previous';
    prevButton.className = 'pagination-button';
    prevButton.disabled = currentPage === 1;
    prevButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderPosts();
        }
    });
    paginationControlsDiv.appendChild(prevButton);

    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        pageButton.className = `pagination-button ${currentPage === i ? 'active' : ''}`;
        pageButton.addEventListener('click', () => {
            currentPage = i;
            renderPosts();
        });
        paginationControlsDiv.appendChild(pageButton);
    }

   
    const nextButton = document.createElement('button');
    nextButton.textContent = 'Next';
    nextButton.className = 'pagination-button';
    nextButton.disabled = currentPage === totalPages;
    nextButton.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderPosts();
        }
    });
    paginationControlsDiv.appendChild(nextButton);
}

searchInput.addEventListener('input', (event) => {
    searchTerm = event.target.value;
    currentPage = 1;
    renderPosts();
});


window.onload = function() {
    renderCategoryFilters();
    renderPosts();
};

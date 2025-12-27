document.addEventListener('DOMContentLoaded', () => {
  const blogGrid = document.getElementById('blogGrid');
  const searchInput = document.getElementById('searchInput');
  const tagFilters = document.getElementById('tagFilters');
  
  // Initialize Storage and Get Data
  Storage.init();
  let allPosts = Storage.getAll();
  let currentCategory = 'all';

  // --- Theme Toggle ---
  const toggle = document.getElementById('themeToggle');
  const body = document.body;
  
  if(localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    toggle.textContent = isLight ? '☀️' : '🌙';
  });

  // --- Authentication Logic ---
  const loginLink = document.getElementById('loginLink');
  const authModal = document.getElementById('authModal');
  const closeModal = document.getElementById('closeModal');
  const authBtn = document.getElementById('authBtn');
  const adminPass = document.getElementById('adminPass');
  const fab = document.getElementById('createPostFab');

  // Check if logged in
  if (localStorage.getItem('authToken') === 'girlie-admin-token') {
    fab.style.display = 'flex';
    loginLink.textContent = 'Dashboard';
    loginLink.href = 'editor.html';
    // Remove event listener if it was "Admin Login"
    loginLink.replaceWith(loginLink.cloneNode(true));
  } else {
    // Show Modal on click
    loginLink.addEventListener('click', (e) => {
      e.preventDefault();
      authModal.classList.add('active');
    });
  }

  closeModal.addEventListener('click', () => {
    authModal.classList.remove('active');
  });

  authBtn.addEventListener('click', () => {
    if (adminPass.value === 'admin' || adminPass.value === 'girlie') {
      localStorage.setItem('authToken', 'girlie-admin-token');
      // Redirect to editor
      window.location.href = 'editor.html';
    } else {
      alert('Incorrect password! Try "admin"');
    }
  });

  // --- Carousel Logic ---
  const carouselTrack = document.getElementById('carouselTrack');
  const featuredPosts = allPosts.slice(0, 3); // Top 3 posts
  
  if (featuredPosts.length > 0 && carouselTrack) {
    featuredPosts.forEach(post => {
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';
      
      // Deterministic gradient (same as grid)
      const gradients = [
        'linear-gradient(45deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
        'linear-gradient(120deg, #a18cd1 0%, #fbc2eb 100%)',
        'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)',
        'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(to top, #fcc5e4 0%, #fda34b 15%, #ff7882 35%, #c8699e 52%, #7046aa 71%, #0c1db8 87%, #020f75 100%)'
      ];
      const bgStyle = gradients[post.id % gradients.length] || gradients[0];
      
      const imagePath = post.image || ImageMapper.getImage(post.category, post.title);
      
      if (imagePath) {
        // Lighter overlay since we have a glass card for text now
        slide.style.background = `linear-gradient(to bottom, rgba(15, 5, 24, 0.1), rgba(15, 5, 24, 0.6)), url('${imagePath}') center/cover no-repeat`;
      } else {
        slide.style.background = bgStyle;
      }

      slide.innerHTML = `
        <div class="slide-content">
          <span class="slide-badge">${post.category || 'Featured'}</span>
          <h2 class="slide-title">${post.title}</h2>
          <a href="post.html?id=${post.id}" class="glass-btn">Read Article</a>
        </div>
      `;
      carouselTrack.appendChild(slide);
    });

    // Slider Controls
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateCarousel();
    });
  }


  // --- Render Posts Grid ---
  function renderPosts(posts) {
    blogGrid.innerHTML = '';
    
    if (posts.length === 0) {
      blogGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">
          <h3>No results found</h3>
          <p>Try searching for "AI" or "Cloud"</p>
        </div>
      `;
      return;
    }

    posts.forEach(post => {
      const card = document.createElement('article');
      card.className = 'blog-card glass-panel';
      
      const wordCount = post.content.split(/\s+/).length;
      const readTime = Math.ceil(wordCount / 200);

      const gradients = [
        'linear-gradient(45deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
        'linear-gradient(120deg, #a18cd1 0%, #fbc2eb 100%)',
        'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)',
        'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(to top, #fcc5e4 0%, #fda34b 15%, #ff7882 35%, #c8699e 52%, #7046aa 71%, #0c1db8 87%, #020f75 100%)'
      ];
      const bgStyle = gradients[post.id % gradients.length] || gradients[0];

      const imagePath = post.image || ImageMapper.getImage(post.category, post.title);
      const fallbackPath = ImageMapper.basePath + ImageMapper.defaultImage;

      card.innerHTML = `
        <div class="card-img">
          <img src="${imagePath}" 
               alt="${post.title}" 
               loading="lazy"
               class="fade-in-image"
               onload="this.classList.add('loaded')"
               onerror="this.onerror=null;this.src='${fallbackPath}'">
        </div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag-badge">${post.category || 'Tech'}</span>
          </div>
          <h3 class="card-title">
            <a href="post.html?id=${post.id}">${post.title}</a>
          </h3>
          <div class="card-meta">
            <span>By ${post.author}</span>
            <span>${readTime} min read</span>
          </div>
        </div>
      `;
      blogGrid.appendChild(card);
    });
  }

  // Filter Logic
  function filterPosts() {
    const query = searchInput.value.toLowerCase();
    
    const filtered = allPosts.filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(query) || 
        post.content.toLowerCase().includes(query) ||
        (post.tags && post.tags.some(t => t.toLowerCase().includes(query)));
      
      const matchesCategory = currentCategory === 'all' || post.category === currentCategory;

      return matchesSearch && matchesCategory;
    });

    renderPosts(filtered);
  }

  // Event Listeners for Categories
  tagFilters.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-pill')) {
      // UI Update
      document.querySelectorAll('.category-pill').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      // Logic Update
      currentCategory = e.target.dataset.category;
      filterPosts();
    }
  });

  searchInput.addEventListener('input', filterPosts);

  // Initial Render
  renderPosts(allPosts);
});

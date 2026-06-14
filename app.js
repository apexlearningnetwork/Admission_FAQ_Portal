/**
 * Core Application Logic for Admission_FAQ_Portal
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  let blogs = [];
  let currentCategory = "All";
  let searchQuery = "";
  let currentView = "home"; // home, view-post, create-post, guide
  let activePostId = null;

  // --- DOM SELECTORS ---
  // Views
  const homeView = document.getElementById("home-view");
  const viewPostView = document.getElementById("view-post-view");
  const createPostView = document.getElementById("create-post-view");
  const guideView = document.getElementById("guide-view");
  const heroBanner = document.getElementById("hero-banner");

  // Navigation & Actions
  const navTabs = document.querySelectorAll(".nav-tab");
  const navLogo = document.getElementById("nav-logo");
  const writeBlogBtn = document.getElementById("write-blog-btn");
  const themeToggle = document.getElementById("theme-toggle");

  // Home view elements
  const searchInput = document.getElementById("search-input");
  const categoryTabsContainer = document.getElementById("category-tabs-container");
  const blogsGrid = document.getElementById("blogs-grid");

  // Post detail view elements
  const activeArticleContainer = document.getElementById("active-article");
  const viewBackBtn = document.getElementById("view-back-btn");

  // Form elements
  const createBlogForm = document.getElementById("create-blog-form");
  const createCancelBtn = document.getElementById("create-cancel-btn");
  const guideStartBtn = document.getElementById("guide-start-btn");

  // --- INITIALIZATION ---
  function init() {
    // 1. Initialize local storage blogs
    const storedBlogs = localStorage.getItem("admission_portal_blogs");
    if (storedBlogs) {
      blogs = JSON.parse(storedBlogs);
    } else {
      // PRELOADED_BLOGS comes from blogs-data.js
      blogs = PRELOADED_BLOGS;
      localStorage.setItem("admission_portal_blogs", JSON.stringify(blogs));
    }

    // 2. Initialize theme preference
    const savedTheme = localStorage.getItem("portal_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    // 3. Render categories and blogs grid
    renderCategories();
    renderBlogs();

    // 4. Attach event listeners
    attachEventListeners();
  }

  // --- HELPERS ---
  function getCategorySymbol(category) {
    switch (category) {
      case "Medical": return "🩺";
      case "Engineering": return "💻";
      case "Current Affairs": return "📰";
      case "General Admissions": return "🎓";
      default: return "💡";
    }
  }

  // --- ROUTING / VIEW SWITCHER ---
  function switchView(viewName, postId = null) {
    currentView = viewName;
    activePostId = postId;

    // Toggle navigation tab active classes
    navTabs.forEach(tab => {
      if (tab.getAttribute("data-target") === viewName) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });

    // Hide all views first
    homeView.style.display = "none";
    viewPostView.style.display = "none";
    createPostView.style.display = "none";
    guideView.style.display = "none";

    // Toggle hero banner (only show on home/list view)
    if (viewName === "home") {
      heroBanner.style.display = "block";
      homeView.style.display = "block";
      // Refilter just in case
      renderBlogs();
    } else {
      heroBanner.style.display = "none";
      if (viewName === "view-post" && postId) {
        viewPostView.style.display = "block";
        renderActiveArticle(postId);
      } else if (viewName === "create-post") {
        createPostView.style.display = "block";
        createBlogForm.reset();
      } else if (viewName === "guide") {
        guideView.style.display = "block";
      }
    }

    // Scroll to top of window on view change
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- RENDER DYNAMICS ---

  // Gather categories and render badges
  function renderCategories() {
    const categoriesSet = new Set(blogs.map(b => b.category));
    const categories = ["All", ...Array.from(categoriesSet)];

    categoryTabsContainer.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `category-tab ${cat === currentCategory ? "active" : ""}`;
      btn.innerText = cat;
      btn.addEventListener("click", () => {
        // Toggle active category
        document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = cat;
        renderBlogs();
      });
      categoryTabsContainer.appendChild(btn);
    });
  }

  // Render blogs list grid based on filters
  function renderBlogs() {
    blogsGrid.innerHTML = "";

    // Apply Search and Category filter
    const filteredBlogs = blogs.filter(blog => {
      const matchesCategory = currentCategory === "All" || blog.category === currentCategory;
      
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        blog.title.toLowerCase().includes(query) || 
        blog.excerpt.toLowerCase().includes(query) || 
        blog.content.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        blog.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (filteredBlogs.length === 0) {
      blogsGrid.innerHTML = `
        <div class="no-results">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3>No matching articles found</h3>
          <p>Try refining your search terms or selecting another category.</p>
        </div>
      `;
      return;
    }

    // Sort by most recent blogs (since user posts append, we show them first)
    // We reverse or render in order. Let's show most recent user blogs at the top.
    const displayBlogs = [...filteredBlogs].reverse();

    displayBlogs.forEach(blog => {
      const card = document.createElement("div");
      card.className = "blog-card";
      
      const symbol = blog.symbol || getCategorySymbol(blog.category);

      card.innerHTML = `
        <div class="card-banner">
          <span class="card-category-badge">${blog.category}</span>
          <span class="banner-symbol">${symbol}</span>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ${blog.date}
            </span>
            <span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              ${blog.readTime}
            </span>
          </div>
          <h2 class="card-title">${blog.title}</h2>
          <p class="card-excerpt">${blog.excerpt}</p>
          <div class="card-footer">
            <span class="card-author">By ${blog.author}</span>
            <a href="#" class="card-read-more" data-id="${blog.id}">
              Read More
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      `;

      // Event listener for reading details
      card.querySelector(".card-read-more").addEventListener("click", (e) => {
        e.preventDefault();
        switchView("view-post", blog.id);
      });

      blogsGrid.appendChild(card);
    });
  }

  // Render active article details
  function renderActiveArticle(postId) {
    const blogIndex = blogs.findIndex(b => b.id === postId);
    if (blogIndex === -1) {
      activeArticleContainer.innerHTML = "<p>Post not found.</p>";
      return;
    }
    const blog = blogs[blogIndex];
    const symbol = blog.symbol || getCategorySymbol(blog.category);

    activeArticleContainer.innerHTML = `
      <div class="article-header-banner">
        <span class="banner-symbol">${symbol}</span>
      </div>
      <div class="article-wrapper">
        <span class="article-category">${blog.category}</span>
        <h1 class="article-title">${blog.title}</h1>
        
        <div class="article-meta-row">
          <div class="article-meta-left">
            <span>By <strong>${blog.author}</strong></span>
            <span>&bull;</span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ${blog.date}
            </span>
            <span>&bull;</span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              ${blog.readTime}
            </span>
          </div>
          
          <div class="article-actions">
            <button class="like-btn" id="article-like-btn">
              <svg viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Liked (<span id="likes-count">${blog.likes || 0}</span>)
            </button>
          </div>
        </div>

        <div class="article-content">
          ${blog.content}
        </div>

        <!-- Comments Section -->
        <div class="comments-section">
          <h3>Comments (<span id="comments-count">${blog.comments ? blog.comments.length : 0}</span>)</h3>
          
          <form class="comment-form" id="submit-comment-form">
            <div class="comment-form-grid">
              <input type="text" id="comment-author" class="comment-input" placeholder="Your Name" required>
              <textarea id="comment-text" class="comment-input" placeholder="Join the discussion... Share your query or feedback" required></textarea>
            </div>
            <button type="submit" class="comment-submit-btn">Post Comment</button>
          </form>

          <div class="comments-list" id="comments-list">
            <!-- Dynamically populated comments -->
          </div>
        </div>
      </div>
    `;

    // Render comments list
    renderComments(blog);

    // Event listener for Comment Submission
    const commentForm = document.getElementById("submit-comment-form");
    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const authorInput = document.getElementById("comment-author");
      const textInput = document.getElementById("comment-text");
      
      const newComment = {
        author: authorInput.value.trim(),
        text: textInput.value.trim(),
        date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })
      };

      if (!blog.comments) {
        blog.comments = [];
      }
      blog.comments.push(newComment);

      // Save to localStorage
      blogs[blogIndex] = blog;
      localStorage.setItem("admission_portal_blogs", JSON.stringify(blogs));

      // Clear form and re-render comments list
      authorInput.value = "";
      textInput.value = "";
      renderComments(blog);
      document.getElementById("comments-count").innerText = blog.comments.length;
    });

    // Event listener for Like button
    const likeBtn = document.getElementById("article-like-btn");
    likeBtn.addEventListener("click", () => {
      blog.likes = (blog.likes || 0) + 1;
      blogs[blogIndex] = blog;
      localStorage.setItem("admission_portal_blogs", JSON.stringify(blogs));
      document.getElementById("likes-count").innerText = blog.likes;
    });
  }

  // Comments rendering helper
  function renderComments(blog) {
    const list = document.getElementById("comments-list");
    list.innerHTML = "";
    
    if (!blog.comments || blog.comments.length === 0) {
      list.innerHTML = "<p style='color: var(--text-muted); font-style: italic;'>No comments yet. Be the first to comment!</p>";
      return;
    }

    blog.comments.forEach(comment => {
      const item = document.createElement("div");
      item.className = "comment-item";
      item.innerHTML = `
        <div class="comment-meta">
          <span class="comment-author">${comment.author}</span>
          <span class="comment-date">${comment.date}</span>
        </div>
        <p class="comment-text">${comment.text}</p>
      `;
      list.appendChild(item);
    });
  }

  // --- EVENT LISTENERS ---
  function attachEventListeners() {
    
    // View switches via nav-tabs
    navTabs.forEach(tab => {
      tab.addEventListener("click", (e) => {
        e.preventDefault();
        const target = tab.getAttribute("data-target");
        switchView(target);
      });
    });

    // Logo click resets filters and goes home
    navLogo.addEventListener("click", (e) => {
      e.preventDefault();
      currentCategory = "All";
      searchQuery = "";
      searchInput.value = "";
      // Refresh active class in category tabs
      document.querySelectorAll(".category-tab").forEach(tab => {
        if (tab.innerText === "All") tab.classList.add("active");
        else tab.classList.remove("active");
      });
      switchView("home");
    });

    // Write a blog button click
    writeBlogBtn.addEventListener("click", () => {
      switchView("create-post");
    });

    // Cancel blog post creation
    createCancelBtn.addEventListener("click", () => {
      switchView("home");
    });

    // Guide page button
    guideStartBtn.addEventListener("click", () => {
      switchView("create-post");
    });

    // Back button in post viewing page
    viewBackBtn.addEventListener("click", () => {
      switchView("home");
    });

    // Search bar input filter
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderBlogs();
    });

    // Form submission for writing new blog
    createBlogForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("post-title").value.trim();
      const category = document.getElementById("post-category").value;
      const author = document.getElementById("post-author").value.trim();
      const symbol = document.getElementById("post-symbol").value;
      const excerpt = document.getElementById("post-excerpt").value.trim();
      const contentRaw = document.getElementById("post-content").value;

      // Safe HTML structure formatting replacement
      // Simple parse to wrap returns with paragraphs if they forgot
      let content = contentRaw.trim();
      if (!content.startsWith("<p") && !content.startsWith("<h")) {
        content = content
          .split("\n\n")
          .map(para => `<p>${para.replace(/\n/g, "<br>")}</p>`)
          .join("");
      }

      // Calculate read time
      const wordCount = contentRaw.trim().split(/\s+/).length;
      const readMinutes = Math.max(1, Math.ceil(wordCount / 200));
      const readTime = `${readMinutes} min read`;

      // Create new blog object
      const newBlog = {
        id: `user-blog-${Date.now()}`,
        title: title,
        category: category,
        date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
        readTime: readTime,
        author: author,
        likes: 0,
        comments: [],
        excerpt: excerpt,
        content: content,
        symbol: symbol
      };

      // Add to array and update localstorage
      blogs.push(newBlog);
      localStorage.setItem("admission_portal_blogs", JSON.stringify(blogs));

      // Render grids and categories list dynamically (a new user category could have been used, though select options restrict it)
      renderCategories();
      
      // Reset form and route home
      createBlogForm.reset();
      switchView("home");
    });

    // Dark/Light theme toggler
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("portal_theme", newTheme);
    });
  }

  // RUN MAIN ROUTINE
  init();
});

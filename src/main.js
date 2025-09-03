import './style.css'

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "My Breast Cancer Diagnosis: Starting a New Chapter",
    excerpt: "When I received my breast cancer diagnosis, I never imagined it would also be the beginning of my coding journey. This is how it all started.",
    date: "2024-08-15",
    tags: ["personal", "health", "new-beginnings"],
    content: `
      <p>Life has a way of surprising us when we least expect it. Three months ago, I received news that would change everything: a breast cancer diagnosis. While the initial shock was overwhelming, I found myself making an unexpected decision that would define this journey.</p>
      
      <p>During my first week of treatment planning, I decided to learn how to code. It might sound strange, but I needed something constructive to focus on—something that would grow my mind while my body went through treatment.</p>
      
      <p>I started with the basics: HTML, CSS, and JavaScript. Each small victory in code felt like a win against everything else happening in my life. Today, I'm building this very blog as a testament to that journey.</p>
      
      <p>This space will document both sides of my story: navigating breast cancer and discovering the world of programming. If you're facing similar challenges or just beginning your own coding journey, I hope my experiences help you along the way.</p>
    `
  },
  {
    id: 2,
    title: "Learning HTML & CSS: Building My Foundation",
    excerpt: "From never writing a line of code to creating my first webpage. Here's what I learned in my first month of HTML and CSS.",
    date: "2024-09-01",
    tags: ["coding", "html", "css", "learning"],
    content: `
      <p>My first month diving into HTML and CSS has been both challenging and incredibly rewarding. I started with the absolute basics—what is a tag, how do elements work, and why does my CSS sometimes not do what I expect?</p>
      
      <p>The learning curve felt steep at first. Coming from a non-technical background, concepts like the box model, flexbox, and responsive design seemed like foreign languages. But with each tutorial completed and every small project finished, the pieces began clicking into place.</p>
      
      <h3>Key Breakthroughs</h3>
      <ul>
        <li><strong>Understanding the Box Model:</strong> This was my "aha!" moment. Once I grasped padding, margin, and border relationships, layout suddenly made sense.</li>
        <li><strong>Flexbox Magic:</strong> After struggling with floats and positioning, discovering flexbox felt like finding a superpower.</li>
        <li><strong>Responsive Design:</strong> Learning that websites need to work on all screen sizes opened my eyes to the complexity and beauty of modern web development.</li>
      </ul>
      
      <p>Between chemotherapy sessions, I found coding to be meditative. There's something therapeutic about the logical problem-solving that programming requires. It gives my mind a different kind of challenge to focus on.</p>
    `
  },
  {
    id: 3,
    title: "Discovering Claude Code: AI-Powered Development",
    excerpt: "How Claude Code transformed my learning experience and helped me build projects I never thought possible as a beginner.",
    date: "2024-09-03",
    tags: ["claude-code", "ai", "tools", "productivity"],
    content: `
      <p>Three weeks into my coding journey, I discovered Claude Code, and it completely changed how I approach learning and building projects. As someone new to programming, having an AI pair programming partner has been invaluable.</p>
      
      <p>Claude Code doesn't just write code for me—it explains concepts, helps debug issues, and guides me through best practices. It's like having a patient mentor available 24/7, which is perfect for someone learning around a medical treatment schedule.</p>
      
      <h3>How Claude Code Helps My Learning</h3>
      <ul>
        <li><strong>Real-time Explanations:</strong> When I don't understand why something works, Claude breaks it down into digestible pieces.</li>
        <li><strong>Code Review:</strong> It helps me identify improvements and learn better coding practices.</li>
        <li><strong>Project Guidance:</strong> From simple static pages to this blog, Claude helps me structure projects properly.</li>
        <li><strong>Debugging Support:</strong> When things break (and they do!), Claude helps me understand what went wrong and how to fix it.</li>
      </ul>
      
      <p>This very blog was built with Claude Code's assistance. While I wrote the content and made the design decisions, Claude helped with the technical implementation, ensuring the code is clean and follows best practices.</p>
      
      <p>Learning to code while dealing with health challenges requires tools that adapt to my energy levels and schedule. Claude Code provides that flexibility, making it possible to continue learning even on difficult days.</p>
    `
  }
];

let currentView = 'home';
let currentPost = null;

function renderHeader() {
  return `
    <header class="blog-header">
      <div class="header-content">
        <h1 class="blog-title" onclick="showHome()">My Journey</h1>
        <p class="blog-subtitle">Breast Cancer, Code & Everything In Between</p>
        <nav class="blog-nav">
          <a href="#" onclick="showHome()" class="${currentView === 'home' ? 'active' : ''}">Home</a>
          <a href="#" onclick="showAbout()" class="${currentView === 'about' ? 'active' : ''}">About</a>
          <a href="#" onclick="showPosts()" class="${currentView === 'posts' ? 'active' : ''}">All Posts</a>
        </nav>
      </div>
    </header>
  `;
}

function renderPostCard(post) {
  return `
    <article class="post-card" onclick="showPost(${post.id})">
      <div class="post-meta">
        <time>${new Date(post.date).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</time>
        <div class="post-tags">
          ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
      <h2 class="post-title">${post.title}</h2>
      <p class="post-excerpt">${post.excerpt}</p>
      <div class="read-more">Read more →</div>
    </article>
  `;
}

function renderFullPost(post) {
  return `
    <article class="full-post">
      <header class="post-header">
        <button class="back-btn" onclick="showHome()">← Back to all posts</button>
        <div class="post-meta">
          <time>${new Date(post.date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</time>
          <div class="post-tags">
            ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
        <h1 class="post-title">${post.title}</h1>
      </header>
      <div class="post-content">
        ${post.content}
      </div>
    </article>
  `;
}

function renderHome() {
  const recentPosts = blogPosts.slice(0, 3);
  return `
    <main class="main-content">
      <section class="hero">
        <h2>Welcome to my journey</h2>
        <p>Documenting my experience with breast cancer treatment while learning to code. This blog is about resilience, growth, and finding purpose in unexpected places.</p>
      </section>
      
      <section class="recent-posts">
        <h3>Recent Posts</h3>
        <div class="posts-grid">
          ${recentPosts.map(post => renderPostCard(post)).join('')}
        </div>
      </section>
    </main>
  `;
}

function renderAllPosts() {
  return `
    <main class="main-content">
      <section class="all-posts">
        <h2>All Posts</h2>
        <div class="posts-grid">
          ${blogPosts.map(post => renderPostCard(post)).join('')}
        </div>
      </section>
    </main>
  `;
}

function renderAbout() {
  return `
    <main class="main-content">
      <article class="about-page">
        <h2>About This Journey</h2>
        <div class="about-content">
          <p>Hi there! I'm documenting two parallel journeys that started at the same time: my breast cancer treatment and learning to code from scratch.</p>
          
          <p>When I received my diagnosis, I decided I needed something positive and constructive to focus on during treatment. That's when I started learning HTML, CSS, JavaScript, and discovered tools like Claude Code that make programming accessible to beginners.</p>
          
          <h3>What You'll Find Here</h3>
          <ul>
            <li><strong>Health Updates:</strong> Honest reflections about navigating breast cancer treatment</li>
            <li><strong>Coding Progress:</strong> My journey from complete beginner to building actual projects</li>
            <li><strong>Tool Reviews:</strong> Sharing resources that help with learning, especially Claude Code</li>
            <li><strong>Personal Insights:</strong> How these two challenges intersect and influence each other</li>
          </ul>
          
          <h3>Why Share This?</h3>
          <p>If you're facing health challenges, starting a coding journey later in life, or just need some inspiration that growth is possible during difficult times, I hope my story helps.</p>
          
          <p>This blog itself is a testament to what's possible. Built from scratch using HTML, CSS, and JavaScript—with help from Claude Code—by someone who'd never written a line of code before this year.</p>
        </div>
      </article>
    </main>
  `;
}

function showHome() {
  currentView = 'home';
  currentPost = null;
  render();
}

function showPosts() {
  currentView = 'posts';
  currentPost = null;
  render();
}

function showAbout() {
  currentView = 'about';
  currentPost = null;
  render();
}

function showPost(postId) {
  currentPost = blogPosts.find(post => post.id === postId);
  currentView = 'post';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  const app = document.querySelector('#app');
  let content = renderHeader();
  
  if (currentView === 'post' && currentPost) {
    content += renderFullPost(currentPost);
  } else if (currentView === 'posts') {
    content += renderAllPosts();
  } else if (currentView === 'about') {
    content += renderAbout();
  } else {
    content += renderHome();
  }
  
  app.innerHTML = content;
}

// Make functions globally available
window.showHome = showHome;
window.showPosts = showPosts;
window.showAbout = showAbout;
window.showPost = showPost;

// Initial render
render();

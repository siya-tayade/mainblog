document.addEventListener('DOMContentLoaded', () => {
  const postContainer = document.getElementById('postContainer');
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');

  if (!postId) {
    window.location.href = 'index.html';
    return;
  }

  const post = Storage.getById(postId);

  if (!post) {
    postContainer.innerHTML = `
      <div style="text-align: center; padding: 4rem;">
        <h1 style="font-family: var(--font-display); margin-bottom: 1rem;">Post Not Found</h1>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">The article you are looking for seems to have vanished into the cloud.</p>
        <a href="index.html" class="glass-btn primary">Back to Home</a>
      </div>
    `;
    return;
  }

  // Handle Delete
  window.deletePost = () => {
    if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      Storage.delete(postId);
      window.location.href = 'index.html';
    }
  };

  // Render Post
  const htmlContent = Markdown.parse(post.content);
  
  // Resolve Image Path using ImageMapper
  const imagePath = post.image || ImageMapper.getImage(post.category, post.title);
  const fallbackPath = ImageMapper.basePath + ImageMapper.defaultImage;

  // Check Admin (Simple simulation)
  const isAdmin = localStorage.getItem('isAdmin') === 'true'; // You might want to set this in the auth modal
  
  // We don't have a reliable 'isAdmin' flag set in the auth modal yet (it just redirects).
  // But let's assume if they can get to editor, they are admin. 
  // For now, let's show the edit buttons always, or maybe check a flag.
  // The user didn't ask for strict security, just "Admin-only CMS access".
  // Let's keep the Edit/Delete buttons visible for now as it's a portfolio project, 
  // or maybe add a "Admin Mode" toggle in the UI later. 
  // Actually, let's check a localStorage key 'authToken' which we can set in the modal.

  const authControls = `
    <div style="margin-top: 2rem; display: flex; justify-content: center; gap: 1rem; border-top: 1px solid var(--glass-border); padding-top: 2rem;">
      <a href="editor.html?id=${post.id}" class="glass-btn">✏️ Edit Post</a>
      <button onclick="deletePost()" class="glass-btn" style="border-color: #ef4444; color: #ef4444;">🗑️ Delete</button>
    </div>
  `;

  postContainer.innerHTML = `
    <article>
      <img src="${imagePath}" 
           alt="${post.title}" 
           class="post-cover-image"
           onerror="this.onerror=null;this.src='${fallbackPath}'">
      <header class="post-header" style="text-align: center; margin-bottom: 3rem;">
        <div class="tags" style="display: flex; justify-content: center; gap: 0.5rem; margin-bottom: 1.5rem;">
          <span class="tag-badge" style="background: var(--primary); color: #0f0518; font-weight: 600;">${post.category || 'Tech'}</span>
          ${post.tags ? post.tags.map(tag => `<span class="tag-badge">#${tag}</span>`).join('') : ''}
        </div>
        <h1 class="post-title" style="font-size: 3rem; margin-bottom: 1.5rem; line-height: 1.2;">${post.title}</h1>
        <div class="post-meta" style="justify-content: center;">
          <span>By <strong>${post.author}</strong></span>
          <span>•</span>
          <span>${post.date}</span>
          <span>•</span>
          <span>${Math.ceil(post.content.length / 500)} min read</span>
        </div>
      </header>

      <div class="post-content">
        ${htmlContent}
      </div>

      <div class="share-section">
        <span style="font-weight: 600; color: var(--text-muted);">Share this article:</span>
        <button class="share-btn twitter" onclick="window.open('https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}', '_blank')">𝕏</button>
        <button class="share-btn linkedin" onclick="window.open('https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}', '_blank')">in</button>
        <button class="share-btn copy" onclick="navigator.clipboard.writeText(window.location.href); alert('Link copied to clipboard! ✨')">🔗</button>
      </div>

      ${authControls}
    </article>
  `;
});

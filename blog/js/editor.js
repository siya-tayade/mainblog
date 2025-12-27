document.addEventListener('DOMContentLoaded', () => {
  // Simple Auth Check
  if (localStorage.getItem('authToken') !== 'girlie-admin-token') {
    alert('Access Denied: Admins Only 💅');
    window.location.href = 'index.html';
    return;
  }

  const form = document.getElementById('postForm');
  const titleInput = document.getElementById('title');
  const authorInput = document.getElementById('author');
  const tagsInput = document.getElementById('tags');
  const categoryInput = document.getElementById('category');
  const contentInput = document.getElementById('content');
  const preview = document.getElementById('preview');
  const saveBtn = document.getElementById('saveBtn');
  const pageTitle = document.getElementById('pageTitle');

  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');

  // Initialize Storage
  Storage.init();

  // Load Post if Editing
  if (postId) {
    const post = Storage.getById(postId);
    if (post) {
      pageTitle.textContent = 'Edit Post';
      titleInput.value = post.title;
      authorInput.value = post.author;
      tagsInput.value = post.tags ? post.tags.join(', ') : '';
      categoryInput.value = post.category || '';
      imageInput.value = post.image || '';
      contentInput.value = post.content;
      saveBtn.textContent = 'Update Post';
      updatePreview();
    } else {
      alert('Post not found');
      window.location.href = 'index.html';
    }
  }

  // Live Preview
  function updatePreview() {
    const markdown = contentInput.value;
    preview.innerHTML = Markdown.parse(markdown);
  }

  contentInput.addEventListener('input', updatePreview);

  // Save Logic
  saveBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const newPost = {
      id: postId || null, 
      title: titleInput.value,
      author: authorInput.value,
      tags: tagsInput.value.split(',').map(t => t.trim()).filter(t => t),
      category: categoryInput.value,
      content: contentInput.value
    };

    if (postId) {
      const original = Storage.getById(postId);
      newPost.date = original.date;
    }

    Storage.save(newPost);
    
    // Show success feedback
    saveBtn.textContent = 'Published! ✨';
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  });
});

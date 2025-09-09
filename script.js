// functionality for side drawer menu

function toggleMenu() {
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('overlay');
  drawer.classList.toggle('show');
  overlay.classList.toggle('show');
}

function closeMenu() {
  document.getElementById('drawer').classList.remove('show');
  document.getElementById('overlay').classList.remove('show');
}
// functionality for comment section
function addComment(event, form) {
  event.preventDefault(); // prevent page reload

  const name = form.name.value.trim();
  const message = form.message.value.trim();
  if (!name || !message) return;

  const commentsList = form.parentElement.querySelector('.comments-list');

  // Create comment element
  const commentItem = document.createElement('div');
  commentItem.classList.add('comment-item');
  commentItem.innerHTML = `<strong>${name}</strong><p>${message}</p>`;

  // Add comment to list
  commentsList.appendChild(commentItem);

  // Reset form
  form.reset();
}

// filterin blog using search bar
const searchInput = document.getElementById('searchInput');
const posts = document.querySelectorAll('.blog-post');
const noPostsMessage = document.getElementById('noPostsMessage');

searchInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  let found = false;

  posts.forEach(post => {
    const title = post.querySelector('h2').textContent.toLowerCase();
    const content = post.querySelector('.content').textContent.toLowerCase();

    if (title.includes(query) || content.includes(query)) {
      post.style.display = 'block';
      found = true;
    } else {
      post.style.display = 'none';
    }
  });

  // Show message if no post found
  noPostsMessage.style.display = found ? 'none' : 'block';
});




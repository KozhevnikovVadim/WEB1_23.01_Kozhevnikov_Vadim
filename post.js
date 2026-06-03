function getPostIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function fetchPost(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const post = await response.json();
        return post;
    } catch (error) {
        console.error('Ошибка при загрузке поста:', error);
        throw error;
    }
}

async function fetchComments(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
        
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const comments = await response.json();
        return comments;
    } catch (error) {
        console.error('Ошибка при загрузке комментариев:', error);
        throw error;
    }
}

function displayPost(post) {
    return `
        <div class="post-content">
            <h1>${escapeHtml(post.title)}</h1>
            <div class="post-body">
                <p><strong>User ID:</strong> ${post.userId}</p>
                <p>${escapeHtml(post.body)}</p>
            </div>
        </div>
    `;
}

function displayComments(comments) {
    if (!comments || comments.length === 0) {
        return '<div class="comments-section"><p>Нет комментариев</p></div>';
    }
    
    let commentsHtml = '<div class="comments-section"><h2>Комментарии</h2>';
    
    comments.forEach(comment => {
        commentsHtml += `
            <div class="comment">
                <div class="comment-name">${escapeHtml(comment.name)}</div>
                <div class="comment-email">${escapeHtml(comment.email)}</div>
                <div class="comment-body">${escapeHtml(comment.body)}</div>
            </div>
        `;
    });
    
    commentsHtml += '</div>';
    return commentsHtml;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showError(message) {
    const container = document.getElementById('post-detail');
    if (container) {
        container.innerHTML = `
            <div class="error">
                <strong>Ошибка</strong> ${escapeHtml(message)}
                <br><br>
                <a href="/catalog.html">Вернуться к списку постов</a>
                <br><br>
                <button onclick="location.reload()">Попробовать снова</button>
            </div>
        `;
    }
}

function showLoading() {
    const container = document.getElementById('post-detail');
    if (container) {
        container.innerHTML = '<div class="loading">Загрузка</div>';
    }
}

async function initPostPage() {
    try {
        showLoading();
        
        const postId = getPostIdFromUrl();
        
        if (!postId) {
            throw new Error('ID поста не указан в URL');
        }
        
        const [post, comments] = await Promise.all([
            fetchPost(postId),
            fetchComments(postId)
        ]);
        
        const container = document.getElementById('post-detail');
        if (container) {
            container.innerHTML = displayPost(post) + displayComments(comments);
        }
        
    } catch (error) {
        showError(error.message);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPostPage);
} else {
    initPostPage();
}
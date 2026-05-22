const blogform = document.getElementById('blogform');
const bloglist = document.getElementById('bloglist');

// fetching data
async function fetchBlogs() {
    try {
        const response = await fetch('/api/blogs');
        const blogs = await response.json(); 

        bloglist.innerHTML = '';

        blogs.forEach(blog => {
            const card = document.createElement('div');
            card.className = 'blog-card';
            card.innerHTML = `
            <img src="/images/p4.jpg" alt="images">
            <span class="badge">${blog.category}</span>
            <h3>${blog.title}</h3>
            <p class="author">by ${blog.author}</p>
          <p>${blog.description?.substring() || "No description"}</p>

            <div class="card-btn">
            <a href="/edit/${blog._id}"><button class="edit-btn"><b>EDIT</b></button></a>
            <button class = 'delete-btn' onclick="delete_blog('${blog._id}')"><b>Delete Blog</b></button>
            </div>
            `;
            bloglist.appendChild(card); 
        });
    } catch (error) {
        console.error("error", error);
    }
}
// Form submission
blogform.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        author: document.getElementById('author').value,
        title: document.getElementById('title').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,

    };

    try {
        const response = await fetch('/api/blogs', {
            method : 'POST',
            headers : {'Content-Type':'application/json'},
            body : JSON.stringify(data)
        });
        if(response.ok) {
            blogform.reset();
            fetchBlogs(); 
        } else {
            alert("could not save blog.");
        }
    } catch (error) {
        console.error("Error", error);
    }
});

async function delete_blog(id) {
    if (confirm("Are you sure you want to delete this blog?")) {
        try {
            const response = await fetch(`/api/blogs/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                fetchBlogs(); 
            } else {
                alert("Error deleting blog.");
            }
        } catch (error) {
            console.error("Delete error:", error);
        }
    }
};


fetchBlogs();

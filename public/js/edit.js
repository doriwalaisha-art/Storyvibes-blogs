const editForm = document.getElementById('editBlogForm');

editForm.addEventListener('submit', async (e) => {
    e.preventDefault();


    //const blogId = document.getElementById('blogId').value;

    const blogId = window.location.pathname.split('/').pop();

    const data = {
        author: document.getElementById('author').value,
        title: document.getElementById('title').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
    };

    try {
        const response = await fetch(`/api/blogs/${blogId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Blog updated successfully!");
            window.location.href = '/'; 
        } else {
            alert("Update failed.");
        }
    } catch (error) {
        console.error("Error:", error);
    }
});
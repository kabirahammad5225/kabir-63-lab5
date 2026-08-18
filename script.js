fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => {

        const postsContainer = document.getElementById("posts");

        data.forEach(post => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${post.userId}</td>
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.body}</td>
            `;

            postsContainer.appendChild(row);
        });
    });


fetch("https://jsonplaceholder.typicode.com/comments")
    .then(response => response.json())
    .then(data => {

        const commentsContainer = document.getElementById("comments");

        data.forEach(comment => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${comment.postId}</td>
                <td>${comment.id}</td>
                <td>${comment.name}</td>
                <td>${comment.email}</td>
                <td>${comment.body}</td>
            `;

            commentsContainer.appendChild(row);
        });
    });
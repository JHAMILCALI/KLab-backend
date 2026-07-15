const postsList = document.querySelector("#postsList");

function createPostElement(post) {
  const article = document.createElement("article");
  article.className = "post";

  const title = document.createElement("h2");
  title.textContent = post.name;

  const message = document.createElement("p");
  message.textContent = post.message;

  article.append(title, message);
  return article;
}

async function loadPosts() {
  try {
    const response = await fetch("/api/posts");
    const posts = await response.json();

    postsList.innerHTML = "";

    if (!posts.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Todavia no hay publicaciones.";
      postsList.append(empty);
      return;
    }

    posts.forEach((post) => {
      postsList.append(createPostElement(post));
    });
  } catch (error) {
    postsList.innerHTML = "";
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No se pudieron cargar las publicaciones.";
    postsList.append(empty);
  }
}

loadPosts();

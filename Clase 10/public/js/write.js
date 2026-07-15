const form = document.querySelector("#postForm");
const formMessage = document.querySelector("#formMessage");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.classList.remove("error");

  const formData = new FormData(form);
  const post = {
    name: formData.get("name"),
    message: formData.get("message"),
  };

  try {
    const response = await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "No se pudo publicar.");
    }

    form.reset();
    formMessage.textContent = "Publicacion guardada correctamente.";
  } catch (error) {
    formMessage.textContent = error.message;
    formMessage.classList.add("error");
  }
});

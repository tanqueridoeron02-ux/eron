loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    document.getElementById("auth-message").textContent =
      error.message;
    return;
  }

  document.getElementById("app").hidden = false;
  document.getElementById("login").hidden = true;
});

<script lang="ts">
    let email = $state("");
    let password = $state("");
    let error = $state("");
  
    function loginHandler(event: SubmitEvent) {
      event.preventDefault();
  
      if (!email.includes("@")) {
        error = "Please enter a valid email.";
        return;
      }
  
      if (password.length < 6) {
        error = "Password needs to be at least 6 characters.";
        return;
      }
  
      error = "";
      console.log("Login clicked:", { email, password });
    }
  </script>
  
  <form onsubmit={loginHandler} class="login-form">
    <h2>Log In</h2>
  
    <label for="email">Email</label>
    <input id="email" type="email" bind:value={email} />
  
    <label for="password">Password</label>
    <input id="password" type="password" bind:value={password} />
  
    <button type="submit">Log In</button>
  
    {#if error}
      <p class="error">{error}</p>
    {/if}
  </form>
  
  <style>
    .login-form {
      max-width: 350px;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 10px;
      margin-bottom: 2rem;
    }
  
    label {
      display: block;
      margin-top: 0.75rem;
    }
  
    input {
      width: 100%;
      padding: 0.5rem;
      margin-top: 0.25rem;
    }
  
    button {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
  
    .error {
      color: red;
      margin-top: 0.75rem;
    }
  </style>
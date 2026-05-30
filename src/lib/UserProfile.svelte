<script lang="ts">
    import InlineField from "./InlineField.svelte";
    import { useInlineEdit } from "./useInlineEdit.svelte";
  
    const user = {
      name: "Jane Doe",
      email: "jane@example.com",
      bio: "Frontend developer who loves Svelte."
    };
  
    async function saveProfile(updated: typeof user) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      Object.assign(user, updated);
      console.log("Profile saved:", user);
    }
  
    const edit = useInlineEdit(user, saveProfile);
  </script>
  
  <section class="profile">
    <h2>User Profile</h2>
  
    <InlineField label="Name" bind:value={edit.draft.name} />
    <InlineField label="Email" type="email" bind:value={edit.draft.email} />
    <InlineField label="Bio" type="textarea" bind:value={edit.draft.bio} />
  
    {#if edit.isDirty()}
      <div class="actions">
        <button onclick={edit.save}>Save</button>
        <button onclick={edit.cancel}>Cancel</button>
      </div>
    {/if}
  </section>
  
  <style>
    .profile {
      max-width: 500px;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 10px;
    }
  
    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }
  
    button {
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
  </style>
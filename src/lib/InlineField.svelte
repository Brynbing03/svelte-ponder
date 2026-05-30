<script lang="ts">
    let {
      label,
      value = $bindable(),
      type = "text"
    } = $props<{
      label: string;
      value: string;
      type?: "text" | "email" | "textarea";
    }>();
  
    let isEditing = $state(false);
    let originalValue = "";
    let buttonRef: HTMLButtonElement | undefined;  
    function startEdit() {
      originalValue = value;
      isEditing = true;
    }
  
    function commitEdit() {
      isEditing = false;
      setTimeout(() => buttonRef?.focus());
    }
  
    function cancelEdit() {
      value = originalValue;
      isEditing = false;
      setTimeout(() => buttonRef?.focus());
    }
  
    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        cancelEdit();
      }
  
      if (event.key === "Enter" && type !== "textarea") {
        event.preventDefault();
        commitEdit();
      }
    }
  </script>
  
  <div class="field">
    <div class="label">{label}</div>
  
    {#if isEditing}
      {#if type === "textarea"}
        <textarea
          bind:value
          aria-label={label}
          autofocus
          onblur={commitEdit}
          onkeydown={handleKeydown}
        ></textarea>
      {:else}
        <input
          {type}
          bind:value
          aria-label={label}
          autofocus
          onblur={commitEdit}
          onkeydown={handleKeydown}
        />
      {/if}
    {:else}
      <button
        class="value"
        bind:this={buttonRef}
        aria-label={`Edit ${label}`}
        onclick={startEdit}
      >
        {value}
      </button>
    {/if}
  </div>
  
  <style>
    .field {
      margin-bottom: 1rem;
    }
  
    .label {
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 0.25rem;
    }
  
    .value {
      background: #f7f7f7;
      border: 1px solid transparent;
      border-radius: 6px;
      padding: 0.4rem 0.6rem;
      cursor: pointer;
      text-align: left;
      width: 100%;
    }
  
    .value:hover,
    .value:focus {
      border-color: #aaa;
      background: #eee;
    }
  
    input,
    textarea {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #aaa;
      border-radius: 6px;
    }
  
    textarea {
      min-height: 90px;
    }
  </style>
export function useInlineEdit<T extends Record<string, any>>(
    initial: T,
    onSave: (value: T) => Promise<void> | void
  ) {
    let draft = $state({ ...initial });
    let original = $state({ ...initial });
  
    const isDirty = $derived(
      () => JSON.stringify(draft) !== JSON.stringify(original)
    );
  
    async function save() {
      await onSave({ ...draft });
      original = { ...draft };
    }
  
    function cancel() {
      Object.assign(draft, original);
    }
  
    function reset(newValue: T) {
      Object.assign(draft, newValue);
      original = { ...newValue };
    }
  
    return {
      draft,
      isDirty,
      save,
      cancel,
      reset
    };
  }
"use client"

import { addPost } from "@/lib/action";
import styles from "./adminPostForm.module.css";
import { startTransition, useActionState, useRef } from "react";

const AdminPostForm = ({userId}) => {
  const formRef = useRef(null);
  const [state, formAction] = useActionState(async (prevState, formData) => {
    const result = await addPost(prevState, formData);
    if (!result?.error) formRef.current?.reset();
    return result;
  }, undefined);
  
  // React 19 empties a form after its action; this keeps the typed text after an error
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} className={styles.container}>
      <h1>Add New Post</h1>
      <input type="hidden" name="userId" value={userId} />
      <input type="text" name="title" placeholder="Title" />
      <input type="text" name="slug" placeholder="slug" />
      <input type="text" name="img" placeholder="img" />
      <textarea type="text" name="desc" placeholder="desc" rows={10} />
      <button>Add</button>
      {state?.error}
    </form>
  );
};

export default AdminPostForm;

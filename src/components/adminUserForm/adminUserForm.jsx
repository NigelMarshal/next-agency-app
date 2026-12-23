"use client";

import { addUser } from "@/lib/action";
import styles from "./adminUserForm.module.css";
import { startTransition, useActionState, useRef } from "react";

const AdminUserForm = () => {
  const formRef = useRef(null);
  const [state, formAction] = useActionState(async (prevState, formData) => {
    const result = await addUser(prevState, formData);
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
      <h1>Add New User</h1>
      <input type="text" name="username" placeholder="username" />
      <input type="text" name="email" placeholder="email" />
      <input type="password" name="password" placeholder="password" />
      <input type="text" name="img" placeholder="img" />
      <select name="isAdmin">
        <option value="false">Is Admin?</option>
        <option value="false">No</option>
        <option value="true">Yes</option>
      </select>
      <button>Add</button>
      {state?.error}
    </form>
  );
};

export default AdminUserForm;

"use client";
import { saveUser, FormStatus } from "@/app/actions/saveUser";
import React, { useActionState } from "react";

function AddUser() {
  const initialStatus: FormStatus = {
    hasError: false,
    message: "",
  };
  const [state, saveUserFn, isPending] = useActionState(
    saveUser,
    initialStatus
  );

  console.log("state = ", state);
  return (
    <>
      {state.hasError && (
        <div className="alert alert-danger" role="alert">
          {state.message}
        </div>
      )}

      <form action={saveUserFn}>
        <table>
          <tr>
            <td>Enter Username</td>
            <td>
              <input type="text" name="username" />
            </td>
          </tr>
          <tr>
            <td>Enter email</td>
            <td>
              <input type="email" name="email" />
            </td>
          </tr>
          <tr>
            <td>Enter Password</td>
            <td>
              <input type="password" name="password" />
            </td>
          </tr>
          <tr>
            <td>Enter Display Name</td>
            <td>
              <input type="text" name="display_name" />
            </td>
          </tr>
          <tr>
            <td>Enter Profile Picture</td>
            <td>
              <input type="text" name="profile_picture" />
            </td>
          </tr>
          <tr>
            <td colSpan={2}>
              <input type="submit" />
            </td>
          </tr>
        </table>
      </form>
    </>
  );
}

export default AddUser;

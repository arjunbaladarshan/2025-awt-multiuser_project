import { saveUser } from "@/app/actions/saveUser";
import React from "react";

function AddUser() {
  return (
    <>
      <form action={saveUser}>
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

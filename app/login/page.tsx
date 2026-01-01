import React from "react";
import { checkLogin } from "../actions/checkLogin";

function LoginPage() {
  return (
    <div className="container">
      <form action={checkLogin}>
        <table>
          <tbody>
            <tr>
              <td>Enter Username</td>
              <td>
                <input type="text" name="username" />
              </td>
            </tr>
            <tr>
              <td>Enter Password</td>
              <td>
                <input type="password" name="password" />
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <input type="submit" />
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}

export default LoginPage;

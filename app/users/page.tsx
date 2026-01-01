import React from "react";
import { prisma } from "../lib/prisma";
import { users } from "../generated/prisma/browser";
import Link from "next/link";
import DeleteBtn from "../ui/DeleteBtn";
import deleteUser from "../actions/DeleteUsers";

async function Users() {
  const data = await prisma.users.findMany();

  return (
    <>
      <Link href={"/users/add"} className="btn btn-primary">
        Add
      </Link>
      <table>
        <thead>
          <tr>
            <th>UserID</th>
            <th>User Name</th>
            <th>Display Name</th>
            <th>Detail</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((u: users) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.display_name}</td>
              <td>
                <Link href={"/users/" + u.id}>Detail</Link>
              </td>
              <td>
                <Link href={"/users/edit/" + u.id}>Edit</Link>
              </td>
              <td>
                <DeleteBtn id={u.id} deleteFn={deleteUser} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Users;

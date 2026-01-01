import { editUser } from "@/app/actions/editUser";
import { prisma } from "@/app/lib/prisma";
import React from "react";

async function EditUser({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;
  const data = await prisma.users.findFirst({
    where: {
      id,
    },
  });
  return (
    <>
      <form action={editUser}>
        <input
          type="hidden"
          name="id"
          defaultValue={data?.id as any as string}
        />
        <table>
          <tr>
            <td>Enter Username</td>
            <td>
              <input
                type="text"
                name="username"
                defaultValue={data?.username}
              />
            </td>
          </tr>
          <tr>
            <td>Enter email</td>
            <td>
              <input type="email" name="email" defaultValue={data?.email} />
            </td>
          </tr>
          <tr>
            <td>Enter Display Name</td>
            <td>
              <input
                type="text"
                name="display_name"
                defaultValue={data?.display_name as string}
              />
            </td>
          </tr>
          <tr>
            <td>Enter Profile Picture</td>
            <td>
              <input
                type="text"
                name="profile_picture"
                defaultValue={data?.profile_picture as string}
              />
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

export default EditUser;

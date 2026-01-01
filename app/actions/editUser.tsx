"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { redirect } from "next/navigation";

async function editUser(formData: FormData) {
  const saveObj = {
    username: formData.get("username") as string,
    email: formData.get("email") as string,
    display_name: formData.get("display_name") as string,
    profile_picture: formData.get("profile_picture") as string,
  };
  await prisma.users.update({
    where: {
      id: formData.get("id") as any as number,
    },
    data: saveObj,
  });

  revalidatePath("/users");
  redirect("/users");
}

export { editUser };

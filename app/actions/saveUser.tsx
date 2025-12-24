"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";

async function saveUser(formData: FormData) {
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const display_name = formData.get("display_name") as string;
  const profile_picture = formData.get("profile_picture") as string;

  const data = {
    username,
    email,
    password_hash: bcrypt.hashSync(password, 13),
    display_name,
    profile_picture,
  };

  await prisma.users.create({ data });
  revalidatePath("/users");
  redirect("/users");
}

export { saveUser };

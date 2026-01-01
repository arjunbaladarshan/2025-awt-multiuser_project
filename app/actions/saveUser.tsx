"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";
import z, { email, ZodError } from "zod";

export type FormStatus = {
  hasError: boolean;
  message: string;
};

const UserSchema = z.object({
  username: z
    .string()
    .min(4, "please provide username with atleast 4 characters")
    .max(10),
  email: z.email(),
  password_hash: z.string(),
  display_name: z.string(),
  profile_picture: z.string(),
});

async function saveUser(
  formStaus: FormStatus,
  formData: FormData
): Promise<FormStatus> {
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

  try {
    const ansParse = UserSchema.parse(data);
    // await prisma.users.create({ data });
    return { hasError: false, message: "User Added successfully" };
  } catch (error: any) {
    if (error instanceof ZodError) {
      return { hasError: true, message: error.message };
    } else {
      return {
        hasError: true,
        message: "Some Error Occured while adding user",
      };
    }
  }
}

export { saveUser };

"use server";

import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

async function checkLogin(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const password_hash = bcrypt.hashSync(password, 13);

  const u = await prisma.users.findFirst({
    where: {
      username,
    },
  });

  if (bcrypt.compareSync(password, u?.password_hash)) {
    console.log("Valid");
  } else {
    console.log("Invalid");
  }
}

export { checkLogin };

"use server";

import { redirect } from "next/navigation";
import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";

export default async function deleteContact(id: number) {
  await prisma.contacts.delete({ where: { id } });
  revalidatePath("/contacts");
  redirect("/contacts");
}

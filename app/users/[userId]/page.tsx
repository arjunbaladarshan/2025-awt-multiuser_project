import { users } from "@/app/generated/prisma/browser";
import { prisma } from "@/app/lib/prisma";
import Link from "next/link";
import React from "react";

async function DetailUser({ params }: { params: Promise<{ userId: number }> }) {
  const { userId } = await params;
  const data = await prisma.users.findFirst({
    where: { id: userId },
  });
  return (
    <>
      <h1>User Name : {data?.username}</h1>
      <h2>Email : {data?.email}</h2>
      <h2>Display Name : {data?.display_name}</h2>
      <h2>Profile Picture : {data?.profile_picture}</h2>
      <Link href={"/users"}>Back</Link>
    </>
  );
}

export default DetailUser;

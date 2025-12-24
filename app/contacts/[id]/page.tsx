import { prisma } from "@/app/lib/prisma";
import React from "react";

async function DetailContact({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;
  const data = await prisma.contacts.findFirst({ where: { id } });
  return (
    <div>
      <h1>{data?.display_name}</h1>
    </div>
  );
}

export default DetailContact;

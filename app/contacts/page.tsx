import React from "react";
import { prisma } from "../lib/prisma";
import { contacts } from "../generated/prisma/browser";
import Link from "next/link";
import DeleteBtn from "../ui/DeleteBtn";
import deleteContact from "../actions/DeleteContacts";

async function ContactList() {
  const data = await prisma.contacts.findMany();
  return (
    <div>
      <table className="table">
        {data.map((c: contacts) => (
          <tr>
            <td>{c.given_name}</td>
            <td>{c.display_name}</td>
            <td>
              <Link href={"/contacts/" + c.id}>Detail</Link>
            </td>
            <td>
              <DeleteBtn id={c.id} deleteFn={deleteContact} />
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default ContactList;

import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { leads } from "@/db/schema";

export const runtime = "nodejs";

const SERVICES = [
  "Maintenance Detail",
  "Premium Detail",
  "Factory Reset",
  "Paint Correction",
  "Ceramic Coating",
  "Detail+ Membership",
  "Not sure yet",
];

function bad(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request body.");
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const contact = String(body.contact ?? "").trim().slice(0, 160);
  const vehicle = String(body.vehicle ?? "").trim().slice(0, 160);
  const service = String(body.service ?? "").trim().slice(0, 80);
  const notes = String(body.notes ?? "").trim().slice(0, 600);
  const source = String(body.source ?? "landing-page").trim().slice(0, 60);

  if (name.length < 2) return bad("Please enter your name.");
  // Accept a phone number or an email address — whichever the customer prefers.
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
  const digits = contact.replace(/\D/g, "");
  const isPhone = digits.length >= 10 && digits.length <= 15;
  if (!isEmail && !isPhone) {
    return bad("Enter a phone number or an email so we can send your price.");
  }
  if (vehicle.length < 2) return bad("Tell us the year, make and model.");
  if (!SERVICES.includes(service)) return bad("Choose a service.");
  if (notes.length > 600) return bad("Notes are too long.");

  try {
    const db = getDb();
    const inserted = await db
      .insert(leads)
      .values({ name, contact, vehicle, service, notes: notes || null, source })
      .returning({ id: leads.id });

    return NextResponse.json({
      ok: true,
      id: inserted[0]?.id ?? null,
      message: "Quote request received. We reply during posted hours.",
    });
  } catch (error) {
    console.error("[leads] insert failed", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save that just now. Call (404) 855-0672 and we will book it directly.",
      },
      { status: 500 },
    );
  }
}

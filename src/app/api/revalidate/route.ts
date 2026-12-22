import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_TAG } from "@/sanity/data";

// Sanity calls this when someone publishes or edits (docs/sanity-setup.md).
// It checks the signature with SANITY_REVALIDATE_SECRET, then marks every
// cached blog read as expired so the next visit fetches fresh content.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  }
  const { isValidSignature } = await parseBody(req, secret, true);
  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  revalidateTag(SANITY_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: true });
}

import { NextResponse } from "next/server";
import Stripe from "stripe";
import { site } from "@/content/site";

export const runtime = "nodejs";

function absoluteUrl(path: string, requestUrl: string) {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    new URL(requestUrl).origin;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  const priceId = process.env.STRIPE_PRICE_ID?.trim();

  if (!secret) {
    return NextResponse.json(
      { error: "Stripe is not configured. Set STRIPE_SECRET_KEY in Vercel." },
      { status: 503 },
    );
  }

  if (!priceId) {
    return NextResponse.json(
      {
        error:
          "Stripe price is not configured. Create a Product/Price in Stripe and set STRIPE_PRICE_ID, or set NEXT_PUBLIC_STRIPE_PAYMENT_LINK.",
      },
      { status: 503 },
    );
  }

  const stripe = new Stripe(secret);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: absoluteUrl("/pricing?paid=1", request.url),
      cancel_url: absoluteUrl("/pricing?canceled=1", request.url),
      customer_email: undefined,
      metadata: {
        business: site.name,
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 502 },
      );
    }

    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Could not start Stripe Checkout. Try again or call the shop." },
      { status: 500 },
    );
  }
}

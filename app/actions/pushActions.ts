"use server";

import { db } from "../config/db";
import { pushSubscriptions } from "../drizzle/schema";
import { eq } from "drizzle-orm";

type Subscription = {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
};

export async function subscribePushAction(
  subscription: Subscription,
  userId?: number,
  role?: "admin" | "user" | "safety_user"
) {
  if (!subscription || !subscription.endpoint) {
    throw new Error("Invalid subscription");
  }

  // remove any existing identical subscription (same endpoint) before insert
  await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, subscription.endpoint));

  await db.insert(pushSubscriptions).values({
    userId: userId || null,
    role: role || null,
    endpoint: subscription.endpoint,
    p256dh: subscription.keys.p256dh,
    auth: subscription.keys.auth,
  });
}

export async function unsubscribePushAction(endpoint: string) {
  await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, endpoint));
}

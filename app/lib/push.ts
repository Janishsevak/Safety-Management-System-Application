import webpush from "web-push";
import { db } from "../config/db";
import { pushSubscriptions, usersTable } from "../drizzle/schema";
import { eq, or } from "drizzle-orm";

// initialize vapid keys
const PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY || "";
const PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY || "";

if (PUBLIC_KEY && PRIVATE_KEY) {
  webpush.setVapidDetails(
    "mailto:admin@example.com",
    PUBLIC_KEY,
    PRIVATE_KEY
  );
}

interface PushPayload {
  title: string;
  body: string;
  data?: any;
}

// send a notification to all subscriptions matching criteria
export async function sendPushToCriteria(
  payload: PushPayload,
  options: { userId?: number; role?: "admin" | "user" | "safety_user" } = {}
) {
  // build where condition
  const conds: any[] = [];
  if (options.userId) {
    conds.push(eq(pushSubscriptions.userId, options.userId));
  }
  if (options.role) {
    conds.push(eq(pushSubscriptions.role, options.role));
  }

  if (conds.length === 0) {
    return;
  }

  const rows = await db.select().from(pushSubscriptions).where(or(...conds));
  const promiseList = rows.map((sub) => {
    const pushSub = {
      endpoint: sub.endpoint,
      keys: {
        p256dh: sub.p256dh,
        auth: sub.auth,
      },
    };
    return webpush.sendNotification(pushSub, JSON.stringify(payload)).catch((err) => {
      // log and ignore (could delete stale subscriptions)
      console.error("push failed", err);
    });
  });

  await Promise.all(promiseList);
}

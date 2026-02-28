"use client";

import { useEffect } from "react";
import { subscribePushAction, unsubscribePushAction } from "../actions/pushActions";

// server actions must be imported from the correct path
// NOTE: this component assumes you have NEXT_PUBLIC_VAPID_PUBLIC_KEY set
const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "";

// utility to convert base64 to UInt8Array
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

interface Props {
  userId?: number;
  role?: "admin" | "user" | "safety_user";
}

export default function PushSubscriber({ userId, role }: Props) {
  useEffect(() => {
    async function register() {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
        console.warn('Push messaging is not supported');
        return;
      }

      try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') return;

        const registration = await navigator.serviceWorker.register('/sw.js');
        const subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
        });

        // send subscription to server
        await subscribePushAction(subscription.toJSON(), userId, role);
      } catch (err) {
        console.error('failed to register push', err);
      }
    }

    register();
  }, [userId, role]);

  return null;
}

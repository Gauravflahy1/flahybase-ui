"use client"; // Ensure this runs on the client side

import { useEffect, useState } from "react";
import { getToken, getMessaging, isSupported } from "firebase/messaging";
import { initializeApp, getApps } from "firebase/app";
import {
  deleteCookieInClient,
  getCookieInClient,
  setCookieInClient,
} from "./utils/functions/getCookieInClient";
import fetchWrapper from "./api/fetchWrapper";
import { deviceToken } from "./api/apiRoutes";
import { localstorageKeys } from "./utils/constants";

// Firebase Config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_APP_FIREBASE_APIKEY,
  authDomain: process.env.NEXT_PUBLIC_APP_FIREBASE_AUTHDOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_APP_FIREBASE_DATABASEURL,
  projectId: process.env.NEXT_PUBLIC_APP_FIREBASE_PROJECTID,
  storageBucket: process.env.NEXT_PUBLIC_APP_FIREBASE_STORAGEBUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_APP_FIREBASE_APPID,
  measurementId: process.env.NEXT_PUBLIC_APP_FIREBASE_MEASUREMENTID,
};

// Initialize Firebase App (Only Once)
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

const FirebaseMessaging = () => {
  const [messagingInstance, setMessagingInstance] = useState(null);
  const isDeviceTokenSaved = getCookieInClient("deviceToken");
  const isLoggedIn = getCookieInClient("auth_token");
  const Authorization = `Bearer ${getCookieInClient(localstorageKeys.token)}`;

  // Initialize Firebase Messaging
  useEffect(() => {
    const setupMessaging = async () => {
      try {
        if (await isSupported()) {
          const messaging = getMessaging(app);
          setMessagingInstance(messaging);
          console.log("Firebase Messaging Initialized");
        } else {
          console.warn("Firebase Messaging is not supported on this browser.");
        }
      } catch (err) {
        console.error("Error initializing Firebase Messaging:", err);
      }
    };

    if (typeof window !== "undefined") {
      setupMessaging();
    }

    // Register Service Worker
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then((registration) => {
          console.log("Service Worker registered:", registration.scope);
        })
        .catch((err) => {
          console.error("Service Worker registration failed:", err);
        });
    }
  }, []);

  // Request Notification Permission and Retrieve Token
  const requestPermissionAndGetToken = async (registration) => {
    if (!messagingInstance || !isLoggedIn) return;

    try {

      const permission = await Notification.requestPermission();
      if (permission === "granted" && !isDeviceTokenSaved) {
        const token = await getToken(messagingInstance, {
          vapidKey: process.env.NEXT_PUBLIC_APP_FIREBASE_VAPID,
          serviceWorkerRegistration: registration,
        });

        if (token) {
          setCookieInClient("deviceToken", token);

          await fetchWrapper(deviceToken.save, {
            method: "POST",
            headers: {
              Authorization,
              "device-token": token,
            },
          });
        }
      } else if (isLoggedIn && permission === "denied") {
        await fetchWrapper(deviceToken.delete, {
          method: "DELETE",
          headers: {
            Authorization,
            "device-token": isDeviceTokenSaved || "",
          },
        });
        deleteCookieInClient("deviceToken");
      }
    } catch (error) {
      console.error("Error retrieving token:", error);
    }
  };

  // Ensure Messaging Instance is Set Before Requesting Permission
  useEffect(() => {
    if (messagingInstance && typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        requestPermissionAndGetToken(registration);
      });
    }
  }, [messagingInstance]); // Runs only when messagingInstance is set

  return null;
};

export default FirebaseMessaging;
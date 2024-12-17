"use client"; // Make sure this is client-side only
import { useEffect, useState } from "react";
import { getToken, getMessaging, onMessage } from "firebase/messaging";
import { initializeApp } from "firebase/app";
import {
  deleteCookieInClient,
  getCookieInClient,
  setCookieInClient,
} from "./utils/functions/getCookieInClient";
import fetchWrapper from "./api/fetchWrapper";
import { deviceToken } from "./api/apiRoutes";
import { localstorageKeys } from "./utils/constants";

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

const FirebaseMessaging = () => {
  const isdeviceTokenSaved = getCookieInClient("deviceToken");
  const isLoggedIn = getCookieInClient("auth_token");
  const Authorization =  `Bearer ${getCookieInClient(
    localstorageKeys.token
  )}`

  //local states
  const [messagingInstance, setMessagingInstance] = useState(null);
  console.log('messagingInstance', messagingInstance)

  useEffect(() => {
    // Initialize Firebase app and messaging
    const initializeMessaging = async () => {
      try {
        const app = initializeApp(firebaseConfig);
        const messaging = getMessaging(app);
        setMessagingInstance(messaging);

        console.log("Firebase messaging initialized:", messaging);
      } catch (err) {
        console.error("Error initializing Firebase messaging:", err);
      }
    };
    if (typeof window !== "undefined") {
      initializeMessaging();
    }
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then((registration) => {
          console.log(
            "Service Worker registered with scope:",
            registration.scope
          );
        })
        .catch((err) => {
          console.error("Service Worker registration failed:", err);
        });
    }

    // Listen for foreground messages (while the app is open)
    // onMessage(messaging, (payload) => {
    //   setNotification(payload.notification);
    //   alert(`Foreground message: ${payload.notification.title}`);
    // });
  }, []);

  const requestPermissionAndGetToken = async (registration) => {
    if (!messagingInstance) return;
    const permission = await Notification.requestPermission();
    console.log('permission', permission)
    try {
      const permission = await Notification.requestPermission();
      if (permission === "granted" && !isdeviceTokenSaved) {
        await getToken(messagingInstance, {
          vapidKey: process.env.NEXT_PUBLIC_APP_FIREBASE_VAPID,
          serviceWorkerRegistration: registration,
        })
          .then(async (resolve) => {
            if (resolve) {
              setCookieInClient("deviceToken", resolve);
              await fetchWrapper(`${deviceToken.save}`, {
                method: "POST",
                headers: {
                  Authorization,
                  "device-token": resolve || "",
                },
              });
            }
          })
          .catch((err) => {
            console.log({ err });
          });
      }
      if (!!isLoggedIn && permission === "denied") {
        await fetchWrapper(`${deviceToken.delete}`, {
          method: "DELETE",
          headers: {
            Authorization,
            "device-token": isdeviceTokenSaved || "",
          },
        });
        deleteCookieInClient("deviceToken");
        // toast.error("Notification permission denied.");
      }
    } catch (error) {
      console.error("Error retrieving token:", error);
    }
  };
  if (typeof window != "undefined" && "serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((res) => {
      requestPermissionAndGetToken(res);
    });
  }
  return null;
};

export default FirebaseMessaging;

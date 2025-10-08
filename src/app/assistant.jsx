"use client";

import { AssistantRuntimeProvider, useAssistantApi } from "@assistant-ui/react";
import { useChatRuntime } from "@assistant-ui/react-ai-sdk";
import { Thread } from "@/components/assistant-ui/thread";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThreadListSidebar } from "@/components/assistant-ui/threadlist-sidebar";
import { Separator } from "@radix-ui/react-separator";
import { useEffect, useState } from "react";

export const Assistant = () => {
  const runtime = useChatRuntime({
    api: "/api/chat",
  });

  const [initialized, setInitialized] = useState(false);

  const api = useAssistantApi()

  const [data, setData] = useState(null);

  useEffect(() => {
    if (!initialized) {
      const startThread = async () => {
        try {
          const res = await fetch("/api/start-thread");
          const data = await res.json();
          if(data.error){
            alert(data.error)
          }

          const content =
            data?.summary?.output_text ?? "No content available";
            setData(content)

            // if(content){
            //   api.composer.send(content)
            // }

            console.log('runtime',content, runtime)

          // Start a new thread (since loadThread doesn't exist)
          // if (typeof runtime.startThread === "function") {
          //   await runtime.startThread();
          // } else {
          //   console.warn("runtime.startThread() method not available");
          // }

          // // Append the assistant's initial message if method exists
          // if (typeof runtime.appendMessage === "function") {
          //   runtime.appendMessage({
          //     role: "assistant",
          //     content,
          //   });
          // } else if (runtime.thread && Array.isArray(runtime.thread.messages)) {
          //   // Fallback: patch the messages array and update state
          //   runtime.thread.messages.push({
          //     id: `init-${Date.now()}`,
          //     role: "assistant",
          //     content,
          //     createdAt: new Date().toISOString(),
          //   });
          //   if (typeof runtime.setThread === "function") {
          //     runtime.setThread({ ...runtime.thread });
          //   }
          // } else {
          //   console.warn(
          //     "Cannot append initial assistant message: no appendMessage or thread access"
          //   );
          // }
        } catch (error) {
          console.error("Failed to start thread:", error);
        }

        setInitialized(true);
      };

      startThread();
    }
  }, [initialized, runtime]);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <SidebarProvider>
        <div className="flex h-dvh w-full pr-0.5">
          {/* Sidebar */}
          <ThreadListSidebar />

          {/* Main content */}
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="mr-2 h-4" />
              {/* breadcrumbs could go here */}
            </header>

            <div className="flex-1 overflow-hidden">
              <Thread data={data} />
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AssistantRuntimeProvider>
  );
};

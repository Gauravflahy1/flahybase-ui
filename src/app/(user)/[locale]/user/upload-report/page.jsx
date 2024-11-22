"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

// Dynamically import react-webcam, disable SSR
const Webcam = dynamic(() => import("react-webcam"), { ssr: false });

export default function UploadReport() {
  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "user",
    // facingMode: { exact: "environment" }
  };

  const webcamRef = useRef(null);
  const [imageCapture, setImageCapture] = useState("");
  const captureImage = () => {
    console.log("capture image", webcamRef);
    const imageSrc = webcamRef?.current?.getScreenshot();
    console.log({ imageSrc });
    if (imageSrc) setImageCapture(imageSrc);
    // You can send this image to your server or display it
  };

  console.log({ imageCapture });

  return (
    <div className="p-6">
      <h1 className="text-lg font-bold mb-4 text-black">Upload Report</h1>
      <form className="space-y-4 flex gap-2 align-middle">
        {/* ==== code for upload report ==== */}
        <div class="flex items-center justify-center w-full">
          <label
            for="dropzone-file"
            class="flex flex-col items-center justify-center w-full h-64 border-2 border-green-300 border-dashed rounded-lg cursor-pointer bg-[#D8E8D4]"
          >
            <div class="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span class="font-semibold">Click to upload</span> or drag and
                drop
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                SVG, PNG, JPG or GIF (MAX. 800x400px)
              </p>
            </div>
            <input id="dropzone-file" type="file" class="hidden" />
          </label>
        </div>
        {/* ===== upload report by camera */}
        <div class="flex items-center justify-center w-full">
          <label
            for="dropzone-file"
            class="flex flex-col items-center justify-center w-full h-64 border-2 border-green-300 border-dashed rounded-lg cursor-pointer bg-[#D8E8D4] "
          >
            <div class="text-gray-500">
              <button onClick={() => setImageCapture((prev) => !prev)}>
                {" "}
                open Camera{" "}
              </button>
            </div>
          </label>
        </div>
      </form>

      {
        <div>
          <Webcam
            audio={false}
            height={720}
            screenshotFormat="image/jpeg"
            width={1280}
            videoConstraints={videoConstraints}
            ref={webcamRef}
          >
            {({ getScreenshot }) => (
              <button class="text-black" type="button" onClick={captureImage}>
                Capture Image
              </button>
            )}
          </Webcam>
        </div>
      }
    </div>
  );
}

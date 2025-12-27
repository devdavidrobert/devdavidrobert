"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useMusic } from "@/context/music-context";
import { motion, AnimatePresence } from "framer-motion";

// Audio Player component that always renders (invisible)
function AudioPlayer() {
  const { audioRef } = useMusic();

  return (
    <audio
      ref={audioRef}
      preload="metadata"
      style={{ display: 'none' }}
    />
  );
}

export default function BottomPlayer() {
  const { state, togglePlayPause, seekTo, setVolume, nextTrack, previousTrack, toggleShuffle, setRepeat } = useMusic();
  const [showQueue, setShowQueue] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const time = percentage * state.duration;
    seekTo(time);
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    setVolume(percentage);
  };

  const progressPercentage = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;

  return (
    <>
      {/* Audio Player - always rendered */}
      <AudioPlayer />

      {/* Visual Player - only rendered when there's a track */}
      {state.currentTrack && (
        <>
          {/* Queue Modal */}
          <AnimatePresence>
        {showQueue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setShowQueue(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-gray-800 rounded-t-xl sm:rounded-xl w-full sm:max-w-md h-[85vh] sm:max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Up Next</h3>
                  <button
                    onClick={() => setShowQueue(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 touch-manipulation"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {state.queue.length === 0 ? (
                  <div className="p-8 sm:p-12 text-center text-gray-500 dark:text-gray-400">
                    <svg className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                    <p className="text-base sm:text-lg">No songs in queue</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Add tracks to start listening</p>
                  </div>
                ) : (
                  state.queue.map((track, index) => (
                    <div
                      key={`${track.id}-${index}`}
                      className={`p-3 sm:p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer touch-manipulation ${
                        index === state.currentIndex ? "bg-primary-50 dark:bg-primary-900/20" : ""
                      }`}
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded overflow-hidden flex-shrink-0">
                        <Image
                          src={track.coverImage}
                          alt={track.album}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium truncate text-sm sm:text-base ${index === state.currentIndex ? "text-primary-600 dark:text-primary-400" : "text-gray-900 dark:text-white"}`}>
                          {track.title}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                          {track.artist} • {track.album}
                        </p>
                      </div>
                      {index === state.currentIndex && state.isPlaying && (
                        <div className="flex gap-1">
                          <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
                          <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
                          <div className="w-1 h-3 sm:h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Player */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 z-40 shadow-lg"
      >
        {/* Progress Bar */}
        <div className="h-1 bg-gray-200 dark:bg-gray-700 relative">
          <div
            className="absolute top-0 left-0 h-full bg-primary-500 dark:bg-primary-400 transition-all duration-100"
            style={{ width: `${progressPercentage}%` }}
          />
          <div
            ref={progressRef}
            className="absolute inset-0 cursor-pointer touch-none"
            onClick={handleProgressClick}
            onTouchStart={(e) => {
              // Prevent scrolling on touch
              e.preventDefault();
            }}
          />
        </div>

        <div className="px-3 sm:px-4 py-2 sm:py-3">
          <div className="flex items-center justify-between max-w-screen-xl mx-auto gap-2 sm:gap-4">
            {/* Track Info - Mobile optimized */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 max-w-[40%] sm:max-w-none">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded overflow-hidden flex-shrink-0">
                <Image
                  src={state.currentTrack.coverImage}
                  alt={state.currentTrack.album}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 hidden sm:block">
                <p className="font-medium text-gray-900 dark:text-white truncate text-sm sm:text-base">
                  {state.currentTrack.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                  {state.currentTrack.artist} • {state.currentTrack.album}
                </p>
              </div>
              {/* Mobile track info - simplified */}
              <div className="min-w-0 flex-1 sm:hidden">
                <p className="font-medium text-gray-900 dark:text-white truncate text-sm">
                  {state.currentTrack.title}
                </p>
              </div>
            </div>

            {/* Controls - Mobile optimized */}
            <div className="flex flex-col items-center gap-1 sm:gap-2 flex-1 max-w-md">
              {/* Main Controls */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Shuffle - Visible on all screens */}
                <button
                  onClick={toggleShuffle}
                  className={`flex p-1 sm:p-1.5 rounded-full transition-colors touch-manipulation ${
                    state.shuffle
                      ? "text-primary-500 hover:text-primary-600"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                  title="Shuffle"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.54 9.49l-7.07-7.07c-.36-.36-.97-.36-1.33 0-.36.36-.36.97 0 1.33l2.83 2.83H3c-.55 0-1 .45-1 1s.45 1 1 1h9.97l-2.83 2.83c-.36.36-.36.97 0 1.33.36.36.97.36 1.33 0l7.07-7.07c.36-.36.36-.97 0-1.33zM5.46 14.51l7.07 7.07c.36.36.97.36 1.33 0 .36-.36.36-.97 0-1.33l-2.83-2.83H21c.55 0 1-.45 1-1s-.45-1-1-1H10.03l2.83-2.83c.36-.36.36-.97 0-1.33-.36-.36-.97-.36-1.33 0l-7.07 7.07c-.36.36-.36.97 0 1.33z"/>
                  </svg>
                </button>

                {/* Previous */}
                <button
                  onClick={previousTrack}
                  className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors touch-manipulation"
                  title="Previous"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
                  </svg>
                </button>

                {/* Play/Pause */}
                <button
                  onClick={togglePlayPause}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-500 text-white rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl flex-shrink-0 touch-manipulation"
                  title={state.isPlaying ? "Pause" : "Play"}
                >
                  {state.isLoading ? (
                    <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : state.isPlaying ? (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="6" y="4" width="4" height="16" rx="1" />
                      <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>

                {/* Next */}
                <button
                  onClick={nextTrack}
                  className="p-1.5 sm:p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors touch-manipulation"
                  title="Next"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                  </svg>
                </button>

                {/* Repeat - Visible on all screens */}
                <button
                  onClick={() => {
                    const modes = ["off", "all", "one"] as const;
                    const currentIndex = modes.indexOf(state.repeat);
                    const nextMode = modes[(currentIndex + 1) % modes.length];
                    setRepeat(nextMode);
                  }}
                  className={`flex p-1 sm:p-1.5 rounded-full transition-colors touch-manipulation ${
                    state.repeat !== "off"
                      ? "text-primary-500 hover:text-primary-600"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  }`}
                  title={`Repeat ${state.repeat === "off" ? "off" : state.repeat === "all" ? "all" : "one"}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                    {state.repeat === "one" && (
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    )}
                  </svg>
                </button>
              </div>

              {/* Progress Time - Mobile optimized */}
              <div className="flex items-center gap-1 sm:gap-2 text-xs text-gray-500 dark:text-gray-400 font-mono w-full">
                <span className="w-8 sm:w-10 text-right text-xs sm:text-sm">{formatTime(state.currentTime)}</span>
                <div className="flex-1 relative">
                  <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gray-400 dark:bg-gray-500 rounded-full transition-all duration-100"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
                <span className="w-8 sm:w-10 text-left text-xs sm:text-sm">{formatTime(state.duration)}</span>
              </div>
            </div>

            {/* Volume & Queue - Mobile optimized */}
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1 justify-end">
              {/* Volume - Hidden on small screens, simplified on medium */}
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => setVolume(state.volume > 0 ? 0 : 0.7)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                  title={state.volume === 0 ? "Unmute" : "Mute"}
                >
                  {state.volume === 0 ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                    </svg>
                  )}
                </button>
                <div className="w-16 sm:w-20 relative">
                  <div
                    ref={volumeRef}
                    className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer relative"
                    onClick={handleVolumeClick}
                  >
                    <div
                      className="absolute top-0 left-0 h-full bg-gray-400 dark:bg-gray-500 rounded-full transition-all duration-100"
                      style={{ width: `${state.volume * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Mobile volume toggle */}
              <button
                onClick={() => setVolume(state.volume > 0 ? 0 : 0.7)}
                className="md:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 touch-manipulation"
                title={state.volume === 0 ? "Unmute" : "Mute"}
              >
                {state.volume === 0 ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>


              {/* Queue */}
              <button
                onClick={() => setShowQueue(true)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 sm:p-2 touch-manipulation"
                title="Queue"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
        </>
      )}
    </>
  );
}

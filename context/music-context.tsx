"use client";

import React, { createContext, useContext, useReducer, useRef, useEffect } from "react";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  audioFile: string;
  duration?: number;
  coverImage: string;
  inspiration?: string;
  verse?: string;
  summary?: string;
  bibleGrounding?: string;
  styling?: string;
  persona?: string;
}

export interface MusicState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Track[];
  currentIndex: number;
  shuffle: boolean;
  repeat: "off" | "all" | "one";
  isLoading: boolean;
  autoPlayNext: boolean;
}

type MusicAction =
  | { type: "SET_CURRENT_TRACK"; payload: Track }
  | { type: "SET_PLAYING"; payload: boolean }
  | { type: "SET_VOLUME"; payload: number }
  | { type: "SET_CURRENT_TIME"; payload: number }
  | { type: "SET_DURATION"; payload: number }
  | { type: "SET_QUEUE"; payload: Track[] }
  | { type: "ADD_TO_QUEUE"; payload: Track }
  | { type: "REMOVE_FROM_QUEUE"; payload: number }
  | { type: "SET_CURRENT_INDEX"; payload: number }
  | { type: "TOGGLE_SHUFFLE" }
  | { type: "SET_REPEAT"; payload: "off" | "all" | "one" }
  | { type: "PLAY_NEXT" }
  | { type: "PLAY_PREVIOUS" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_AUTO_PLAY"; payload: boolean }
  | { type: "RESET_PLAYER" };

const initialState: MusicState = {
  currentTrack: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  queue: [],
  currentIndex: -1,
  shuffle: false,
  repeat: "off",
  isLoading: false,
  autoPlayNext: false,
};

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case "SET_CURRENT_TRACK":
      return {
        ...state,
        currentTrack: action.payload,
        isLoading: true,
      };
    case "SET_PLAYING":
      return {
        ...state,
        isPlaying: action.payload,
        isLoading: false,
        autoPlayNext: false,
      };
    case "SET_VOLUME":
      return {
        ...state,
        volume: action.payload,
      };
    case "SET_CURRENT_TIME":
      return {
        ...state,
        currentTime: action.payload,
      };
    case "SET_DURATION":
      return {
        ...state,
        duration: action.payload,
      };
    case "SET_QUEUE":
      return {
        ...state,
        queue: action.payload,
        currentIndex: action.payload.length > 0 ? 0 : -1,
      };
    case "ADD_TO_QUEUE":
      const newQueue = [...state.queue, action.payload];
      return {
        ...state,
        queue: newQueue,
        currentIndex: state.currentIndex === -1 ? 0 : state.currentIndex,
      };
    case "REMOVE_FROM_QUEUE":
      const filteredQueue = state.queue.filter((_, index) => index !== action.payload);
      let newIndex = state.currentIndex;
      if (action.payload < state.currentIndex) {
        newIndex = Math.max(0, state.currentIndex - 1);
      } else if (action.payload === state.currentIndex && filteredQueue.length > 0) {
        newIndex = Math.min(state.currentIndex, filteredQueue.length - 1);
      } else if (filteredQueue.length === 0) {
        newIndex = -1;
      }
      return {
        ...state,
        queue: filteredQueue,
        currentIndex: newIndex,
        currentTrack: newIndex >= 0 ? filteredQueue[newIndex] : null,
      };
    case "SET_CURRENT_INDEX":
      return {
        ...state,
        currentIndex: action.payload,
        currentTrack: action.payload >= 0 ? state.queue[action.payload] : null,
      };
    case "TOGGLE_SHUFFLE":
      return {
        ...state,
        shuffle: !state.shuffle,
      };
    case "SET_REPEAT":
      return {
        ...state,
        repeat: action.payload,
      };
    case "PLAY_NEXT":
      if (state.queue.length === 0) return state;

      let nextIndex = state.currentIndex;
      if (state.shuffle) {
        // In shuffle mode, pick a random track (excluding current if repeat is off)
        if (state.repeat === "off" && state.queue.length > 1) {
          do {
            nextIndex = Math.floor(Math.random() * state.queue.length);
          } while (nextIndex === state.currentIndex);
        } else {
          nextIndex = Math.floor(Math.random() * state.queue.length);
        }
      } else {
        nextIndex = state.currentIndex + 1;
        if (nextIndex >= state.queue.length) {
          nextIndex = state.repeat === "all" ? 0 : state.currentIndex;
        }
      }

      return {
        ...state,
        currentIndex: nextIndex,
        currentTrack: state.queue[nextIndex],
        isLoading: true,
        autoPlayNext: true,
      };
    case "PLAY_PREVIOUS":
      if (state.queue.length === 0) return state;

      let prevIndex = state.currentIndex;
      if (state.shuffle) {
        // In shuffle mode, pick a random track
        prevIndex = Math.floor(Math.random() * state.queue.length);
      } else {
        prevIndex = state.currentIndex - 1;
        if (prevIndex < 0) {
          prevIndex = state.repeat === "all" ? state.queue.length - 1 : 0;
        }
      }

      return {
        ...state,
        currentIndex: prevIndex,
        currentTrack: state.queue[prevIndex],
        isLoading: true,
        autoPlayNext: true,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "SET_AUTO_PLAY":
      return {
        ...state,
        autoPlayNext: action.payload,
      };
    case "RESET_PLAYER":
      return {
        ...initialState,
      };
    default:
      return state;
  }
}

interface MusicContextType {
  state: MusicState;
  dispatch: React.Dispatch<MusicAction>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  nextTrack: () => void;
  previousTrack: () => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  toggleShuffle: () => void;
  setRepeat: (mode: "off" | "all" | "one") => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialState);
  const audioRef = useRef<HTMLAudioElement>(null);
  const lastTimeUpdateRef = useRef<number>(0);

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      dispatch({ type: "SET_DURATION", payload: audio.duration });
    };

    const handleTimeUpdate = () => {
      // Throttle time updates to avoid too many dispatches
      const now = Date.now();
      if (now - lastTimeUpdateRef.current > 100) {
        dispatch({ type: "SET_CURRENT_TIME", payload: audio.currentTime });
        lastTimeUpdateRef.current = now;
      }
    };

    const handleEnded = () => {
      if (state.repeat === "one") {
        // Replay current track
        audio.currentTime = 0;
        audio.play().catch(e => console.error('Error replaying track:', e));
      } else {
        // Play next track
        dispatch({ type: "PLAY_NEXT" });
      }
    };

    const handlePlay = () => {
      dispatch({ type: "SET_PLAYING", payload: true });
      dispatch({ type: "SET_LOADING", payload: false });
    };

    const handlePause = () => {
      dispatch({ type: "SET_PLAYING", payload: false });
    };

    const handleLoadStart = () => {
      dispatch({ type: "SET_LOADING", payload: true });
    };

    const handleCanPlay = () => {
      dispatch({ type: "SET_LOADING", payload: false });
    };

    const handleError = (e: Event) => {
      console.error('Audio error:', audio.error?.code, audio.error?.message);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("error", handleError);
    };
  }, [state.repeat]);

  // Update audio volume when volume changes (but don't change src here as it's handled by playTrack)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = state.volume;
  }, [state.volume]);

  const playTrack = async (track: Track) => {
    dispatch({ type: "SET_CURRENT_TRACK", payload: track });
    // If track is already in queue, set current index, otherwise add to queue and set as current
    const existingIndex = state.queue.findIndex((t) => t.id === track.id);
    if (existingIndex >= 0) {
      dispatch({ type: "SET_CURRENT_INDEX", payload: existingIndex });
    } else {
      dispatch({ type: "ADD_TO_QUEUE", payload: track });
      dispatch({ type: "SET_CURRENT_INDEX", payload: state.queue.length });
    }

    // Set loading state
    dispatch({ type: "SET_LOADING", payload: true });

    // Wait for the audio element to be ready, then play
    const audio = audioRef.current;
    if (audio) {
      // Set the source and load
      audio.src = track.audioFile;
      audio.volume = state.volume;
      audio.load();

      // Try to play once canplay fires or after a timeout
      const tryPlay = async () => {
        try {
          await audio.play();
        } catch (error) {
          console.error('Audio play failed for track:', track.title, error);
        }
      };

      // If already can play, play immediately
      if (audio.readyState >= 3) { // HAVE_FUTURE_DATA or HAVE_ENOUGH_DATA
        tryPlay();
      } else {
        // Wait for canplay event or timeout
        const onCanPlay = () => {
          audio.removeEventListener('canplay', onCanPlay);
          tryPlay();
        };
        audio.addEventListener('canplay', onCanPlay);

        // Fallback timeout
        setTimeout(() => {
          audio.removeEventListener('canplay', onCanPlay);
          tryPlay();
        }, 2000); // Increased timeout
      }
    }
  };

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (state.isPlaying) {
      audio.pause();
    } else {
      try {
        await audio.play();
        console.log('Audio started playing successfully');
      } catch (error) {
        console.error('Audio play failed:', error);
        // This is likely due to browser autoplay policy
        // We could show a user message here or handle it differently
      }
    }
  };

  const seekTo = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
  };

  const setVolume = (volume: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
    dispatch({ type: "SET_VOLUME", payload: volume });
  };

  const nextTrack = () => {
    dispatch({ type: "PLAY_NEXT" });
  };

  const previousTrack = () => {
    dispatch({ type: "PLAY_PREVIOUS" });
  };

  // Handle auto-playing when track changes from next/previous actions
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !state.currentTrack || !state.autoPlayNext) return;

    audio.src = state.currentTrack.audioFile;
    audio.volume = state.volume;
    audio.load();

    // Try to play once canplay fires or after a timeout
    const tryPlay = async () => {
      try {
        await audio.play();
      } catch (error) {
        console.error('Auto-play failed for track:', state.currentTrack?.title, error);
      }
    };

    // If already can play, play immediately
    if (audio.readyState >= 3) {
      tryPlay();
    } else {
      // Wait for canplay event or timeout
      const onCanPlay = () => {
        audio.removeEventListener('canplay', onCanPlay);
        tryPlay();
      };
      audio.addEventListener('canplay', onCanPlay);

      // Fallback timeout
      setTimeout(() => {
        audio.removeEventListener('canplay', onCanPlay);
        tryPlay();
      }, 2000);
    }
  }, [state.currentTrack, state.autoPlayNext]);

  const addToQueue = (track: Track) => {
    dispatch({ type: "ADD_TO_QUEUE", payload: track });
  };

  const removeFromQueue = (index: number) => {
    dispatch({ type: "REMOVE_FROM_QUEUE", payload: index });
  };

  const clearQueue = () => {
    dispatch({ type: "SET_QUEUE", payload: [] });
  };

  const toggleShuffle = () => {
    dispatch({ type: "TOGGLE_SHUFFLE" });
  };

  const setRepeat = (mode: "off" | "all" | "one") => {
    dispatch({ type: "SET_REPEAT", payload: mode });
  };

  return (
    <MusicContext.Provider
      value={{
        state,
        dispatch,
        audioRef,
        playTrack,
        togglePlayPause,
        seekTo,
        setVolume,
        nextTrack,
        previousTrack,
        addToQueue,
        removeFromQueue,
        clearQueue,
        toggleShuffle,
        setRepeat,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}

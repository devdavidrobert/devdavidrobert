"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useRef,
  useEffect,
  useCallback,
} from "react";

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
  volume: 0.78,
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
      return { ...state, volume: action.payload };
    case "SET_CURRENT_TIME":
      return { ...state, currentTime: action.payload };
    case "SET_DURATION":
      return { ...state, duration: action.payload };
    case "SET_QUEUE":
      return {
        ...state,
        queue: action.payload,
        currentIndex: action.payload.length > 0 ? 0 : -1,
      };
    case "ADD_TO_QUEUE": {
      const exists = state.queue.findIndex((t) => t.id === action.payload.id);
      if (exists >= 0) return state;
      const newQueue = [...state.queue, action.payload];
      return {
        ...state,
        queue: newQueue,
        currentIndex: state.currentIndex === -1 ? 0 : state.currentIndex,
      };
    }
    case "REMOVE_FROM_QUEUE": {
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
    }
    case "SET_CURRENT_INDEX":
      return {
        ...state,
        currentIndex: action.payload,
        currentTrack: action.payload >= 0 ? state.queue[action.payload] : null,
      };
    case "TOGGLE_SHUFFLE":
      return { ...state, shuffle: !state.shuffle };
    case "SET_REPEAT":
      return { ...state, repeat: action.payload };
    case "PLAY_NEXT": {
      if (state.queue.length === 0) return state;
      let nextIndex = state.currentIndex;
      if (state.shuffle) {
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
          nextIndex = state.repeat === "all" ? 0 : 0;
        }
      }
      return {
        ...state,
        currentIndex: nextIndex,
        currentTrack: state.queue[nextIndex],
        isLoading: true,
        autoPlayNext: true,
      };
    }
    case "PLAY_PREVIOUS": {
      if (state.queue.length === 0) return state;
      let prevIndex = state.currentIndex;
      if (state.shuffle) {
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
    }
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_AUTO_PLAY":
      return { ...state, autoPlayNext: action.payload };
    case "RESET_PLAYER":
      return { ...initialState };
    default:
      return state;
  }
}

interface MusicContextType {
  state: MusicState;
  dispatch: React.Dispatch<MusicAction>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  analyserRef: React.RefObject<AnalyserNode | null>;
  getFrequencyData: (target: Uint8Array<ArrayBuffer>) => boolean;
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
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const volumeRef = useRef<number>(initialState.volume);
  const lastTimeUpdateRef = useRef<number>(0);

  const ensureAnalyser = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.82;
        const source = ctx.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        audioCtxRef.current = ctx;
        sourceRef.current = source;
        analyserRef.current = analyser;
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
    } catch {
      // If browser rejects media element source graph (e.g. CORS on CDN audio), fallback waveform animation still runs
    }
  }, []);

  const getFrequencyData = useCallback((target: Uint8Array<ArrayBuffer>) => {
    const analyser = analyserRef.current;
    if (!analyser || !state.isPlaying) return false;
    try {
      analyser.getByteTimeDomainData(target);
      return true;
    } catch {
      return false;
    }
  }, [state.isPlaying]);

  // Audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      dispatch({ type: "SET_DURATION", payload: audio.duration });
    };

    const handleTimeUpdate = () => {
      const now = Date.now();
      if (now - lastTimeUpdateRef.current > 100) {
        dispatch({ type: "SET_CURRENT_TIME", payload: audio.currentTime });
        lastTimeUpdateRef.current = now;
      }
    };

    const handleEnded = () => {
      if (state.repeat === "one") {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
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

    const handleLoadStart = () => dispatch({ type: "SET_LOADING", payload: true });
    const handleCanPlay = () => dispatch({ type: "SET_LOADING", payload: false });
    const handleError = () => dispatch({ type: "SET_LOADING", payload: false });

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

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = state.volume;
    volumeRef.current = state.volume;
  }, [state.volume]);

  const playTrack = useCallback(async (track: Track) => {
    ensureAnalyser();
    dispatch({ type: "SET_CURRENT_TRACK", payload: track });
    const existingIndex = state.queue.findIndex((t) => t.id === track.id);
    if (existingIndex >= 0) {
      dispatch({ type: "SET_CURRENT_INDEX", payload: existingIndex });
    } else {
      dispatch({ type: "ADD_TO_QUEUE", payload: track });
      dispatch({ type: "SET_CURRENT_INDEX", payload: state.queue.length });
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.src = track.audioFile;
    audio.volume = volumeRef.current;
    audio.load();

    const tryPlay = async () => {
      try {
        await audio.play();
      } catch {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    if (audio.readyState >= 3) {
      tryPlay();
    } else {
      const onCanPlay = () => {
        audio.removeEventListener("canplay", onCanPlay);
        tryPlay();
      };
      audio.addEventListener("canplay", onCanPlay);
      setTimeout(() => {
        audio.removeEventListener("canplay", onCanPlay);
        tryPlay();
      }, 1800);
    }
  }, [ensureAnalyser, state.queue]);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    ensureAnalyser();
    if (state.isPlaying) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    }
  }, [ensureAnalyser, state.isPlaying]);

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration || time, time));
    dispatch({ type: "SET_CURRENT_TIME", payload: audio.currentTime });
  }, []);

  const setVolume = useCallback((volume: number) => {
    const clamped = Math.max(0, Math.min(1, volume));
    if (audioRef.current) audioRef.current.volume = clamped;
    dispatch({ type: "SET_VOLUME", payload: clamped });
  }, []);

  const nextTrack = useCallback(() => dispatch({ type: "PLAY_NEXT" }), []);
  const previousTrack = useCallback(() => dispatch({ type: "PLAY_PREVIOUS" }), []);
  const addToQueue = useCallback((track: Track) => dispatch({ type: "ADD_TO_QUEUE", payload: track }), []);
  const removeFromQueue = useCallback((index: number) => dispatch({ type: "REMOVE_FROM_QUEUE", payload: index }), []);
  const clearQueue = useCallback(() => dispatch({ type: "SET_QUEUE", payload: [] }), []);
  const toggleShuffle = useCallback(() => dispatch({ type: "TOGGLE_SHUFFLE" }), []);
  const setRepeat = useCallback((mode: "off" | "all" | "one") => dispatch({ type: "SET_REPEAT", payload: mode }), []);

  // Media Session API — lock-screen metadata and working hardware controls
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !state.currentTrack) return;
    const track = state.currentTrack;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: track.album,
        artwork: [
          { src: track.coverImage, sizes: "512x512", type: "image/jpeg" },
        ],
      });
      navigator.mediaSession.playbackState = state.isPlaying ? "playing" : "paused";

      navigator.mediaSession.setActionHandler("play", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("pause", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("previoustrack", () => previousTrack());
      navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack());
      navigator.mediaSession.setActionHandler("seekto", (details) => {
        if (typeof details.seekTime === "number") seekTo(details.seekTime);
      });
    } catch {
      // Gracefully ignore unsupported MediaSession handlers
    }
  }, [state.currentTrack, state.isPlaying, togglePlayPause, previousTrack, nextTrack, seekTo]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || state.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: state.duration,
        playbackRate: 1,
        position: Math.min(state.currentTime, state.duration),
      });
    } catch {
      // Ignore position state errors on browsers without full support
    }
  }, [state.currentTime, state.duration]);

  // Handle auto-play on next/previous
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !state.currentTrack || !state.autoPlayNext) return;
    ensureAnalyser();
    audio.src = state.currentTrack.audioFile;
    audio.volume = volumeRef.current;
    audio.load();

    const tryPlay = async () => {
      try {
        await audio.play();
      } catch {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    if (audio.readyState >= 3) {
      tryPlay();
    } else {
      const onCanPlay = () => {
        audio.removeEventListener("canplay", onCanPlay);
        tryPlay();
      };
      audio.addEventListener("canplay", onCanPlay);
      setTimeout(() => {
        audio.removeEventListener("canplay", onCanPlay);
        tryPlay();
      }, 1800);
    }
  }, [state.currentTrack, state.autoPlayNext, ensureAnalyser]);

  return (
    <MusicContext.Provider
      value={{
        state,
        dispatch,
        audioRef,
        analyserRef,
        getFrequencyData,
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

import { useEffect, useRef } from "react";

export const GlobalAudio = () => {
    const audioRef = useRef(null);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio("/bg-music.mp3");
            audioRef.current.loop = true;
            // Reduce volume slightly to make it emotional but not overpowering
            audioRef.current.volume = 0.4;
        }

        const handleInteraction = () => {
            if (audioRef.current.paused) {
                audioRef.current.play().catch((err) => console.log("Audio prevented by browser logic:", err));
            }
        };

        const handleStopAudio = () => {
            if (audioRef.current && !audioRef.current.paused) {
                audioRef.current.pause();
            }
        };

        // Attach globally so navigation between pages doesn't block audio starting
        window.addEventListener("click", handleInteraction);
        window.addEventListener("touchstart", handleInteraction);
        window.addEventListener("stop-global-audio", handleStopAudio);

        return () => {
            window.removeEventListener("click", handleInteraction);
            window.removeEventListener("touchstart", handleInteraction);
            window.removeEventListener("stop-global-audio", handleStopAudio);
        };
    }, []);

    return null; // pure functional component logic layer
};

import { useRef, useEffect, useState, useCallback } from "react";

type UseCoursePlayerProps = {
    onWideModeChange?: (isWide: boolean) => void;
};

type UseCoursePlayerReturn = {
    videoRef: React.RefObject<HTMLVideoElement | null>;
    playerContainerRef: React.RefObject<HTMLDivElement | null>;
    stickyWrapperRef: React.RefObject<HTMLDivElement | null>;
    isSticky: boolean;
    isWideMode: boolean;
    isFullscreen: boolean;
    isMobile: boolean;
    handleMaximize: () => Promise<void>;
    handleWideMode: () => void;
};

export const useCoursePlayer = ({
    onWideModeChange,
}: UseCoursePlayerProps): UseCoursePlayerReturn => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const playerContainerRef = useRef<HTMLDivElement>(null);
    const stickyWrapperRef = useRef<HTMLDivElement>(null);

    const [isSticky, setIsSticky] = useState(false);
    const [isWideMode, setIsWideMode] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Detect mobile device
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Handle sticky behavior on mobile
    useEffect(() => {
        if (!isMobile || !playerContainerRef.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsSticky(!entry.isIntersecting);
            },
            { threshold: 0 },
        );

        observer.observe(playerContainerRef.current);

        return () => observer.disconnect();
    }, [isMobile]);

    // Monitor fullscreen changes
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () =>
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
    }, []);

    // Notify parent of wide mode changes
    useEffect(() => {
        onWideModeChange?.(isWideMode);
    }, [isWideMode, onWideModeChange]);

    // Handle maximize/fullscreen
    const handleMaximize = useCallback(async () => {
        if (!videoRef.current) return;

        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await videoRef.current.requestFullscreen();
            }
        } catch (error) {
            console.error("Fullscreen request failed:", error);
        }
    }, []);

    // Handle wide mode toggle
    const handleWideMode = useCallback(() => {
        setIsWideMode((prev) => !prev);
    }, []);

    return {
        videoRef,
        playerContainerRef,
        stickyWrapperRef,
        isSticky,
        isWideMode,
        isFullscreen,
        isMobile,
        handleMaximize,
        handleWideMode,
    };
};

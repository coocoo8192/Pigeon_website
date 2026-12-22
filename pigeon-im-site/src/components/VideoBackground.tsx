import { useLayoutEffect, useRef, useState } from 'react'

const INLINE_ATTRS: Record<string, string> = {
  playsinline: 'true',
  'webkit-playsinline': 'true',
  'x5-playsinline': 'true',
  'x5-video-player-type': 'h5',
  'x5-video-player-fullscreen': 'false',
}

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useLayoutEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true
    video.controls = false
    for (const [name, value] of Object.entries(INLINE_ATTRS)) {
      video.setAttribute(name, value)
    }

    const tryPlay = () => {
      void video.play().catch(() => {
        // Autoplay blocked (iOS Low Power Mode, Android Data Saver, Safari setting).
        // Keep the poster visible instead of the native play overlay.
      })
    }

    // Once playback has started, keep the video full-size. Shrinking on `pause`
    // would flash the poster when loop restarts or the tab backgrounds.
    const onPlaying = () => setPlaying(true)

    video.addEventListener('playing', onPlaying)
    video.addEventListener('canplay', tryPlay)
    video.addEventListener('loadeddata', tryPlay)
    tryPlay()

    const onInteract = () => tryPlay()
    document.addEventListener('touchstart', onInteract, { passive: true })
    document.addEventListener('pointerdown', onInteract, { passive: true })
    document.addEventListener('click', onInteract)
    const onVisibility = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pageshow', tryPlay)

    return () => {
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('loadeddata', tryPlay)
      document.removeEventListener('touchstart', onInteract)
      document.removeEventListener('pointerdown', onInteract)
      document.removeEventListener('click', onInteract)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pageshow', tryPlay)
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0b1224]" aria-hidden>
      <img
        src="/hero-bg-poster.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={videoRef}
        className={`hero-bg-video absolute object-cover ${
          playing
            ? 'inset-0 h-full w-full opacity-100'
            : 'pointer-events-none invisible h-px w-px overflow-hidden opacity-0'
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src="/hero-bg.mp4"
        disablePictureInPicture
        disableRemotePlayback
        controls={false}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
    </div>
  )
}

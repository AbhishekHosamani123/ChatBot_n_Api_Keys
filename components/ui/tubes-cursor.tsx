import React, { useEffect, useRef } from 'react';

// The main App component that encapsulates the animation
export default function TubesCursor() {
    // useRef to get a persistent reference to the canvas element
    const canvasRef = useRef(null);
    // useRef to hold the animation instance so we can call its methods
    const appRef = useRef(null);

    /**
     * Generates an array of random hex color strings.
     * @param {number} count - The number of random colors to generate.
     * @returns {string[]} An array of color strings.
     */
    const randomColors = (count) => {
        return new Array(count)
            .fill(0)
            .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    };

    // This effect runs once when the component mounts
    useEffect(() => {
        // Delay initialization to ensure DOM is ready and correct dimensions are available
        const initTimer = setTimeout(() => {
            import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
                .then(module => {
                    const TubesCursor = module.default;

                    // Ensure the canvas element is still available before initializing
                    if (canvasRef.current) {
                        // Initialize the TubesCursor animation
                        const app = TubesCursor(canvasRef.current, {
                            colors: randomColors(3), // Use 3 random colors
                            size: 30, // Default size
                        });
                        appRef.current = app;
                    }
                })
                .catch(err => console.error("Failed to load TubesCursor:", err));
        }, 100);

        // Cleanup function
        return () => {
            clearTimeout(initTimer);
            if (appRef.current && appRef.current.dispose) {
                appRef.current.dispose();
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0
            }}
        />
    );
}

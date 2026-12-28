import { useLayoutEffect, useState } from 'react';
const NO_INSETS = { left: 0, right: 0 };
/** Sidebar and detail widths from the frame's resolved `grid-template-columns`. */
export function frameInsets(columns) {
    const tracks = columns.split(' ').map(track => Number.parseFloat(track));
    const width = (track) => track !== undefined && Number.isFinite(track) ? track : 0;
    return {
        left: tracks.length > 1 ? width(tracks[0]) : 0,
        right: tracks.length > 2 ? width(tracks[tracks.length - 1]) : 0,
    };
}
/** Nearest grid ancestor: the shell frame. The number of `display: contents` wrappers between it
 *  and a `shell.overlay` entry differs between Harness versions, so depth cannot be assumed. */
export function findFrame(page, displayOf = (node) => getComputedStyle(node).display) {
    for (let node = page.parentElement; node !== null; node = node.parentElement) {
        if (displayOf(node) === 'grid')
            return node;
    }
    return undefined;
}
/** Resolve the sidebar/detail column widths so the page fills only the center column. */
export function useFrameInsets(ref, active) {
    const [insets, setInsets] = useState(NO_INSETS);
    useLayoutEffect(() => {
        const frame = active && ref.current !== null ? findFrame(ref.current) : undefined;
        if (frame === undefined)
            return;
        const measure = () => {
            const next = frameInsets(getComputedStyle(frame).gridTemplateColumns);
            setInsets(current => current.left === next.left && current.right === next.right ? current : next);
        };
        measure();
        // Collapsing or dragging a sidebar moves the tracks without resizing the frame, so watch the columns too.
        const observer = new ResizeObserver(measure);
        observer.observe(frame);
        for (const column of frame.children)
            observer.observe(column);
        return () => { observer.disconnect(); };
    }, [active, ref]);
    return insets;
}
//# sourceMappingURL=frame.js.map
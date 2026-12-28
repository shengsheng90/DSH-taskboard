import { type RefObject } from 'react';
export interface FrameInsets {
    readonly left: number;
    readonly right: number;
}
/** Sidebar and detail widths from the frame's resolved `grid-template-columns`. */
export declare function frameInsets(columns: string): FrameInsets;
/** Nearest grid ancestor: the shell frame. The number of `display: contents` wrappers between it
 *  and a `shell.overlay` entry differs between Harness versions, so depth cannot be assumed. */
export declare function findFrame(page: Element, displayOf?: (node: Element) => string): Element | undefined;
/** Resolve the sidebar/detail column widths so the page fills only the center column. */
export declare function useFrameInsets(ref: RefObject<HTMLElement | null>, active: boolean): FrameInsets;
//# sourceMappingURL=frame.d.ts.map
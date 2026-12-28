import { type RefObject } from 'react';
/** `solo` fills a row of its own, `stacked` fills one line of a column or wrapping row,
 *  `shared` is a labelled entry beside a neighbour, and `icon` is the 36×36 target. */
export type FooterForm = 'solo' | 'stacked' | 'shared' | 'icon';
export interface FooterRow {
    /** Entries laid out side by side, this one included. */
    readonly count: number;
    readonly width: number;
    /** False when the container is a column or wraps, so entries do not compete for width. */
    readonly horizontal: boolean;
}
export declare function footerRequiredWidth(count: number): number;
/** `wide` only says the sidebar is expanded; whether a label fits is decided by the row. */
export declare function footerForm(wide: boolean, row: FooterRow | undefined): FooterForm;
/** Track the form of one footer entry as the sidebar resizes and neighbours come and go. */
export declare function useFooterForm(ref: RefObject<HTMLElement | null>, wide: boolean): FooterForm;
//# sourceMappingURL=footer.d.ts.map
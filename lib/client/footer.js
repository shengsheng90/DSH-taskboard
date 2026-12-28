import { useLayoutEffect, useState } from 'react';
/** Capacity rule shared by `sidebar.footer.action` plugins (community convention, not a Host API):
 *  every entry derives the same all-or-nothing answer from the entry count and the row width. */
const LABEL_BOX = 112;
const ENTRY_GAP = 4;
const ROW_PADDING = 16;
const LABEL_ENTRY_LIMIT = 2;
export function footerRequiredWidth(count) {
    return count * LABEL_BOX + (count - 1) * ENTRY_GAP + ROW_PADDING;
}
/** `wide` only says the sidebar is expanded; whether a label fits is decided by the row. */
export function footerForm(wide, row) {
    if (!wide)
        return 'icon';
    if (row === undefined)
        return 'solo';
    if (!row.horizontal)
        return 'stacked';
    if (row.count > LABEL_ENTRY_LIMIT || !(row.width >= footerRequiredWidth(row.count)))
        return 'icon';
    return row.count > 1 ? 'shared' : 'solo';
}
/** Nearest flex ancestor. Slot anchors are `display: contents`, so they have no box to measure. */
function findFooterRow(entry) {
    for (let node = entry.parentElement; node !== null && node !== document.body; node = node.parentElement) {
        if (getComputedStyle(node).display.endsWith('flex'))
            return node;
    }
    return undefined;
}
/** Expand `display: contents` before excluding our own branch: all entries share one slot anchor. */
function countNeighbours(container, entry) {
    let count = 0;
    for (const child of container.children) {
        const style = getComputedStyle(child);
        if (style.display === 'contents') {
            count += countNeighbours(child, entry);
            continue;
        }
        if (child.contains(entry) || style.position === 'fixed' || style.position === 'absolute')
            continue;
        const box = child.getBoundingClientRect();
        if (box.width > 0 && box.height > 0)
            count += 1;
    }
    return count;
}
function measureFooterRow(row, entry) {
    const style = getComputedStyle(row);
    return {
        count: 1 + countNeighbours(row, entry),
        width: row.clientWidth,
        horizontal: style.flexDirection.startsWith('row') && style.flexWrap === 'nowrap',
    };
}
/** Track the form of one footer entry as the sidebar resizes and neighbours come and go. */
export function useFooterForm(ref, wide) {
    const [row, setRow] = useState();
    useLayoutEffect(() => {
        const entry = ref.current;
        const element = entry === null ? undefined : findFooterRow(entry);
        if (!wide || entry === null || element === undefined) {
            setRow(undefined);
            return;
        }
        const measure = () => {
            const next = measureFooterRow(element, entry);
            // Our own class change is observed too; keeping the old object stops that from looping.
            setRow(current => current !== undefined && current.count === next.count && current.width === next.width
                && current.horizontal === next.horizontal ? current : next);
        };
        measure();
        const resize = new ResizeObserver(measure);
        resize.observe(element);
        const mutation = new MutationObserver(measure);
        mutation.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
        window.addEventListener('resize', measure);
        return () => {
            resize.disconnect();
            mutation.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, [ref, wide]);
    return footerForm(wide, row);
}
//# sourceMappingURL=footer.js.map
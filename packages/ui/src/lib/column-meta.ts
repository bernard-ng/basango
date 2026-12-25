/** Amounts and counts line up on the right, head and cells alike. */
export const endAlignedColumn = { align: "end" } as const;

/** The column that names the row takes the room the others leave, on one line. Give it to one column of each list. */
export const fillColumn = { width: "fill" } as const;

/** Two columns share that room. One of them takes it all when the other is hidden. */
export const halfColumn = { width: "half" } as const;

export function helpRow(cmd, what, width) {
    if (!what)
        return `  ${cmd}`;
    return cmd.length < width ? `  ${cmd.padEnd(width)}${what}` : `  ${cmd}\n  ${' '.repeat(width)}${what}`;
}

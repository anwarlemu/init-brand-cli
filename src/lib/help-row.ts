export function helpRow(cmd: string, what: string, width: number): string {
	if (!what) return `  ${cmd}`;
	return cmd.length < width ? `  ${cmd.padEnd(width)}${what}` : `  ${cmd}\n  ${' '.repeat(width)}${what}`;
}

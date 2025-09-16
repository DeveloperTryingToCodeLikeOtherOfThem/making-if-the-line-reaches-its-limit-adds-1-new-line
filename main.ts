namespace text {
    export function extraLine(line: string, maxLength = 20): string[] {
        const lines: string[] = [];
        let current = line;

        while (current.length > maxLength) {
            lines.push(current.slice(0, maxLength));
            current = current.slice(maxLength);
        }

        if (current.length > 0) lines.push(current);

        return lines;
    }
}

// Usage:
let splitLines = text.extraLine("This is a very long line that should be split", 20);
let image2 = image.create(160, 120);

for (let i = 0; i < splitLines.length; i++) {
    // 6 is the vertical starting offset for the first line
    // 10 is approx. line height (adjust if needed)
    image2.print(splitLines[i], 0, 6 + i * 10);
}

sprites.create(image2)
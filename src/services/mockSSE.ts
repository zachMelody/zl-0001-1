export class MockSSEService {
  private speed: number = 15;
  private abortController: AbortController | null = null;
  private isRunning: boolean = false;

  setSpeed(speed: number): void {
    this.speed = Math.max(1, speed);
  }

  getSpeed(): number {
    return this.speed;
  }

  async stream(
    content: string,
    onChunk: (chunk: string) => void,
    onComplete: () => void
  ): Promise<void> {
    this.abortController = new AbortController();
    this.isRunning = true;

    const chunks = this.splitContent(content);

    for (const chunk of chunks) {
      if (this.abortController?.signal.aborted) {
        break;
      }

      await this.delay(this.speed);
      onChunk(chunk);
    }

    if (!this.abortController?.signal.aborted) {
      onComplete();
    }

    this.isRunning = false;
  }

  private splitContent(content: string): string[] {
    const chunks: string[] = [];
    const lines = content.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (this.isTableLine(line)) {
        for (const char of line) {
          chunks.push(char);
        }
      } else if (this.isCodeFence(line)) {
        chunks.push(line);
      } else if (this.isHeading(line)) {
        chunks.push(line);
      } else {
        for (const char of line) {
          chunks.push(char);
        }
      }

      if (i < lines.length - 1) {
        chunks.push('\n');
      }
    }

    return chunks;
  }

  private isTableLine(line: string): boolean {
    const trimmed = line.trim();
    return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2;
  }

  private isCodeFence(line: string): boolean {
    return line.trim().startsWith('```');
  }

  private isHeading(line: string): boolean {
    return /^#{1,6}\s/.test(line.trim());
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(resolve, ms);

      if (this.abortController) {
        this.abortController.signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new Error('Aborted'));
        }, { once: true });
      }
    });
  }

  abort(): void {
    if (this.abortController) {
      this.abortController.abort();
    }
    this.isRunning = false;
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }
}

export const mockSSE = new MockSSEService();

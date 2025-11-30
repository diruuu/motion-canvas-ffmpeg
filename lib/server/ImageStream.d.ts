import { Readable } from 'stream';
export declare class ImageStream extends Readable {
    private size;
    private queue;
    constructor(size: {
        x: number;
        y: number;
    });
    pushImage(readable: Readable | null): Promise<void>;
    _read(): void;
}
//# sourceMappingURL=ImageStream.d.ts.map
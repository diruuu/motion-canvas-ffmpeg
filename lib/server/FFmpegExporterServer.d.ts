import type { RendererResult, RendererSettings, Sound } from "@motion-canvas/core";
import type { PluginConfig } from "@motion-canvas/vite-plugin";
import { Readable } from "stream";
export interface FFmpegExporterSettings extends RendererSettings {
    audio?: string;
    audioOffset?: number;
    sounds: Sound[];
    duration: number;
    fastStart: boolean;
    includeAudio: boolean;
    audioSampleRate: number;
}
/**
 * The server-side implementation of the FFmpeg video exporter.
 */
export declare class FFmpegExporterServer {
    private readonly config;
    private readonly stream;
    private readonly command;
    private readonly promise;
    constructor(settings: FFmpegExporterSettings, config: PluginConfig);
    start(): Promise<void>;
    handleFrame(req: Readable): Promise<void>;
    end(result: RendererResult): Promise<void>;
}
//# sourceMappingURL=FFmpegExporterServer.d.ts.map
import { PluginConfig } from '@motion-canvas/vite-plugin';
import { ViteDevServer } from 'vite';
/**
 * A simple bridge between the FFmpegExporterServer and FFmpegExporterClient.
 *
 * @remarks
 * This class lets the client exporter invoke methods on the server and receive
 * responses using a simple Promise-based API.
 */
export declare class FFmpegBridge {
    private readonly server;
    private readonly config;
    private process;
    constructor(server: ViteDevServer, config: PluginConfig);
    private handleRequest;
    private handleMessage;
    private respondSuccess;
    private respondError;
}
//# sourceMappingURL=FFmpegBridge.d.ts.map
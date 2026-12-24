import { AsciinemaOptions } from './types.js';
import { QuartzTransformerPlugin, QuartzEmitterPlugin } from '@quartz-community/types';
export { QuartzEmitterPlugin, QuartzTransformerPlugin } from '@quartz-community/types';
import 'asciinema-player';

declare const AsciinemaTransformer: QuartzTransformerPlugin<Partial<AsciinemaOptions>>;

declare const AsciinemaEmitter: QuartzEmitterPlugin;

export { AsciinemaEmitter, AsciinemaOptions, AsciinemaTransformer };

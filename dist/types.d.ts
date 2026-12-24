import { Options, Player } from 'asciinema-player';

/**
 * All options including custom stylesheet definition
 * ```
 * style: "border: 1px solid var(--lightgray) !important;" # add border
 * ```
 **/
interface AsciinemaOptions extends Options {
    style?: string;
}
/**
 * Options passed in markdown frontmatter. See example below
 * ```yaml
 * ---
 * asciinema:
 *   terminalFontFamily: "'FiraCode Nerd Font', monospace"
 *   theme: "dracula"
 *   loop: true
 *   autoplay: true
 * created: 2026-07-08
 * title: "Example note"
 * ---
 * ```
 **/
interface AsciinemaFrontmatterOptions {
    asciinema?: AsciinemaOptions | boolean;
}
interface AsciinemaPlayer {
    player: Player;
    container: Element;
}
interface AsciinemaRuntime {
    players: Array<Player>;
}

export type { AsciinemaFrontmatterOptions, AsciinemaOptions, AsciinemaPlayer, AsciinemaRuntime };

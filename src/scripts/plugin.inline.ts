import type { AsciinemaOptions, AsciinemaPlayer as PlayerType } from "../types";

import * as AsciinemaPlayer from "asciinema-player";

let players: Array<PlayerType> = [];
let visibilityCleanups: Array<() => void> = [];

function asciinemaClose() {
  visibilityCleanups.forEach((cleanup) => cleanup());
  visibilityCleanups = [];
  players.forEach(({ player }) => player.dispose());
  players = [];
}

function observeAutoplay(player: PlayerType["player"], container: Element) {
  let active = true;
  let visible = false;
  let playback = Promise.resolve();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const nextVisible = entry.isIntersecting && entry.intersectionRatio > 0;
      if (!active || nextVisible === visible) continue;
      visible = nextVisible;
      // Serialize commands so leaving the viewport also pauses a pending play().
      playback = playback
        .then(async () => {
          if (!active) return;
          if (visible) await player.play();
          else await player.pause();
        })
        .catch((error: unknown) => {
          if (active) console.warn("[Asciinema] Failed to update playback", error);
        });
    }
  });
  observer.observe(container);
  visibilityCleanups.push(() => {
    active = false;
    observer.disconnect();
  });
}

function asciinemaLoad() {
  document.querySelectorAll("[data-asciinema-cast]").forEach((container: Element) => {
    if (container.hasChildNodes()) return;

    const castAttribute = container.getAttribute("data-asciinema-cast");
    const optionsAttribute = container.getAttribute("data-asciinema-options");

    if (castAttribute) {
      let options: AsciinemaOptions = {};
      try {
        if (optionsAttribute) {
          options = JSON.parse(optionsAttribute);
        }
      } catch {
        console.warn("[Asciinema] Failed to parse Asciinema player options");
      }
      const player = AsciinemaPlayer.create(castAttribute, container as HTMLElement, {
        ...options,
        autoplay: false,
      });
      players.push({ player, container });
      if (options.autoplay) observeAutoplay(player, container);
    }
  });
}

function asciinemaMain() {
  asciinemaClose();
  asciinemaLoad();
  window.addCleanup(asciinemaClose);
}

document.addEventListener("nav", asciinemaMain);
document.addEventListener("render", asciinemaMain);

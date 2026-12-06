import ep001 from './ep001.json' with {type: 'json'};

type SceneBase = {
  seconds: number;
  dataRole: "verified" | "analysis" | "question";
  kicker: string;
  title: string;
  body: string;
  caption: string;
  status: string;
  sources: string[];
};

export type ChartRow = {label: string; total: number; dataCenter: number};
export type Card = {title: string; body: string; tag: string};
export type SceneData = SceneBase & (
  {kind: 'headline'} | {kind: 'chart'; rows: ChartRow[]} | {kind: 'cards'; cards: Card[]}
);
export type Episode = {label: string; date: string; scenes: SceneData[]};

export const fps = 30;
export const size = {width: 1920, height: 1080};
export const episode = ep001 as Episode;

export function getTimeline(scenes: SceneData[], frameRate: number) {
  let from = 0;
  return scenes.map((scene) => {
    const durationInFrames = scene.seconds * frameRate;
    const segment = {scene, from, durationInFrames};
    from += durationInFrames;
    return segment;
  });
}

export function getDuration(scenes: SceneData[], frameRate: number) {
  return getTimeline(scenes, frameRate).reduce((sum, entry) => sum + entry.durationInFrames, 0);
}

export function validateEpisode(value: Episode): void {
  for (const scene of value.scenes) {
    const validRole = ['verified', 'analysis', 'question'].includes(scene.dataRole);
    const validSources = scene.sources.length > 0 && scene.sources.every((id) => /^S\d+$/.test(id));
    if (!validRole || !validSources || !scene.caption || !Number.isInteger(scene.seconds) || scene.seconds < 1) {
      throw new Error('Invalid scene or unverified data: ' + scene.title);
    }
    if (scene.kind === 'chart') {
      const validRows = scene.rows.length > 0 && scene.rows.every(({total, dataCenter}) =>
        Number.isFinite(total) && Number.isFinite(dataCenter) && total > 0 && dataCenter >= 0 && dataCenter <= total);
      if (scene.dataRole !== 'verified' || !validRows) {
        throw new Error('Chart requires verified values: ' + scene.title);
      }
    }
  }
}

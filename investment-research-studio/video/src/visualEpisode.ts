import data from './ep002.json' with {type: 'json'};

export const kinds = ['stack', 'routes', 'gates', 'economics', 'verdict'] as const;
export type VisualScene = {kind: typeof kinds[number]; seconds: number; title: string; sources: string[]; status: string; captions: {at: number; text: string}[]};
export type VisualEpisode = {label: string; date: string; scenes: VisualScene[]};
export const visualEpisode = data as VisualEpisode;
export function validateVisualEpisode(value: VisualEpisode) {
  if (!value || !Array.isArray(value.scenes) || value.scenes.length === 0) throw new Error('Missing visual scenes');
  for (const scene of value.scenes) {
    if (!kinds.includes(scene.kind) || !Number.isInteger(scene.seconds) || scene.seconds < 1 ||
      !scene.title?.trim() || !scene.status?.trim() || !scene.sources?.length ||
      !scene.sources.every(id => /^S\d+$/.test(id)) || !scene.captions?.length || scene.captions[0].at !== 0 ||
      !scene.captions.every((cue, i) => Number.isInteger(cue.at) && cue.at >= 0 && cue.at < scene.seconds && cue.text.trim() && (i === 0 || cue.at > scene.captions[i - 1].at))) {
      throw new Error('Invalid visual scene or unverified placeholder');
    }
    // Diagrams accept no quantitative series. Benchmarks require a separate verified-data schema.
    if (['rows', 'values', 'dataRole'].some(key => key in scene)) throw new Error('Quantitative or mock data is unsupported in diagrams');
  }
}
export function visualTimeline(value: VisualEpisode, fps = 30) {
  validateVisualEpisode(value);
  let from = 0;
  return value.scenes.map(scene => {
    const item = {scene, from, durationInFrames: scene.seconds * fps};
    from += item.durationInFrames;
    return item;
  });
}

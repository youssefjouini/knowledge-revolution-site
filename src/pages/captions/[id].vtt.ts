/**
 * Subtitles for the demo videos: browsers only read WebVTT, so every public/videos/*.srt
 * is converted at build time and served as /captions/<name>.vtt (see src/data/act.ts).
 */
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';

const dir = path.join(process.cwd(), 'public', 'videos');

export const getStaticPaths = (() => {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.srt'))
    .map((f) => ({ params: { id: f.slice(0, -4) }, props: { file: path.join(dir, f) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const srt = fs.readFileSync(props.file as string, 'utf-8').replace(/^﻿/, '').replace(/\r/g, '');
  const vtt = 'WEBVTT\n\n' + srt.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
  return new Response(vtt, { headers: { 'Content-Type': 'text/vtt; charset=utf-8' } });
};

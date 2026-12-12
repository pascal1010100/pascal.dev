export const opticalProfiles = [
  { roughness: .47, metallic: .08, iridescence: 0, coat: .18 },
  { roughness: .23, metallic: .94, iridescence: 0, coat: .24 },
  { roughness: .29, metallic: .08, iridescence: .78, coat: .68 },
] as const;

export function opticalProfile(value: number) {
  const v = Number.isFinite(value) ? Math.max(0, Math.min(2, value)) : 0;
  const a = opticalProfiles[Math.floor(v)], b = opticalProfiles[Math.ceil(v)];
  const f = v - Math.floor(v);
  return {
    roughness: a.roughness + (b.roughness - a.roughness) * f,
    metallic: a.metallic + (b.metallic - a.metallic) * f,
    iridescence: a.iridescence + (b.iridescence - a.iridescence) * f,
    coat: a.coat + (b.coat - a.coat) * f,
  };
}

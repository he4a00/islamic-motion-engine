export {
  AtmosphereBackdrop,
  AtmosphereForeground,
  type AtmosphereRigProps,
} from "./AtmosphereRig";

export {
  LightRigProvider,
  STYLE_DEFAULT_LIGHTS,
  blendResolvedLight,
  computeShadowGeometry,
  inferSceneLight,
  resolveLight,
  useLight,
  type ResolvedLight,
  type ShadowGeometry,
} from "./LightRig";

export {
  ArchitecturalWall,
  BirdFlock,
  CloudBank,
  CrowdBand,
  LanternGlow,
  MarketAwning,
  MountainRidge,
  OliveGroveTree,
  PalmCluster,
  PapyrusReeds,
  SandDunes,
  StarField,
  StoneArch,
  TorchBrazier,
  VolumetricBeam,
  WaterRipple,
  type ArchitecturalWallProps,
  type BirdFlockProps,
  type CloudBankProps,
  type CrowdBandProps,
  type LanternGlowProps,
  type MarketAwningProps,
  type MountainRidgeProps,
  type OliveGroveTreeProps,
  type PalmClusterProps,
  type PapyrusReedsProps,
  type SandDunesProps,
  type StarFieldProps,
  type StoneArchProps,
  type TorchBrazierProps,
  type VolumetricBeamProps,
  type WaterRippleProps,
} from "./primitives";

export { WeatherOverlay, type WeatherOverlayProps } from "./WeatherRig";

export {
  ASSET_CATALOG,
  getAssetByKind,
  searchAssets,
  type AssetCatalogEntry,
  type AssetEra,
  type AssetSearchFilter,
  type AssetType,
} from "./catalog";

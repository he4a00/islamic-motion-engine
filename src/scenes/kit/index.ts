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
  CloudBank,
  LanternGlow,
  PalmCluster,
  SandDunes,
  StarField,
  StoneArch,
  VolumetricBeam,
  WaterRipple,
  type ArchitecturalWallProps,
  type CloudBankProps,
  type LanternGlowProps,
  type PalmClusterProps,
  type SandDunesProps,
  type StarFieldProps,
  type StoneArchProps,
  type VolumetricBeamProps,
  type WaterRippleProps,
} from "./primitives";

export {
  ASSET_CATALOG,
  getAssetByKind,
  searchAssets,
  type AssetCatalogEntry,
  type AssetEra,
  type AssetSearchFilter,
  type AssetType,
} from "./catalog";

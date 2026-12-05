import type { FC } from "react";
import { BedouinTent } from "./bedouinTent";
import { Bowl } from "./bowl";
import { Camel } from "./camel";
import { ClayJars } from "./clayJars";
import { Column } from "./column";
import { CoolFire } from "./coolFire";
import { CouncilDais } from "./councilDais";
import { Cradle } from "./cradle";
import { Dais } from "./dais";
import { ElevenPlanets } from "./elevenPlanets";
import { FlameBrazier } from "./flameBrazier";
import { FourBirds } from "./fourBirds";
import { GroundTomb } from "./groundTomb";
import { Hoopoe } from "./hoopoe";
import { Horse } from "./horse";
import { KaabaFoundation } from "./kaabaFoundation";
import { Lamp } from "./lamp";
import { PalacePillars } from "./palacePillars";
import { PalmTree } from "./palmTree";
import { PrayerRug } from "./prayerRug";
import { QuranStand } from "./quranStand";
import { Rug } from "./rug";
import { SacrificialRam } from "./sacrificialRam";
import { Sheep } from "./sheep";
import { ShipVessel } from "./shipVessel";
import { SkeletalTombs } from "./skeletalTombs";
import { BanquetTable } from "./banquetTable";
import { SoftenedIron } from "./softenedIron";
import { ChainmailArmor } from "./chainmailArmor";
import { MoltenCopperSpring } from "./moltenCopperSpring";
import { GuardianBlaze } from "./guardianBlaze";
import { StoneAltar } from "./stoneAltar";
import { TempleRuins } from "./templeRuins";
import { Throne } from "./throne";
import { TreasureChest } from "./treasureChest";
import type { PropProps } from "./types";
import { WaterWell } from "./waterWell";
import { Whale } from "./whale";
import { GoodPalmTree } from "./goodPalmTree";
import { SubterraneanRoots } from "./subterraneanRoots";
import { DateFruitClusters } from "./dateFruitClusters";
import { DesertVegetation } from "./desertVegetation";
import { CosmicSun } from "./cosmicSun";
import { CosmicMoon } from "./cosmicMoon";
import { CosmicEarthLimb } from "./cosmicEarthLimb";
import { CelestialVaultArch } from "./celestialVaultArch";
import { HumanSoulDuality } from "./humanSoulDuality";
import { MiracleSheCamel } from "./miracleSheCamel";
import { ThamudRockCity } from "./thamudRockCity";
import { OliveTree } from "./oliveTree";
import { HangingLantern } from "./hangingLantern";
import { CrescentMoon } from "./crescentMoon";
import { FigTree } from "./figTree";
import { CrowdLayer } from "./crowdLayer";
import { AntQueen } from "./antQueen";
import { AntWorker } from "./antWorker";
import { AntColonyMound } from "./antColonyMound";
import { RoyalBanner } from "./royalBanner";
import { DetailedEagle } from "./detailedEagle";
import { EmptyHourglass } from "./emptyHourglass";
import { ResurrectionTrumpet } from "./resurrectionTrumpet";
import { DetailedDonkey } from "./detailedDonkey";
import {
  CampProvisions,
  WolfSilhouette,
  BloodyShirtProp,
  WellBucketRope,
  SilverDirhamsProp,
  TearDrops,
} from "./YusufStoryProps";
import {
  DustyMushafProp,
  DescendingScrollsHeartProp,
  ShatteringFalsehoodProp,
} from "./FurqanStoryProps";
import {
  LuminousKitabProp,
  InfantNoorHalo,
} from "./MaryamStoryProps";
import {
  BabylonianIdolWorkbench,
  BabylonianIdolPlinth,
  ThreateningStone,
  PropheticLineageNoor,
} from "./IbrahimMaryamProps";
import {
  WovenSleepingMat,
  SoulAscentNoor,
  LifespanSundialArc,
  RecordedDeedsScroll,
} from "./AnamSleepDeathProps";
import {
  AntediluvianSundialPillar,
  DeflectedNoorWaves,
  HeavyTimberDoorway,
  MercyRainSprouts,
} from "./NuhDaawahProps";
import {
  OverflowingWealthChest,
  CelestialScrollLedger,
  CarvedStoneIdol,
  CaravanCamelProp,
} from "./MaryamWealthProps";
import {
  CrumblingBoneProp,
  StoneCairnMarker,
  PrimordialClaySwirl,
  AbyssalChasmFlames,
  HellChainsProp,
  JudgmentLightBeam,
  SiratBridgeProp,
} from "./MaryamResurrectionProps";
import { CosmicScalesProp } from "./MaarijStoryProps";
import { FortifiedCityGateProp } from "./MaidahStoryProps";
import {
  EyesPerceptionProp,
  TwoPathsRidgeProp,
  BrokenShacklesProp,
  CharityBreadBasketProp,
} from "./BaladStoryProps";
import {
  SakhkhahShockwaveProp,
  NoorGardenCanopyProp,
  AshGloomShroudProp,
} from "./AbasaStoryProps";
import {
  HeavenFloodgatesProp,
  EarthSpringGeyserProp,
  CollidingDelugeProp,
} from "./QamarStoryProps";
import {
  CliffEdgeLedgeProp,
  ProsperityHarvestProp,
  SilentStoneIdolProp,
  ShatteredScalesProp,
} from "./HajjStoryProps";
import {
  DuhaOilLanternProp,
  DuhaShelterCanopyProp,
  DuhaBreadWaterProp,
  DuhaMountainDovesProp,
  DuhaCaravanCamelsProp,
  DuhaCourtyardStepsProp,
} from "./DuhaStoryProps";
import {
  FussilatSundialProp,
  SunDiscPedestalProp,
  MoonCrescentPedestalProp,
} from "./FussilatStoryProps";
import {
  JoinedEclipseOrbProp,
  ShatteredRefugeProp,
  DeedsLedgerProp,
  CaveHiraLampProp,
} from "./QiyamahStoryProps";
import {
  MizanBeamScale,
  ReedRiverCradle,
  BrassAstrolabe,
  SandHourglass,
  LateenDhow,
  CaravanCamelRig,
  BrassOilLampStand,
  QuillScrollDesk,
} from "./expansionProps";
import {
  SevenEarWheatSheaf,
  MihrabStoneNiche,
  WoodenArkProw,
  CarvedWellPulley,
  StoneMilestones,
  BrassIncenseCenser,
  PalmDateHarvestBasket,
  ScrollShelfBay,
  HarborBeaconBrazier,
  CrescentCompassDial,
} from "./expansionPropsV2";
import {
  FlyingHoopoeRig,
  DivingWhaleRig,
  WalkingSheCamelRig,
  MarchingAntColumnRig,
  SoaringRavenRig,
  CaravanHorizonRig,
} from "../creatures";

export const PROP_COMPONENTS: Record<string, FC<PropProps>> = {
  column: Column,
  dais: Dais,
  elevenPlanets: ElevenPlanets as FC<PropProps>,
  throne: Throne,
  rug: Rug,
  prayerRug: PrayerRug,
  lamp: Lamp,
  bowl: Bowl,
  cradle: Cradle as FC<PropProps>,
  quranStand: QuranStand,
  palmTree: PalmTree,
  goodPalmTree: GoodPalmTree as FC<PropProps>,
  subterraneanRoots: SubterraneanRoots as FC<PropProps>,
  dateFruitClusters: DateFruitClusters as FC<PropProps>,
  desertVegetation: DesertVegetation as FC<PropProps>,
  cosmicSun: CosmicSun as FC<PropProps>,
  cosmicMoon: CosmicMoon as FC<PropProps>,
  cosmicEarthLimb: CosmicEarthLimb as FC<PropProps>,
  celestialVaultArch: CelestialVaultArch as FC<PropProps>,
  humanSoulDuality: HumanSoulDuality as FC<PropProps>,
  miracleSheCamel: MiracleSheCamel as FC<PropProps>,
  thamudRockCity: ThamudRockCity as FC<PropProps>,
  oliveTree: OliveTree,
  hangingLantern: HangingLantern,
  crescentMoon: CrescentMoon,
  figTree: FigTree,
  crowdLayer: CrowdLayer as FC<PropProps>,
  flameBrazier: FlameBrazier,
  stoneAltar: StoneAltar,
  camel: Camel,
  sheep: Sheep,
  hoopoe: Hoopoe,
  whale: Whale,
  horse: Horse,
  bedouinTent: BedouinTent,
  waterWell: WaterWell,
  clayJars: ClayJars,
  kaabaFoundation: KaabaFoundation,
  palacePillars: PalacePillars,
  shipVessel: ShipVessel,
  treasureChest: TreasureChest,
  coolFire: CoolFire,
  templeRuins: TempleRuins,
  sacrificialRam: SacrificialRam,
  fourBirds: FourBirds,
  councilDais: CouncilDais,
  skeletalTombs: SkeletalTombs,
  banquetTable: BanquetTable,
  groundTomb: GroundTomb as FC<PropProps>,
  softenedIron: SoftenedIron as FC<PropProps>,
  chainmailArmor: ChainmailArmor as FC<PropProps>,
  moltenCopperSpring: MoltenCopperSpring as FC<PropProps>,
  guardianBlaze: GuardianBlaze as FC<PropProps>,
  antQueen: AntQueen,
  antWorker: AntWorker,
  antColonyMound: AntColonyMound,
  royalBanner: RoyalBanner,
  detailedEagle: DetailedEagle,
  emptyHourglass: EmptyHourglass,
  resurrectionTrumpet: ResurrectionTrumpet,
  detailedDonkey: DetailedDonkey,
  campProvisions: CampProvisions,
  wolfSilhouette: WolfSilhouette,
  bloodyShirtProp: BloodyShirtProp,
  wellBucketRope: WellBucketRope,
  silverDirhamsProp: SilverDirhamsProp,
  tearDrops: TearDrops,
  dustyMushafProp: DustyMushafProp,
  descendingScrollsHeartProp: DescendingScrollsHeartProp,
  shatteringFalsehoodProp: ShatteringFalsehoodProp,
  luminousKitabProp: LuminousKitabProp,
  infantNoorHalo: InfantNoorHalo,
  cosmicScalesProp: CosmicScalesProp,
  fortifiedCityGateProp: FortifiedCityGateProp,
  eyesPerception: EyesPerceptionProp,
  twoPathsRidge: TwoPathsRidgeProp,
  brokenShackles: BrokenShacklesProp,
  charityBreadBasket: CharityBreadBasketProp,
  sakhkhahShockwave: SakhkhahShockwaveProp,
  noorGardenCanopy: NoorGardenCanopyProp,
  ashGloomShroud: AshGloomShroudProp,
  heavenFloodgates: HeavenFloodgatesProp,
  earthSpringGeyser: EarthSpringGeyserProp,
  collidingDeluge: CollidingDelugeProp,
  cliffEdgeLedge: CliffEdgeLedgeProp,
  prosperityHarvest: ProsperityHarvestProp,
  silentStoneIdol: SilentStoneIdolProp,
  shatteredScales: ShatteredScalesProp,
  duhaOilLantern: DuhaOilLanternProp,
  duhaShelterCanopy: DuhaShelterCanopyProp,
  duhaBreadWater: DuhaBreadWaterProp,
  duhaMountainDoves: DuhaMountainDovesProp,
  duhaCaravanCamels: DuhaCaravanCamelsProp,
  duhaCourtyardSteps: DuhaCourtyardStepsProp,
  fussilatSundial: FussilatSundialProp,
  sunDiscPedestal: SunDiscPedestalProp,
  moonCrescentPedestal: MoonCrescentPedestalProp,
  babylonianIdolWorkbench: BabylonianIdolWorkbench,
  babylonianIdolPlinth: BabylonianIdolPlinth,
  threateningStone: ThreateningStone,
  propheticLineageNoor: PropheticLineageNoor,
  wovenSleepingMat: WovenSleepingMat,
  soulAscentNoor: SoulAscentNoor,
  lifespanSundialArc: LifespanSundialArc,
  recordedDeedsScroll: RecordedDeedsScroll,
  antediluvianSundialPillar: AntediluvianSundialPillar,
  deflectedNoorWaves: DeflectedNoorWaves,
  heavyTimberDoorway: HeavyTimberDoorway,
  mercyRainSprouts: MercyRainSprouts,
  overflowingWealthChest: OverflowingWealthChest,
  celestialScrollLedger: CelestialScrollLedger,
  carvedStoneIdol: CarvedStoneIdol,
  caravanCamelProp: CaravanCamelProp,
  crumblingBoneProp: CrumblingBoneProp,
  stoneCairnMarker: StoneCairnMarker,
  primordialClaySwirl: PrimordialClaySwirl,
  abyssalChasmFlames: AbyssalChasmFlames,
  hellChainsProp: HellChainsProp,
  judgmentLightBeam: JudgmentLightBeam,
  siratBridgeProp: SiratBridgeProp,
  joinedEclipseOrb: JoinedEclipseOrbProp,
  shatteredRefuge: ShatteredRefugeProp,
  deedsLedger: DeedsLedgerProp,
  caveHiraLamp: CaveHiraLampProp,
  mizanBeamScale: MizanBeamScale,
  reedRiverCradle: ReedRiverCradle,
  brassAstrolabe: BrassAstrolabe,
  sandHourglass: SandHourglass,
  lateenDhow: LateenDhow,
  caravanCamelRig: CaravanCamelRig,
  brassOilLampStand: BrassOilLampStand,
  quillScrollDesk: QuillScrollDesk,
  sevenEarWheatSheaf: SevenEarWheatSheaf,
  mihrabStoneNiche: MihrabStoneNiche,
  woodenArkProw: WoodenArkProw,
  carvedWellPulley: CarvedWellPulley,
  stoneMilestones: StoneMilestones,
  brassIncenseCenser: BrassIncenseCenser,
  palmDateHarvestBasket: PalmDateHarvestBasket,
  scrollShelfBay: ScrollShelfBay,
  harborBeaconBrazier: HarborBeaconBrazier,
  crescentCompassDial: CrescentCompassDial,
  flyingHoopoeRig: FlyingHoopoeRig,
  divingWhaleRig: DivingWhaleRig,
  walkingSheCamelRig: WalkingSheCamelRig,
  marchingAntColumnRig: MarchingAntColumnRig,
  soaringRavenRig: SoaringRavenRig,
  caravanHorizonRig: CaravanHorizonRig,
};

export type { PropProps };

import type { FC } from "react";
import { BabylonCourtSet } from "./babylon-court";
import { CelestialSet } from "./celestial";
import { CosmicMonotheismSet } from "./cosmic-monotheism";
import { CosmicSunriseSet } from "./cosmic-sunrise";
import { CourtyardSet } from "./courtyard";
import { DelugeSet } from "./deluge";
import { DukhanSet } from "./dukhan";
import { EarthSet } from "./earth";
import { GardenSet } from "./garden";
import { HellfireSet } from "./hellfire";
import { IbrahimFireSet } from "./ibrahim-fire-set";
import { InteriorSet } from "./interior";
import { NatureLifeDeathSet } from "./nature-life-death";
import { OceanSet } from "./ocean";
import { CelestialDescentSet } from "./celestial-descent";
import { HighestHorizonSet } from "./highest-horizon";
import { MeccaNightSet } from "./mecca-night";
import { MountSinaiAftermathSet } from "./mount-sinai-aftermath";
import { MountSinaiNightSet } from "./mount-sinai-night";
import { MountainTajalliCrumbleSet } from "./mountain-tajalli-crumble";
import { CosmicHeavensHorizonSet } from "./cosmic-heavens-horizon";
import { CosmicFireShuwadhSet } from "./cosmic-fire-shuwadh";
import { CosmicSubmissionSet } from "./cosmic-submission";
import { PharaohCourtSet } from "./pharaoh-court";
import { PortraitSet } from "./portrait";
import { SanctuarySet } from "./sanctuary";
import { ShebaCourtSet } from "./sheba-court";
import { ShebaSunTempleSet } from "./sheba-sun-temple";
import { ShoreSet } from "./shore";
import { SkySet } from "./sky";
import { SolomonCourtSet } from "./solomon-court";
import type { SceneSetProps } from "./types";
import { WhaleSet } from "./whale";
import { YusufDreamSet } from "./yusuf-dream-set";
import { MuminunMalaSet } from "./muminun-mala-set";
import { SabaMiraclesSet } from "./saba-miracles-set";
import { IbrahimTreeSet } from "./ibrahim-tree-set";
import { SurahShamsSet } from "./surah-shams-set";
import { CaveSanctuarySet } from "./cave-sanctuary";
import { PartedSeaSet } from "./parted-sea";
import {
  SulaimanAerialValleySet,
  SulaimanArmyPanoramaSet,
  AntWormsEyeSet,
  AntCityCutawaySet,
  SulaimanHaltRidgeSet,
  SulaimanSkywardDuaSet,
} from "./sulaiman-ants-set";
import {
  BarzakhDeathbedChamberSet,
  BarzakhPleaThresholdSet,
  BarzakhMissedDeedsSet,
  BarzakhKallaSealSet,
  BarzakhWallRealmSet,
  SurResurrectionHornSet,
  JudgmentSeveredTiesSet,
} from "./muminun-barzakh-set";
import {
  YaqoubEveningCourtyardSet,
  CanaaniteWildernessRaceSet,
  WolfShadowThicketSet,
  DesertWellCaravanSet,
  DesertWellCutawaySet,
  CaravanTentSecretSet,
  DesertTradeOutskirtsSet,
} from "./yusuf-well-rescue-set";
import {
  JudgmentCrossroadsSet,
  WorldlyDistractionFlashbackSet,
  NeglectedMushafSanctuarySet,
  MockersConfrontationSet,
  RevelationDescentSkySet,
  JahannamAbyssBridgeSet,
} from "./furqan-regret-set";
import {
  JerusalemSanctuaryCourtyardSet,
  MiracleNoorCourtyardSet,
} from "./maryam-isa-cradle-set";
import {
  IbrahimWorkshopSet,
  IbrahimTwilightRoadSet,
  IbrahimDesertSanctuarySet,
  IbrahimDawnOasisSet,
} from "./ibrahim-maryam-set";
import {
  AnamNightSlumberSet,
  AnamDayAwakeningSet,
  AnamGuardianAngelsSet,
  AnamReturnJudgmentSet,
} from "./anam-sleep-death-set";
import {
  NaziatTammahCalamitySet,
  NaziatTammahRemembranceSet,
  NaziatTammahHellfireExposedSet,
  NaziatTammahTransgressorSet,
  NaziatTammahMirageSet,
  NaziatTammahRefugeSet,
} from "./naziat-tammah-sets";
import {
  MuminunEarthOrbitSet,
  MuminunCanyonContemplationSet,
  MuminunSevenHeavensSet,
  MuminunTaqwaRidgeSet,
  MuminunMalakutDomeSet,
  MuminunDelusionMirrorsSet,
  MuminunTruthPathSet,
  MuminunChaosClashSet,
  MuminunSubhanallahGalaxySet,
} from "./muminun-sovereignty-set";
import {
  ImranDawnCanyonSet,
  ImranOliveStreamSet,
  ImranMoonlitWindowSet,
  ImranDewdropCosmosSet,
  ImranCosmicHarmonySet,
  ImranSanctuaryAbyssSet,
} from "./imran-reflection-set";
import {
  MaarijStormCragsSet,
  MaarijHoardCourtyardSet,
  MaarijPrayerSanctuarySet,
  MaarijCharityMarketSet,
  MaarijJudgmentHorizonSet,
  MaarijAweHellHorizonSet,
} from "./maarij-human-nature-set";
import {
  SinaiCampCityGateSet,
  SinaiTwilightDefianceSet,
} from "./maidah-two-believers-set";
import {
  BaladDuskSanctuarySet,
  BaladForkingPathsSet,
  BaladSteepPassSet,
  BaladLiberationSet,
  BaladFamineCampSet,
  BaladDawnOasisSet,
} from "./balad-aqabah-set";
import {
  AbasaBlastPlainSet,
  AbasaFleeingPlainSet,
  AbasaRadiantFacesSet,
  AbasaAshFacesSet,
} from "./abasa-sakhkhah-set";
import {
  QamarNuhDuaSet,
  QamarHeavenGatesSet,
  QamarEarthSpringsSet,
  QamarDelugeArkSet,
} from "./qamar-noah-deluge-set";
import {
  QiyamahEclipseSet,
  QiyamahRefugeSet,
  QiyamahReckoningSet,
  QiyamahCaveRevelationSet,
} from "./qiyamah-no-escape-sets";
import {
  HajjCliffEdgeSet,
  HajjProsperityEaseSet,
  HajjStormTrialSet,
  HajjIdolRuinsSet,
} from "./hajj-worship-edge-set";
import {
  HijaziWealthCourtyardSet,
  UnseenCelestialLedgerSet,
  SolitaryReckoningPlainSet,
  IdolSanctuarySet,
} from "./maryam-wealth-set";
import {
  DuhaDawnSet,
  DuhaNightCutawaySet,
  DuhaHereafterSet,
  DuhaShelterFlashbackSet,
  DuhaCaveGuidanceSet,
  DuhaProvisionCourtyardSet,
  DuhaCourtyardMorningSet,
} from "./surah-duha-set";
import {
  FussilatNightDayRidgeSet,
  FussilatSunMoonHorizonSet,
  FussilatSunTempleSet,
  FussilatMoonTempleSet,
  FussilatSujoodSanctuarySet,
  FussilatArrogantPrideSet,
  FussilatAngelsTasbihSet,
} from "./fussilat-sujood-set";
import {
  NuhNightDayCallSet,
  NuhPlazaFlightSet,
  NuhTwilightRejectionSet,
  NuhPublicTerraceSet,
  NuhSecretDoorwaySet,
  NuhMercyDawnSet,
} from "./nuh-daawah-set";
import {
  GhafirPharaohCourtSet,
  GhafirNuhFloodSet,
  GhafirAadSandstormSet,
  GhafirThamudCliffsSet,
  GhafirMercyRuinsSet,
  GhafirDayOfCallingSet,
  GhafirFleeingPlainSet,
  GhafirLostVoidSet,
} from "./ghafir-believer-warning-set";
import {
  KahfShipPoorSet,
  KahfShipDefectSet,
  KahfTyrantFleetSet,
  KahfBelievingParentsSet,
  KahfFearShadowSet,
  KahfMercyReplacedSet,
} from "./kahf-khidr-ship-set";
import {
  HijaziBoneValleySet,
  CosmicCreationVoidSet,
  JahannamGatheringBrinkSet,
  SiratAbyssCrossingSet,
} from "./maryam-resurrection-sets";
import {
  LuqmanWisdomPrayerSet,
  LuqmanWisdomMarketSet,
  LuqmanWisdomStormSet,
  LuqmanWisdomSummitSet,
  LuqmanWisdomMarbleSet,
  LuqmanWisdomGardenSet,
  LuqmanWisdomDuskSet,
} from "./luqman-wisdom-set";
import { JannahRiversSet } from "./jannah-rivers";
import { CaveHiraDawnSet } from "./cave-hira-dawn";
import { AncientSouqBazaarSet } from "./ancient-souq-bazaar";
import { MadinahCourtyardSet } from "./madinah-courtyard";
import { NileReedsDawnSet } from "./nile-reeds-dawn";
import { OliveGroveHillsideSet } from "./olive-grove-hillside";
import { MountainCaravanPassSet } from "./mountain-caravan-pass";
import { MizanScalesCosmosSet } from "./mizan-scales-cosmos";
import { MasjidMihrabDawnSet } from "./masjid-mihrab-dawn";
import { KaabaValleyDawnSet } from "./kaaba-valley-dawn";
import { SinaiSacredValleySet } from "./sinai-sacred-valley";
import { DesertOasisPalmsSet } from "./desert-oasis-palms";
import { ShipOpenSeaStormSet } from "./ship-open-sea-storm";
import { HouseOfWisdomLibrarySet } from "./house-of-wisdom-library";
import { VineyardTwoGardensSet } from "./vineyard-two-gardens";
import { HarvestWheatFieldSet } from "./harvest-wheat-field";
import { NightDesertCampSet } from "./night-desert-camp";
import { AncientHarborQuaysideSet } from "./ancient-harbor-quayside";
import { AshabKahfSunArcSet } from "./ashab-kahf-sun-arc";
import { BarrenCrackedEarthSet } from "./barren-cracked-earth";
import { AlAqsaJerusalemDawnSet } from "./al-aqsa-jerusalem-dawn";
import { MadyanWateringWellSet } from "./madyan-watering-well";
import { EgyptPrisonBeamSet } from "./egypt-prison-beam";
import { YusufEgyptGranarySet } from "./yusuf-egypt-granary";
import { YemenMaribDamSet } from "./yemen-marib-dam";

export const SCENE_SETS: Record<string, FC<SceneSetProps>> = {
  garden: GardenSet,
  courtyard: CourtyardSet,
  interior: InteriorSet,
  earth: EarthSet,
  portrait: PortraitSet,
  sky: SkySet,
  ocean: OceanSet,
  whale: WhaleSet,
  shore: ShoreSet,
  sanctuary: SanctuarySet,
  celestial: CelestialSet,
  hellfire: HellfireSet,
  deluge: DelugeSet,
  dukhan: DukhanSet,
  court: PharaohCourtSet,
  "pharaoh-court": PharaohCourtSet,
  "babylon-court": BabylonCourtSet,
  "nature-life-death": NatureLifeDeathSet,
  "cosmic-sunrise": CosmicSunriseSet,
  "solomon-court": SolomonCourtSet,
  "sheba-court": ShebaCourtSet,
  "sheba-sun-temple": ShebaSunTempleSet,
  "cosmic-monotheism": CosmicMonotheismSet,
  "mecca-night": MeccaNightSet,
  "highest-horizon": HighestHorizonSet,
  "celestial-descent": CelestialDescentSet,
  "revelation-conduit": CelestialDescentSet,
  "heart-certainty": MeccaNightSet,
  "mount-sinai-night": MountSinaiNightSet,
  "mountain-tajalli-crumble": MountainTajalliCrumbleSet,
  "mount-sinai-aftermath": MountSinaiAftermathSet,
  "cosmic-heavens-horizon": CosmicHeavensHorizonSet,
  "cosmic-fire-shuwadh": CosmicFireShuwadhSet,
  "cosmic-submission": CosmicSubmissionSet,
  "ibrahim-fire": IbrahimFireSet,
  "ibrahim-temple": IbrahimFireSet,
  "ibrahim-trial": IbrahimFireSet,
  "ibrahim-furnace": IbrahimFireSet,
  "ibrahim-cool-fire": IbrahimFireSet,
  "ibrahim-triumph": IbrahimFireSet,
  "yusuf-dream": YusufDreamSet,
  "quran-revelation": YusufDreamSet,
  "arabic-scripture": YusufDreamSet,
  "ahsan-al-qasas": YusufDreamSet,
  "celestial-dream": YusufDreamSet,
  "canaan-tent": YusufDreamSet,
  "canaan-tent-warning": YusufDreamSet,
  "prophetic-legacy": YusufDreamSet,
  "ancient-council-plaza": MuminunMalaSet,
  "ancient-burial-ground": MuminunMalaSet,
  "cynical-dismissal": MuminunMalaSet,
  "worldly-banquet": MuminunMalaSet,
  "muminun-mala": MuminunMalaSet,
  "saba-miracles": SabaMiraclesSet,
  "dawud-mountains": SabaMiraclesSet,
  "dawud-armory": SabaMiraclesSet,
  "sulaiman-wind-spring": SabaMiraclesSet,
  "sulaiman-jinn-temple": SabaMiraclesSet,
  "ibrahim-tree": IbrahimTreeSet,
  "good-tree": IbrahimTreeSet,
  "oasis-parable": IbrahimTreeSet,
  "subterranean-roots": IbrahimTreeSet,
  "heavenly-crown": IbrahimTreeSet,
  "date-harvest": IbrahimTreeSet,
  "believer-reflection": IbrahimTreeSet,
  "surah-shams": SurahShamsSet,
  "cosmic-sun": SurahShamsSet,
  "cosmic-moon": SurahShamsSet,
  "earth-daylight": SurahShamsSet,
  "night-terminator": SurahShamsSet,
  "celestial-vault": SurahShamsSet,
  "expansive-earth": SurahShamsSet,
  "soul-proportioned": SurahShamsSet,
  "soul-duality": SurahShamsSet,
  "soul-purification": SurahShamsSet,
  "thamud-miracle": SurahShamsSet,
  "thamud-cataclysm": SurahShamsSet,
  "cave-sanctuary": CaveSanctuarySet,
  "parted-sea": PartedSeaSet,
  "sulaiman-aerial-valley": SulaimanAerialValleySet,
  "sulaiman-army-panorama": SulaimanArmyPanoramaSet,
  "ant-worms-eye": AntWormsEyeSet,
  "ant-city-cutaway": AntCityCutawaySet,
  "sulaiman-halt-ridge": SulaimanHaltRidgeSet,
  "sulaiman-skyward-dua": SulaimanSkywardDuaSet,
  "barzakh-deathbed-chamber": BarzakhDeathbedChamberSet,
  "barzakh-plea-threshold": BarzakhPleaThresholdSet,
  "barzakh-missed-deeds": BarzakhMissedDeedsSet,
  "barzakh-kalla-seal": BarzakhKallaSealSet,
  "barzakh-wall-realm": BarzakhWallRealmSet,
  "sur-resurrection-horn": SurResurrectionHornSet,
  "judgment-severed-ties": JudgmentSeveredTiesSet,
  "luqman-prayer-sanctuary": LuqmanWisdomPrayerSet,
  "luqman-patience-storm": LuqmanWisdomStormSet,
  "luqman-humble-market": LuqmanWisdomMarketSet,
  "luqman-boastful-contrast": LuqmanWisdomMarbleSet,
  "luqman-moderate-path": LuqmanWisdomGardenSet,
  "luqman-gentle-voice": LuqmanWisdomDuskSet,
  "yusuf-yaqoub-courtyard": YaqoubEveningCourtyardSet,
  "yusuf-wilderness-race": CanaaniteWildernessRaceSet,
  "yusuf-wolf-thicket": WolfShadowThicketSet,
  "yusuf-desert-well": DesertWellCaravanSet,
  "yusuf-well-cutaway": DesertWellCutawaySet,
  "yusuf-caravan-tent": CaravanTentSecretSet,
  "yusuf-trade-outskirts": DesertTradeOutskirtsSet,
  "furqan-judgment-crossroads": JudgmentCrossroadsSet,
  "furqan-worldly-distraction": WorldlyDistractionFlashbackSet,
  "furqan-neglected-mushaf": NeglectedMushafSanctuarySet,
  "furqan-mockers-confrontation": MockersConfrontationSet,
  "furqan-revelation-descent": RevelationDescentSkySet,
  "furqan-jahannam-abyss": JahannamAbyssBridgeSet,
  "maryam-jerusalem-courtyard": JerusalemSanctuaryCourtyardSet,
  "maryam-miracle-noor": MiracleNoorCourtyardSet,
  "maarij-storm-crags": MaarijStormCragsSet,
  "maarij-hoard-courtyard": MaarijHoardCourtyardSet,
  "maarij-prayer-sanctuary": MaarijPrayerSanctuarySet,
  "maarij-charity-market": MaarijCharityMarketSet,
  "maarij-judgment-horizon": MaarijJudgmentHorizonSet,
  "maarij-awe-horizon": MaarijAweHellHorizonSet,
  "maidah-sinai-gate": SinaiCampCityGateSet,
  "maidah-twilight-defiance": SinaiTwilightDefianceSet,
  "balad-dusk-sanctuary": BaladDuskSanctuarySet,
  "balad-forking-paths": BaladForkingPathsSet,
  "balad-steep-pass": BaladSteepPassSet,
  "balad-liberation": BaladLiberationSet,
  "balad-famine-camp": BaladFamineCampSet,
  "balad-dawn-oasis": BaladDawnOasisSet,
  "abasa-blast-plain": AbasaBlastPlainSet,
  "abasa-fleeing-plain": AbasaFleeingPlainSet,
  "abasa-radiant-faces": AbasaRadiantFacesSet,
  "abasa-ash-faces": AbasaAshFacesSet,
  "qamar-nuh-dua": QamarNuhDuaSet,
  "qamar-heaven-gates": QamarHeavenGatesSet,
  "qamar-earth-springs": QamarEarthSpringsSet,
  "qamar-deluge-ark": QamarDelugeArkSet,
  "hajj-cliff-edge": HajjCliffEdgeSet,
  "hajj-prosperity-ease": HajjProsperityEaseSet,
  "hajj-storm-trial": HajjStormTrialSet,
  "hajj-idol-ruins": HajjIdolRuinsSet,
  "duha-dawn": DuhaDawnSet,
  "makkah-night-cutaway": DuhaNightCutawaySet,
  "hereafter-horizon": DuhaHereafterSet,
  "hijazi-shelter-flashback": DuhaShelterFlashbackSet,
  "cave-hira-guidance": DuhaCaveGuidanceSet,
  "hijazi-provision-courtyard": DuhaProvisionCourtyardSet,
  "courtyard-mercy-morning": DuhaCourtyardMorningSet,
  "fussilat-night-day-ridge": FussilatNightDayRidgeSet,
  "fussilat-sun-moon-horizon": FussilatSunMoonHorizonSet,
  "fussilat-sun-temple": FussilatSunTempleSet,
  "fussilat-moon-temple": FussilatMoonTempleSet,
  "fussilat-sujood-sanctuary": FussilatSujoodSanctuarySet,
  "fussilat-arrogant-pride": FussilatArrogantPrideSet,
  "fussilat-angels-tasbih": FussilatAngelsTasbihSet,
  "ibrahim-workshop": IbrahimWorkshopSet,
  "ibrahim-twilight-road": IbrahimTwilightRoadSet,
  "ibrahim-desert-sanctuary": IbrahimDesertSanctuarySet,
  "ibrahim-dawn-oasis": IbrahimDawnOasisSet,
  "anam-night-slumber": AnamNightSlumberSet,
  "anam-day-awakening": AnamDayAwakeningSet,
  "anam-guardian-angels": AnamGuardianAngelsSet,
  "anam-return-judgment": AnamReturnJudgmentSet,
  "nuh-night-day-call": NuhNightDayCallSet,
  "nuh-plaza-flight": NuhPlazaFlightSet,
  "nuh-twilight-rejection": NuhTwilightRejectionSet,
  "nuh-public-terrace": NuhPublicTerraceSet,
  "nuh-secret-doorway": NuhSecretDoorwaySet,
  "nuh-mercy-dawn": NuhMercyDawnSet,
  "hijazi-wealth-courtyard": HijaziWealthCourtyardSet,
  "unseen-celestial-ledger": UnseenCelestialLedgerSet,
  "solitary-reckoning-plain": SolitaryReckoningPlainSet,
  "idol-sanctuary": IdolSanctuarySet,
  "hijazi-bone-valley": HijaziBoneValleySet,
  "cosmic-creation-void": CosmicCreationVoidSet,
  "jahannam-gathering-brink": JahannamGatheringBrinkSet,
  "sirat-abyss-crossing": SiratAbyssCrossingSet,
  "qiyamah-eclipse": QiyamahEclipseSet,
  "qiyamah-refuge": QiyamahRefugeSet,
  "qiyamah-reckoning": QiyamahReckoningSet,
  "qiyamah-cave-revelation": QiyamahCaveRevelationSet,
  "naziat-calamity": NaziatTammahCalamitySet,
  "naziat-remembrance": NaziatTammahRemembranceSet,
  "naziat-hellfire-exposed": NaziatTammahHellfireExposedSet,
  "naziat-transgressor": NaziatTammahTransgressorSet,
  "naziat-mirage": NaziatTammahMirageSet,
  "naziat-refuge": NaziatTammahRefugeSet,
  "muminun-earth-orbit": MuminunEarthOrbitSet,
  "muminun-canyon-contemplation": MuminunCanyonContemplationSet,
  "muminun-seven-heavens": MuminunSevenHeavensSet,
  "muminun-taqwa-ridge": MuminunTaqwaRidgeSet,
  "muminun-malakut-dome": MuminunMalakutDomeSet,
  "muminun-delusion-mirrors": MuminunDelusionMirrorsSet,
  "muminun-truth-path": MuminunTruthPathSet,
  "muminun-chaos-clash": MuminunChaosClashSet,
  "muminun-subhanallah-galaxy": MuminunSubhanallahGalaxySet,
  "imran-dawn-canyon": ImranDawnCanyonSet,
  "imran-olive-stream": ImranOliveStreamSet,
  "imran-moonlit-window": ImranMoonlitWindowSet,
  "imran-dewdrop-cosmos": ImranDewdropCosmosSet,
  "imran-cosmic-harmony": ImranCosmicHarmonySet,
  "imran-sanctuary-abyss": ImranSanctuaryAbyssSet,
  "ghafir-pharaoh-court": GhafirPharaohCourtSet,
  "ghafir-nuh-flood": GhafirNuhFloodSet,
  "ghafir-aad-sandstorm": GhafirAadSandstormSet,
  "ghafir-thamud-cliffs": GhafirThamudCliffsSet,
  "ghafir-mercy-ruins": GhafirMercyRuinsSet,
  "ghafir-day-of-calling": GhafirDayOfCallingSet,
  "ghafir-fleeing-plain": GhafirFleeingPlainSet,
  "ghafir-lost-void": GhafirLostVoidSet,
  "kahf-ship-poor": KahfShipPoorSet,
  "kahf-ship-defect": KahfShipDefectSet,
  "kahf-tyrant-fleet": KahfTyrantFleetSet,
  "kahf-believing-parents": KahfBelievingParentsSet,
  "kahf-fear-shadow": KahfFearShadowSet,
  "kahf-mercy-replaced": KahfMercyReplacedSet,
  "luqman-wisdom-prayer": LuqmanWisdomPrayerSet,
  "luqman-wisdom-market": LuqmanWisdomMarketSet,
  "luqman-wisdom-storm": LuqmanWisdomStormSet,
  "luqman-wisdom-summit": LuqmanWisdomSummitSet,
  "luqman-wisdom-marble": LuqmanWisdomMarbleSet,
  "luqman-wisdom-garden": LuqmanWisdomGardenSet,
  "luqman-wisdom-dusk": LuqmanWisdomDuskSet,
  "jannah-rivers": JannahRiversSet,
  "cave-hira-dawn": CaveHiraDawnSet,
  "ancient-souq-bazaar": AncientSouqBazaarSet,
  "madinah-courtyard": MadinahCourtyardSet,
  "nile-reeds-dawn": NileReedsDawnSet,
  "olive-grove-hillside": OliveGroveHillsideSet,
  "mountain-caravan-pass": MountainCaravanPassSet,
  "mizan-scales-cosmos": MizanScalesCosmosSet,
  "masjid-mihrab-dawn": MasjidMihrabDawnSet,
  "kaaba-valley-dawn": KaabaValleyDawnSet,
  "sinai-sacred-valley": SinaiSacredValleySet,
  "desert-oasis-palms": DesertOasisPalmsSet,
  "ship-open-sea-storm": ShipOpenSeaStormSet,
  "house-of-wisdom-library": HouseOfWisdomLibrarySet,
  "vineyard-two-gardens": VineyardTwoGardensSet,
  "harvest-wheat-field": HarvestWheatFieldSet,
  "night-desert-camp": NightDesertCampSet,
  "ancient-harbor-quayside": AncientHarborQuaysideSet,
  "ashab-kahf-sun-arc": AshabKahfSunArcSet,
  "barren-cracked-earth": BarrenCrackedEarthSet,
  "al-aqsa-jerusalem-dawn": AlAqsaJerusalemDawnSet,
  "madyan-watering-well": MadyanWateringWellSet,
  "egypt-prison-beam": EgyptPrisonBeamSet,
  "yusuf-egypt-granary": YusufEgyptGranarySet,
  "yemen-marib-dam": YemenMaribDamSet,
};

export const sceneSetFor = (id: string): FC<SceneSetProps> =>
  SCENE_SETS[id] ?? GardenSet;

export type { SceneSetProps };

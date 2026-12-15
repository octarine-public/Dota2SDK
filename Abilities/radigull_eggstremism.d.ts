// AUTO-GENERATED - do not edit.
/**
 * Eggstremism: the Radigull lays `egg_count` eggs (`npc_dota_radigull_egg`) on the ground in front
 * of it as its cast point ends. Each bursts `fuse_duration` after it was laid, damaging and
 * silencing the enemies within `radius` of it, unless killed first. It reaches
 * `PredictionSDK.Threats` as a circle round each egg, landing as its fuse burns out.
 */
declare class radigull_eggstremism extends Ability {
	/** Cast at a unit, the eggs still fall on the ground in front of the Radigull. */
	public get AimsAtUnit(): boolean
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** An egg bursts `fuse_duration` after it was laid. */
	public GetBaseActivationDelayForLevel(level: number): number
}

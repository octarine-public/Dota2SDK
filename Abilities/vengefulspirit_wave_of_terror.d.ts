// AUTO-GENERATED - do not edit.
/**
 * Wave of Terror: a wave along a line that deals its damage and lays
 * `modifier_vengefulspirit_wave_of_terror` on every enemy it passes, cutting armor and attack
 * damage for `duration`. The cut is what it is for: cast again while it is on, it only renews it.
 */
declare class vengefulspirit_wave_of_terror extends Ability implements INuke, IDebuff {
	public get ProjectileForwardOnly(): boolean
	public readonly DebuffModifierName = "modifier_vengefulspirit_wave_of_terror"
	public get SkillshotRange(): number
	public IsNuke(): this is INuke
	public IsDebuff(): this is IDebuff
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}

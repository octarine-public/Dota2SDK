// AUTO-GENERATED - do not edit.
/**
 * Flak Cannon: for `AbilityDuration`, Gyrocopter's next `max_attacks` attacks hit every enemy within
 * `radius` of him as well as the one he attacks. A buff on himself, cast at nothing and at once,
 * gone once the attacks are spent; its own damage is only a talent's (`bonus_damage`), so it is no
 * nuke for all the physical damage in its data.
 */
declare class gyrocopter_flak_cannon extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_gyrocopter_flak_cannon"
	public IsBuff(): this is IBuff
	/** Its buff goes with the last of its `max_attacks` attacks. */
	public get BuffAttacks(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}

// AUTO-GENERATED - do not edit.
/**
 * Skeleton Walk: Clinkz fades for `fade_time` and walks hidden and faster until he attacks or uses
 * an item; his spells leave it on (Strafe, Death Pact, Burning Army), Burning Barrage's arrows end
 * it. In the fade nothing ends it, not an attack, a Scythe of Vyse or Burning Barrage; the next
 * swing after the fade does. As it ends, `skeleton_count` immobile Skeleton Archers of his attack
 * range stand around him up to `skeleton_offset` off: four at 250 ahead, 150 left, 150 behind and
 * 250 right of his facing.
 */
declare class clinkz_wind_walk extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_clinkz_wind_walk"
	public IsBuff(): this is IBuff
	public get IsInvisibility(): boolean
	/**
	 * Cast as the fight begins: Clinkz walks in hidden and faster, and the swing that ends it sets
	 * his archers down by the target.
	 */
	public get IsCombatBuff(): boolean
	public get RevealSummonRadius(): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** Hidden, he walks `move_speed_bonus_pct` percent faster. */
	public SpeedsUp(caster: Unit): number
}

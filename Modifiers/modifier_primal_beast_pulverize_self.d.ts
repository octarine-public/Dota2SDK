// AUTO-GENERATED - do not edit.
/** Pulverize on Primal Beast himself while he slams the unit he holds into the ground. */
declare class modifier_primal_beast_pulverize_self extends Modifier implements IDebuff {
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The slams still to come at a unit within `splash_radius` of the spot `cast_range` before him,
	 * one each `interval`, `bonus_damage_per_hit` more for each before it and each a stun of
	 * `ministun`. Those at the unit he holds are the ticks of its own debuff.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}

// AUTO-GENERATED - do not edit.
/**
 * Time Dilation: a debuff for `duration` on the enemies within `radius`, held while they stand in
 * a Chronosphere. It takes a stack as it lands and one more for each of their abilities on
 * cooldown, and each stack slows them and their cooldowns and burns them. Its magical type deals
 * nothing at once: it is no nuke.
 */
declare class faceless_void_time_dilation extends Ability implements IDebuff {
	/** Seconds between two ticks of the debuff: the game's data has none. */
	public static readonly TickInterval = 1
	public readonly DebuffModifierName = "modifier_faceless_void_time_dilation_slow"
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The debuff's damage: `base_damage` and `damage_per_stack` for each stack every `TickInterval`
	 * seconds of `duration`, the first one interval after it lands, the last as it ends; the target's status resistance
	 * shortens it. A unit has a stack as it lands and one more for each of its abilities on
	 * cooldown; only the first is counted here.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public IsDebuff(): this is IDebuff
}

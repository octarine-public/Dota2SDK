// AUTO-GENERATED - do not edit.
/**
 * Last Word: a debuff of `debuff_duration` on its target, which silences it for `duration` and
 * deals its damage as it runs out (`DamageOverTime`), 4 s after the cast. With the level 20
 * area talent (`radius`) it is cast at a point as an area spell - the game turns down a
 * unit-target order. Cast again while it is on, it only renews it.
 */
declare class silencer_last_word extends Ability implements IDebuff {
	public readonly DebuffModifierName = "modifier_silencer_last_word"
	public IsDebuff(): this is IDebuff
	/** The silence of the pop. */
	public get MoreUnitState(): bigint
	/** The silence comes as the curse runs out. */
	public get MoreComesLater(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * With the level 20 area talent (`radius` > 0) Last Word is an area spell the game takes cast
	 * at a point only - an order at a unit it turns down.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * The curse deals `damage` and `int_multiplier` for each point of Intelligence Silencer has
	 * over `target` as `debuff_duration` runs out (or sooner, as the target casts). Its silence
	 * lands first, so Brain Drain's `damage_pct` more on a target not silenced yet - on one
	 * silenced already Brain Drain's modifier adds it. Kept as a delayed tick rather than
	 * `ActivationDelay`, because the debuff itself lands as the cast point ends and area casting
	 * aims for that landing. A cast that renews it does not put the damage off.
	 */
	public DamageOverTime(out: DamageTicks, level: number, target?: Unit): boolean
	/** The damage the curse deals `target` as it runs out, before its reductions. */
	public PopDamage(target: Unit, level?: number): number
}

// AUTO-GENERATED - do not edit.
/**
 * Overload: every spell Storm Spirit casts charges his next attack (`modifier_storm_spirit_overload`)
 * - a blast of `overload_aoe` round its target. With Aghanim's Shard it is cast too, at nothing:
 * Electric Rave (`modifier_storm_spirit_electric_rave`) on the allied heroes within
 * `shard_activation_radius`, charging their attacks for `shard_activation_duration`. With
 * `overload_bounces` a charged hit of his own flies on to another unit and bursts round it too.
 */
declare class storm_spirit_overload extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_storm_spirit_electric_rave"
	/**
	 * Of a bounce flying at `target`: the burst's `overload_damage` and `overload_damage_pct` percent
	 * of the attack at the roll `context` asks for.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** Of a bounce flying at `target`: the magical burst and the physical share of the attack. */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** The burst of a bounce flying at another unit on `victim`, within `overload_aoe` of that unit. */
	public OnwardBlows(threat: Threat, victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public GetBaseAOERadiusForLevel(level: number): number
	/** Electric Rave's cooldown with the Shard (`shard_cooldown`): the passive has none. */
	public GetMaxCooldownForLevel(level: number): number
	/**
	 * With the Shard a cast at nothing that takes no cast point, not a passive: the game gives
	 * `NO_TARGET | IMMEDIATE` then.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * Adds to `out` the bursts of `source`'s charged hits on another unit that reach `victim`, within
	 * `overload_aoe` of that unit, in the next `horizon` seconds: `overload_damage` as each of the
	 * `charges` first of them lands (`Unit.SplashBlows`).
	 */
	public BurstsBeside(source: Unit, victim: Unit, horizon: number, out: IncomingDamageEntry[], charges: number): void
	/** Electric Rave, with the Shard: a buff of Storm and the allies round him. */
	public IsBuff(): this is IBuff
	/**
	 * Electric Rave lasts the fight's first swings, whatever range: cast as the fight begins, not
	 * held for the target within a radius.
	 */
	public get IsCombatBuff(): boolean
	/**
	 * Whether Storm Spirit's next attack is charged already (`modifier_storm_spirit_overload`): a
	 * spell cast before the swing spends it adds nothing to it.
	 */
	public get Charged(): boolean
}

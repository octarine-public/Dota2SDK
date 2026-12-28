// AUTO-GENERATED - do not edit.
declare class monkey_king_boundless_strike extends Ability implements INuke {
	/** The strike is an attack of Monkey King's at each unit it hits. */
	public get StrikesAsAttack(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** His attack at the roll `context` asks for, the lowest by default, as a crit, and `strike_flat_damage`. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** The strike, and with Aghanim's Shard the Primal Spring it brings (`SpringDamage`). */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Magical damage of the Primal Spring that Aghanim's Shard has the strike bring, before the
	 * target's resistances: `spring_channel_pct` percent of a whole channel's; 0 without the Shard.
	 */
	public get SpringDamage(): number
	public get AppliesUnitState(): bigint
	/** The server's own, not in the data. */
	public get StartsAhead(): number
	/** The staff lands along the whole line at once. */
	public get SkillShotType(): ESkillShotType
}

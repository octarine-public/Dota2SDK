// AUTO-GENERATED - do not edit.
declare class drow_ranger_multishot extends Ability implements INuke {
	/** Always `DAMAGE_TYPES.DAMAGE_TYPE_NONE`. */
	public get DamageBlockType(): DAMAGE_TYPES
	public get EndRadius(): number
	/** Each arrow flies its own line `arrow_width` wide: the cone is the spread of the arrows. */
	public get ProjectileEndRadius(): number
	/** An arrow hits where it flies, not a cone's width ahead of it. */
	public get FrontLead(): number
	/** Each wave is arrows of its own, launched within half the time between two waves. */
	public get WaveSpan(): number
	public IsNuke(): this is INuke
	/** An arrow's damage at the roll `context` asks for, the lowest with none named. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * An arrow's damage: `arrow_damage_pct` percent of her base attack at the roll `strength` and of
	 * Frost Arrows' damage.
	 */
	public TickBonus(_target: Unit, strength?: ATTACK_DAMAGE_STRENGTH): number
	/** An arrow of `rawDamage` at `target`: through its blocks and amplification. */
	public DamageOf(rawDamage: number, target: Unit, _context?: IDamageContext, _type?: DAMAGE_TYPES): number
	/**
	 * The waves after the first: `wave_count` over the channel, evenly apart from its start, the
	 * first the blow, an arrow of each at a unit in their cone; none after a unit walks out of it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * Whether its waves are still being fired: a channel, or `modifier_drow_ranger_multishot` on
	 * the caster. The game shows no channel of it, its channel start staying 0, and fires the three
	 * waves while that modifier lasts, about 1.3 s, gone after the last. A walk keeps the waves
	 * going; a cast cuts them short.
	 */
	public get IsChanneling(): boolean
	/**
	 * Its waves leave all through the channel (`modifier_drow_ranger_multishot`), the end of it brings
	 * nothing.
	 */
	public get ChannelLands(): boolean
	public get CastRange(): number
	public get Range(): number
}

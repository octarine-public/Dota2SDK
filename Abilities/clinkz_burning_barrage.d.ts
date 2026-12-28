// AUTO-GENERATED - do not edit.
declare class clinkz_burning_barrage extends Ability implements INuke {
	/** Each arrow strikes as an attack of Clinkz's. */
	public get StrikesAsAttack(): boolean
	/**
	 * Speed of Burning Barrage's arrows in units a second: 1200, a number its data does not give.
	 * Each arrow of it gets this as its `LinearProjectile.Speed` when it appears.
	 */
	public InternaProjectileSpeed: number
	public IsNuke(): this is INuke
	/** The share of his attack an arrow strikes for, at the roll `context` asks for, the lowest by default. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** An arrow strikes as Clinkz's attack does: `raw` through the target's armor and blocks. */
	public DamageOf(raw: number, target: Unit, context?: IDamageContext, _type?: DAMAGE_TYPES): number
	/** Each arrow strikes for its share of the attack (`damage_pct`) at the roll `strength`. */
	public TickBonus(target: Unit, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Its arrows leave all through the channel (`modifier_clinkz_burning_barrage`), the end of it
	 * brings nothing.
	 */
	public get ChannelLands(): boolean
	/** Seconds between two arrows: `wave_count` over the channel, the first as it begins. */
	public get WaveEvery(): number
	/** Each arrow is a wave of its own and carries its blow alone. */
	public get WaveSpan(): number
	/**
	 * The arrows after the first: `wave_count` over the channel, evenly apart from its start, the
	 * first the blow; none after a unit walks out of their line. The Infernal Shred stacks they add
	 * on the way are not weighed.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(_level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
}

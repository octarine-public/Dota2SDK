// AUTO-GENERATED - do not edit.
/**
 * Swashbuckle: Pangolier dashes to a point, then slashes `strikes` times along a line, one each
 * `attack_interval` (`modifier_pangolier_swashbuckle`).
 */
declare class pangolier_swashbuckle extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** Each slash strikes as an attack of Pangolier's. */
	public get StrikesAsAttack(): boolean
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** Its cast moves its caster: Pangolier dashes to the vector's start before he slashes. */
	public get MovesCaster(): boolean
	/** The rush cast from `from` at `toward`, starting at `landsAt`: `dash_speed` fast toward the vector's start, `dash_range` that way at most. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** He faces the slash's way from the first, so only his first step shows the way of the dash. */
	public get ChargeRests(): boolean
	public get ChargeRange(): number
	/** The dash strikes what it runs into alone, a tick of its way ahead of him. */
	public get ChargeRadius(): number
	public ChargeOver(_modifier: Modifier): boolean
	/**
	 * A strike's: `damage` and `attack_damage` percent of Pangolier's attack. One lands as the dash
	 * ends on the unit, the slash's `strikes` after it (`DamageOverTime`).
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * The slash's `strikes` after the dash's, `attack_interval` apart, the first with it - each a
	 * strike's (`TickBonus`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public TickBonus(target: Unit): number
	/** Each slash after the first looks for the units in its way anew. */
	public get StrikesOnFor(): number
	/**
	 * Whether a cast of it now ends the roll its owner is in, Rolling Thunder or the Shard's
	 * Rollup: the dash takes him out of it, the roll ending as the dash begins.
	 * @example
	 * const waits = swashbuckle.EndsRoll
	 */
	public get EndsRoll(): boolean
	public get Range(): number
	/**
	 * Whether the slashes its owner makes now are those a Shield Crash with Aghanim's Scepter sends
	 * to his four sides: he slashes in the crash's hop.
	 * @example
	 * const weaker = swashbuckle.SlashesFromCrash
	 */
	public get SlashesFromCrash(): boolean
}

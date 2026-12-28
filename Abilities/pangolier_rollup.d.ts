// AUTO-GENERATED - do not edit.
/**
 * Roll Up: Pangolier curls up where he stands, immune to debuffs, and each attack or spell at him
 * bounces him away from its source for `rollup_bounce_duration`: rolling so he strikes the units he
 * touches as Rolling Thunder does, for its damage without the share of his attack.
 */
declare class pangolier_rollup extends Ability {
	/** Radius of the roll's hits around Pangolier, in units: `hit_radius`. */
	public get HitRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** The immunity is Pangolier's own. */
	public get StatesOnCaster(): boolean
	/** A unit the roll touches is stunned as by Rolling Thunder. */
	public get HitUnitState(): bigint
	/** The roll touches within `HitRadius`; `AOERadius` is the area it looks over. */
	public get Radius(): number
	/** He is over a unit in his way until he has rolled past it. */
	public PassesFor(hull: number): number
	/** Curled up he rests, touching nobody, but for the bounces. */
	public get ChargeRests(): boolean
	/** As far as he rolls in one bounce, `rollup_bounce_duration`. */
	public get ChargeRange(): number
	/** A unit struck is let be for `bounce_duration` and Rolling Thunder's `stun_duration`. */
	public get ChargeStrikesAgainAfter(): number
	/** An enemy is held as Rolling Thunder holds it, Pangolier himself for `duration`. */
	public GetAppliedDuration(target: Unit): number
	/** Not a unit his roll struck lately. */
	public TargetsAt(target: Unit, time: number): boolean
	/** Rolling Thunder's damage alone. */
	public GetRawDamage(_target: Unit, _context?: IDamageContext): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}

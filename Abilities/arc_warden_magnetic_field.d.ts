// AUTO-GENERATED - do not edit.
/**
 * Magnetic Field: a field at a point where our side evades every attack from outside it, and its
 * caster attacks faster - a shield and a buff for our side, not a control of the enemy's.
 *
 * Each field's evasion misses an attacker farther than the radius from its own centre, so a unit
 * in two fields more than two radii apart is hit by no attack. Two fields give one attack speed.
 */
declare class arc_warden_magnetic_field extends Ability implements IBuff, IShield {
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/**
	 * The point its self-cast goes at, with no cursor - Alt with its key, or the key tapped twice:
	 * just ahead of its owner, the way it faces (`SelfCastAhead`). None with no owner.
	 * @example
	 * const feet = field.DoubleTapPoint
	 * if (feet !== undefined) {
	 * 	hero.CastPosition(field, feet)
	 * }
	 */
	public get DoubleTapPoint(): Nullable<Vector3>
	/** A cast at the point of its self-cast (`DoubleTapPoint`), as near as Pugna's ward reads one. */
	public IsDoubleTapAt(point: Vector3): boolean
	/** An order at the point of its self-cast (`IsDoubleTapAt`): it needs no cursor. */
	public IsDoubleTap(order: ExecuteOrder): boolean
	/**
	 * The owner's field standing now - its thinker's modifier: the centre is its parent's position,
	 * down at its `DieTime`. The latest of them; none without.
	 * @example
	 * const centre = field.Field?.Parent?.Position
	 */
	public get Field(): Nullable<modifier_arc_warden_magnetic_field_thinker_evasion>
	/**
	 * What shelters `unit` now: its thinker's modifier, as {@link Field} has it, of a field of the
	 * unit's side it stands in - of several the one that lasts longest; none outside them all.
	 * @example
	 * const left = (arc_warden_magnetic_field.Around(hero)?.DieTime ?? 0) - GameState.RawGameTime
	 */
	public static Around(unit: Unit): Nullable<modifier_arc_warden_magnetic_field_thinker_evasion>
	/**
	 * How far from its centre the field takes `unit` in: its radius plus the unit's hull.
	 * @example
	 * const inside = hero.Distance2D(centre) <= field.TakesWithin(hero)
	 */
	public TakesWithin(unit: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** No state keeps harm off whom it takes in: an evasion does (`EvadesAttacksOf`). */
	public get GuardUnitState(): bigint
	/** Laid at the point of its self-cast (`StatesSpotOf`), it takes its caster in. */
	public get StatesOnCaster(): boolean
	/** The point of its self-cast (`DoubleTapPoint`). */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	public get EvadesAttacks(): boolean
	/** Laid as its self-cast lays it, it lets in the attacks from within its radius. */
	public EvadesAttacksOf(attacker: Unit, target: Unit): boolean
}

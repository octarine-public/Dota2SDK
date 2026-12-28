// AUTO-GENERATED - do not edit.
/**
 * Reality: Spectre travels in `travel_time` to the illusion of his Shadow Step or Haunt nearest the
 * point it is cast at, and the illusion is gone. With the Scepter, Reality onto an illusion of
 * Haunt fears the enemies round it (`Fears`). With no illusion of his there is nowhere to go.
 */
declare class spectre_reality extends Ability {
	public get CastRange(): number
	public IsBlink(): boolean
	/**
	 * His illusion within `reach` of `target` that Reality takes him to best: one whose landing
	 * fears (`Fears`), else the nearest `target`; none within it - none.
	 * @example
	 * const illusion = reality.IllusionBy(enemy, hero.GetAttackRange(enemy))
	 * if (illusion !== undefined) {
	 * 	reality.UseAbility(illusion.Position)
	 * }
	 */
	public IllusionBy(target: Unit, reach: number): Nullable<Unit>
	/**
	 * Whether Reality onto `illusion` fears the enemies round it: an illusion of Haunt, with the
	 * Scepter (`fear_duration` of Haunt).
	 */
	public Fears(illusion: Unit): boolean
	/** The illusion of Haunt nearest `target` whose Reality fears still (`Fears`): the first one onto such does. */
	public ComesOutOf(target: Unit): Nullable<Unit>
	/** The soonest its fear could take `target`: the illusion within Haunt's `fear_aoe` of it, `travel_time` after. */
	public SoonestLandingOn(target: Unit): number
	/** The fear on a unit near the illusion of Haunt it goes to (`ComesOutOf`), unless that is immune to it. */
	public StatesOnAt(target: Unit, time: number): bigint
	/** It takes him to an illusion of his (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** Where his illusions stand: a Reality aimed nearest one takes him there. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/** Where a Reality toward `toward` sets Spectre down: at his illusion nearest it, as it is now. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** On the way to the illusion Spectre is invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Spectre's own. */
	public get StatesOnCaster(): boolean
	/** Cast for its invulnerability, it goes to his illusion nearest `caster`; none without one. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** Spectre is invulnerable while he travels: `travel_time`. */
	public GuardDuration(_target: Unit): number
}

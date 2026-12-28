// AUTO-GENERATED - do not edit.
/**
 * Hunter's Boomerang, Hoodwink's with the Shard: thrown at an enemy, it deals `damage` to the
 * enemies on its way and marks them for `mark_duration` - slowed and taking `spell_amp` more
 * spell damage; its own damage lands on the mark.
 */
declare class hoodwink_hunters_boomerang extends Ability implements INuke {
	/** It flies at the unit it is thrown at wherever that goes. */
	public get AimsAtUnit(): boolean
	/** The boomerang is a body of its own, no projectile a dodge takes. */
	public get Disjointable(): boolean
	/**
	 * Seconds until the boomerang, thrown at a unit `distance` away, first comes within `radius` of
	 * it: `min_throw_duration` to `max_throw_duration` by the distance for the whole way, a curve that
	 * swings `spread` to the side.
	 */
	public FlightTo(distance: number, hull: number): number
	public IsNuke(): this is INuke
	public get IsAmplifier(): boolean
	/** A marked enemy takes `spell_amp` more spell damage: any cast's. */
	public Amplifies(ability: Ability): boolean
	/**
	 * How much harder `ability` lands on `target` once the boomerang, thrown at it first, marks it,
	 * the boomerang's own damage too (`GetRawDamage`). The mark adds `spell_amp` percent to the
	 * damage of spells it takes, summed with the other damage it takes more of
	 * (`IncomingAmplification`: Veil of Discord's, Track's). 1 on one marked already: the mark
	 * renews.
	 */
	public AmplificationOf(ability: Ability, target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The boomerang's `damage` lands on the mark it lays: harder by the mark (`AmplificationOf`). */
	public GetRawDamage(target: Unit): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}

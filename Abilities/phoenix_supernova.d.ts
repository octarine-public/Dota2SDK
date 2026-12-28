// AUTO-GENERATED - do not edit.
/**
 * Supernova: Phoenix hides in an egg that burns round it, invulnerable and out of the game while
 * inside. Unless broken, the egg bursts as its `modifier_phoenix_sun` runs out (`AbilityDuration`),
 * stunning the enemies within `aura_radius` for `stun_duration`.
 */
declare class phoenix_supernova extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** Hidden in it, Phoenix is out of the game: what asks for that alone, Glimpse, misses it too. */
	public get GuardUnitState(): bigint
	/** The invulnerability is Phoenix's own, in the egg. */
	public get StatesOnCaster(): boolean
	/** The burst stuns the enemies round the egg. */
	public get HitUnitState(): bigint
	/** It does as the egg ends, while the sun burns them from the first. */
	public get HitStateLag(): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * The sun burns the enemies within `aura_radius` while it lasts (`AbilityDuration`) and half a
	 * second after, as its aura lingers: `damage_per_sec` a second over each `tick_interval`, the
	 * first a tick after it; none after a unit walks out. The half second is not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** As the egg comes a strong dispel goes on Phoenix: stuns and hexes go too. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}

// AUTO-GENERATED - do not edit.
declare class primal_beast_uproar extends Ability implements IBuff {
	/**
	 * The roar's own buff on Primal Beast, not `modifier_primal_beast_uproar`, which holds the
	 * stacks and is on him whenever he has any: read as the buff, it kept every roar "on".
	 */
	public readonly BuffModifierName = "modifier_primal_beast_roared_self"
	public IsBuff(): this is IBuff
	/**
	 * The stacks Primal Beast roars with, those `modifier_primal_beast_uproar` holds: with none the
	 * game takes no roar.
	 * @example
	 * const roars = uproar.Stacks > 0
	 */
	public get Stacks(): number
	/** Not with no stack to roar with (`Stacks`): the game turns the cast down. */
	public get CanBeUsable(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * With its talent (`should_dispell`) the roar lays a strong dispel on Primal Beast, while he has
	 * a stack to roar with (`Stacks`); read off the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** Its bolts' damage, all the damage it deals, is magical: the data names no type. */
	public DamageTypeOf(): DAMAGE_TYPES
	/** None without the Scepter: the roar itself harms no one. */
	public get DamageType(): DAMAGE_TYPES
	/** With the Scepter the roar sends bolts out (`projectile_damage`); the data types no damage. */
	public get StrikesEnemies(): boolean
	/** Its bolts, all that harms, fly at `projectile_speed` from the roar on; the roar itself is at once. */
	public ThreatLead(distance: number, hull?: number): number
}

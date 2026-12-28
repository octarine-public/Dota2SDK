// AUTO-GENERATED - do not edit.
declare class ringmaster_the_box extends Ability {
	/** The box blows up whenever it goes, dispelled or run out. */
	public BurstsOnRemoval(_modifier: Modifier): boolean
	public get AppliesUnitState(): bigint
	/** The states are the boxed unit's own: an enemy the box blows up on takes none. */
	public get HitUnitState(): bigint
	/**
	 * With its talent (`strong_dispel`) the box lays a strong dispel on the unit it takes in; read
	 * off the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The box dodges the projectiles flying at the unit it takes in. */
	public get Disjoints(): boolean
	/** Its blast's damage, all the damage it deals, is magical: the data names no type. */
	public DamageTypeOf(): DAMAGE_TYPES
	/** None without the Scepter: the box opens with no blast. */
	public get DamageType(): DAMAGE_TYPES
	/** Radius of the blast: `explosion_radius`. */
	public get StrikeRadius(): number
	/** With the Scepter the box blows up on the enemies round it as it opens (`explosion_damage`). */
	public get StrikesEnemies(): boolean
	/** The box blows up as it opens: the time its unit is in it after the cast. */
	public ThreatLead(distance: number, hull?: number): number
}

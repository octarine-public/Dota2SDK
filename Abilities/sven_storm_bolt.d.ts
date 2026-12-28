// AUTO-GENERATED - do not edit.
/**
 * Storm Hammer: a hammer thrown at a unit stuns the enemies round it. With Aghanim's Scepter and its
 * other use on (`AltCastState`) Sven flies with it, out of the game till it lands: a guard of his
 * own as long as the way (`StatesTargetOf`).
 */
declare class sven_storm_bolt extends FlightGuard implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** With Aghanim's Scepter a basic one, on every enemy within `bolt_aoe`. */
	public get DispelsFirst(): SPELL_DISPELLABLE_TYPES
	/** Dodged, the hammer still stuns within `bolt_aoe` of where its target stood. */
	public get LandsDodged(): boolean
	public GetBaseSpeedForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	public get AppliesUnitState(): bigint
	/** The stun is its target's, though the guard is Sven's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** Whether a cast of it takes Sven along; read off the class, before any unit carries it, at its best. */
	public get StatesOnCaster(): boolean
	/** On his way with it he is out of the game: what lands then misses him. */
	public get GuardUnitState(): bigint
}

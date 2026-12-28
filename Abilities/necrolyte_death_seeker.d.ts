// AUTO-GENERATED - do not edit.
/**
 * Death Seeker: Necrophos turns into a pulse flying at an enemy or an ally, out of the game till he
 * comes out of it there - a guard of his own as long as the way (`StatesTargetOf`).
 */
declare class necrolyte_death_seeker extends FlightGuard {
	/** He flies himself: no projectile a dodge takes. */
	public get Disjointable(): boolean
	/** On his way he is invulnerable and out of the game: what lands then misses him. */
	public get GuardUnitState(): bigint
	/** An ally takes none: the pulse it spreads into heals it. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** The Death Pulse it spreads into on arrival: at the Death Pulse's own level. */
	public GetBaseDamageForLevel(_level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The Death Pulse's own speed, `projectile_multiplier` percent of it on top. */
	public GetBaseSpeedForLevel(level: number): number
	/** It hurts nobody on its way: the Death Pulse spreads out of him where he comes out of it. */
	public CarriesLanding(_speed: number): boolean
	/** The pulse flies to the middle of the unit it is cast at, whatever its hull. */
	public FlightTo(distance: number, _hull: number): number
}

// AUTO-GENERATED - do not edit.
/**
 * Death Seeker: Necrophos turns into a pulse flying at an enemy or an ally, out of the game till he
 * comes out of it there - a guard of his own as long as the way (`StatesTargetOf`).
 */
declare class necrolyte_death_seeker extends Ability {
	/** Seconds the flight of a cast for its states alone takes at the least (`StatesTargetOf`). */
	public static readonly GuardFlight = 0.2
	/** On his way he is invulnerable and out of the game: what lands then misses him. */
	public get GuardUnitState(): bigint
	/** The states are Necrophos's own. */
	public get StatesOnCaster(): boolean
	/** He is away for the flight to the unit it is cast at for it (`StatesTargetOf`). */
	public GuardDuration(target: Unit): number
	/** An ally takes none: the pulse it spreads into heals it. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** The Death Pulse it spreads into on arrival: at the Death Pulse's own level. */
	public GetBaseDamageForLevel(_level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}

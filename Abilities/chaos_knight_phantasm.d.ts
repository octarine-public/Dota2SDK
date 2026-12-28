// AUTO-GENERATED - do not edit.
declare class chaos_knight_phantasm extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** The dodge comes first, the state after it. */
	public get DodgesFirst(): boolean
	/** As his images come Chaos Knight is invulnerable, out of the fight. */
	public get AppliesUnitState(): bigint
	/** He is out of the game with it: what asks for that alone, Glimpse, misses him too. */
	public get GuardUnitState(): bigint
	/** The invulnerability is Chaos Knight's own. */
	public get StatesOnCaster(): boolean
	/** Its split lays a basic dispel on Chaos Knight as his images come. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The dispel comes as his invulnerability ends: `invuln_duration` after the cast. */
	public DispelDelay(_target: Unit): number
}

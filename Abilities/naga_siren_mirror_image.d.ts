// AUTO-GENERATED - do not edit.
/**
 * Mirror Image: Naga Siren hides for `invuln_duration` and comes back with her images beside her -
 * cast at nothing, a buff of the fight she starts.
 */
declare class naga_siren_mirror_image extends Ability implements IBuff {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** The dodge comes first, the state after it. */
	public get DodgesFirst(): boolean
	/** Hidden, she is invulnerable and out of the game: what lands then misses her. */
	public get GuardUnitState(): bigint
	/** The states are Naga Siren's own. */
	public get StatesOnCaster(): boolean
	public GuardDuration(_target: Unit): number
	public readonly BuffModifierName = "modifier_naga_siren_mirror_image"
	public IsBuff(): this is IBuff
	/** Seconds Naga Siren stays hidden before she and her images appear: `invuln_duration`. */
	public get AppearanceDelay(): number
	/** Its images are the damage of her fight: cast as it begins, they walk in beside her. */
	public get IsCombatBuff(): boolean
	/** Its split lays a basic dispel on Naga Siren as the images come. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The dispel comes as she does: `AppearanceDelay` after the cast. */
	public DispelDelay(_target: Unit): number
}

// AUTO-GENERATED - do not edit.
/**
 * Mist Coil: a coil that hurts an enemy or heals an ally. With the Scepter it lands on every unit
 * within `effect_radius` of its target, and Abaddon strikes the enemies among them with
 * `damage_percentage_on_perform_attack` percent of his attack.
 */
declare class abaddon_death_coil extends Ability implements IHealthRestore<Unit>, IHealthCost, INuke {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public get ProjectileAttachment(): string
	public get HealthCost(): number
	public IsNuke(): this is INuke
	public IsHealthCost(): this is IHealthCost
	public IsHealthRestore(): this is IHealthRestore<Unit>
	public GetHealthRestore(_target: Unit): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** An ally takes none: the coil heals it. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** With the Scepter it lands on the units within `effect_radius` of its target too. */
	public get SplashRadius(): number
	/** With the Scepter, with the share of Abaddon's attack it strikes an enemy with. */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}

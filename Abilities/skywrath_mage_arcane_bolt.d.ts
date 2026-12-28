// AUTO-GENERATED - do not edit.
declare class skywrath_mage_arcane_bolt extends Ability implements INuke {
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public get ProjectileAttachment(): string
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetRawDamage(target: Unit): number
}

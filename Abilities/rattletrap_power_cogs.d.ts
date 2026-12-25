// AUTO-GENERATED - do not edit.
/**
 * Power Cogs: a ring of cogs shuts those round Clockwerk in and hurts none of them; each cog throws
 * back one enemy that comes to it from outside, for its damage and mana (`ThrowDamage`).
 */
declare class rattletrap_power_cogs extends Ability {
	/** How near a cog throws a unit back. */
	public get TriggerDistance(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The cast hurts no one: a cog does, one it throws back (`ThrowDamage`). */
	public GetRawDamage(_target: Unit): number
	/** What a cog's throw deals `target` before reductions: its damage and a share of the mana it burns. */
	public ThrowDamage(target: Unit): number
	public GetBaseActivationDelayForLevel(_level: number): number
}

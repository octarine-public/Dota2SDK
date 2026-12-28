// AUTO-GENERATED - do not edit.
/**
 * Power Cogs: a ring of cogs shuts those round Clockwerk in and hurts none of them; each cog throws
 * back one enemy that comes to it from outside, for its damage and mana (`ThrowDamage`) - none
 * immune to spells or to debuffs, whatever its data says of immunity (`KeptOffBy`).
 */
declare class rattletrap_power_cogs extends Ability {
	/** A cog looks for the units to throw back among those with no immunity. */
	public get KeptOffBy(): bigint
	public TargetsAt(target: Unit, time: number): boolean
	/** The stun of a throw. */
	public get MoreUnitState(): bigint
	/** A cog looks for a unit to throw back as long as it stands. */
	public StandsFor(_states: bigint): number
	/** How near a cog throws a unit back. */
	public get TriggerDistance(): number
	/** Seconds a cog's throw carries a unit off, stunned. */
	public get ThrowDuration(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The cast hurts no one: a cog does, one it throws back (`ThrowDamage`). */
	public GetRawDamage(_target: Unit): number
	/** What a cog's throw deals `target` before reductions: its damage and a share of the mana it burns. */
	public ThrowDamage(target: Unit): number
	/** The throw of those near a cog as the ring shuts. */
	public get CastHurt(): IThreatAbility
	/** What the cogs reach: `TriggerDistance` round each, the first the way he faces, out of the ring alone. */
	public GetCastShapeTimeline(caster: Unit, start: number): IShapeTimeline
	/** A cog first looks for a unit to throw this long after it stands. No data of the game says. */
	public GetBaseActivationDelayForLevel(_level: number): number
}

// AUTO-GENERATED - do not edit.
declare class modifier_earthshaker_aftershock extends Modifier {
	/**
	 * Damage of each Aftershock before resistances, `aftershock_damage` at its level; 0 while
	 * Break has it off (`IsPassiveDisabled`).
	 */
	public get AOEDamage(): number
	/**
	 * The damage the Aftershock of a cast of Earthshaker deals `target` before what it takes of it:
	 * `AOEDamage` at one within `aftershock_range` of him and its hull, none farther.
	 */
	public DamageAt(target: Unit): number
	/**
	 * The Aftershock of the spell he casts now, at `victim` near him: none where that spell's own
	 * blow lands, which has it in.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}

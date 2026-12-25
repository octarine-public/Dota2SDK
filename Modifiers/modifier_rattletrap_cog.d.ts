// AUTO-GENERATED - do not edit.
/**
 * A cog of Power Cogs: once, it throws back an enemy that comes to it from outside the ring
 * (`Spent`), which hurts as the throw ends.
 */
declare class modifier_rattletrap_cog extends AttackCountModifier {
	/** Whether it has thrown a unit back, which it does once. */
	public Spent: boolean
	/** HP an attack takes off the cog; none for Clockwerk's own. */
	public GetAttackHitDamage(attacker: Unit): number
	/**
	 * The throw of a unit whose way takes it to the cog, or the cog's slide to it, and its damage as
	 * the throw ends; none for one in the ring.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}

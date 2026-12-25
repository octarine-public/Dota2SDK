// AUTO-GENERATED - do not edit.
/**
 * Counter Helix on Axe: its stacks count down the hits on him left until he spins, `trigger_attacks`
 * again after each spin. A building's hits do not count, nor those within the cooldown a spin
 * starts; with the Scepter (`attacks_increase_counter`) the attacks he lands himself do.
 */
declare class modifier_axe_counter_helix extends Modifier {
	public readonly IsHidden = false
	/**
	 * The spins that catch `victim` within `horizon` seconds while it stands within the radius, the
	 * ability's damage each: on the hit its stacks leave and each `trigger_attacks` counted after;
	 * none while Axe is broken.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}

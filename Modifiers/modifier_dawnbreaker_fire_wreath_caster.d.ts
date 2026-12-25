// AUTO-GENERATED - do not edit.
/**
 * Starbreaker on Dawnbreaker as she spins: `total_attacks` strikes over `duration`, each her attack
 * and `swipe_damage`, all but the last round her where she walks by then, the last the smash ahead
 * of where she stops.
 */
declare class modifier_dawnbreaker_fire_wreath_caster extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** The strikes of the spin still to come that reach `victim` where it stands: the smash alone stuns. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Whether the smash at the end of her spin reaches `unit` where it stands, its hull counted. */
	public SmashReaches(unit: Unit): boolean
	public get IsPurgable(): boolean
}

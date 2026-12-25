// AUTO-GENERATED - do not edit.
/**
 * Conjurer's Catalyst: every `damage_threshold` of damage its bearer's spells deal an enemy bursts
 * out of it, magical damage to the others of its side within `damage_aoe` of it: `damage` out of a
 * hero, `damage_creep` out of a creep or an illusion.
 */
declare class modifier_item_conjurers_catalyst extends Modifier {
	/**
	 * The bursts on `victim` out of the units of its side beside it, as the damage of the bearer's
	 * spells coming at them adds up to the threshold; the client does not know what is gathered
	 * already, so the first may come sooner.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}

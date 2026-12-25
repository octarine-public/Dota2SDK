// AUTO-GENERATED - do not edit.
/**
 * A modifier with Empower Spell - Phylactery's, Khanda's, Caduceus's: the next spell its bearer
 * aims at an enemy deals `SpellBonusAt` on top, as a blow of its own.
 */
declare class EmpowerModifier extends Modifier {
	/** Its blow comes with a spell on its way, its bearer in sight or not. */
	public get TriggersUnseen(): boolean
	/** The blow it adds to the bearer's first spell on its way to `victim` within `horizon` seconds, as the spell lands. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}

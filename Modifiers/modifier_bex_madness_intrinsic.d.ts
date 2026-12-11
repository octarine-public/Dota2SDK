// AUTO-GENERATED - do not edit.
/** Bex's Madness on Bex himself: what his madness does to the enemies it is built on. */
interface modifier_bex_madness_intrinsic extends Modifier {
	/**
	 * What Madness deals `victim` within `horizon` seconds: the blows of the attacks it launched at
	 * itself while mad and of those it launches till the madness ends (`bex_madness.SelfHit`). One
	 * not mad yet gets the moment Bex's spells at work drive it mad (`MadnessAt`) as a blow of no
	 * damage that takes its items (`IncomingDamageEntry.Stuns`), and the attacks after it.
	 */
	TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/**
	 * Game time Bex's spells at work drive `unit` mad while it stays in them: the burns of The
	 * Howling Mass and the waves of Shriek, each adding its madness (`bex_howling_mass.MadnessPerBurn`,
	 * `bex_shriek.MadnessPerWave`) to what is on the unit (`modifier_bex_madness_tracker`) as it
	 * lands, `max_madness` being the end. `Infinity` when they end sooner, or reach it with neither.
	 * @example
	 * const mad = bex.GetBuffByClass(modifier_bex_madness_intrinsic)?.MadnessAt(hero) ?? Infinity
	 */
	MadnessAt(unit: Unit): number
}

// AUTO-GENERATED - do not edit.
/** Infernal Blade on Doom: once a cooldown his attack stuns for `ministun_duration` as it lands. */
declare class modifier_doombringer_infernal_blade extends Modifier {
	/** The blade rides one swing a cooldown, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/**
	 * `ministun_duration` on the first swing off cooldown, with the mana for it: on autocast, or with
	 * it off at a hero, as the client is not told of a blade cast by hand. None at a building or a
	 * unit immune to magic, nor while Doom is silenced.
	 */
	public SwingStun(target: Unit, _hitsAhead: number): number
}

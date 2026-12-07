// AUTO-GENERATED - do not edit.
/**
 * Fight Song: strummed on the beat of Amphibian Rhapsody (`largo_amphibian_rhapsody.OnBeatAt`), a
 * burst of magical damage round Largo.
 */
declare class largo_song_fight_song extends largo_song_extends implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * Damage its burst adds when it is strummed together with another song (Aghanim's Scepter,
	 * `double_song`): `damage_per_stack` for each stack of groove (`GrooveStacks`). 0 without the
	 * Scepter, and not in `GetBaseDamageForLevel`: a strum of it alone does not get it.
	 */
	public get DoubleSongDamage(): number
	/**
	 * The song's own spell amplification (`spell_amp_bonus`) is Largo's already as its burst
	 * strikes, once: not again while the last song's lasts.
	 */
	public SpellAmplifyOn(target?: Unit): number
}

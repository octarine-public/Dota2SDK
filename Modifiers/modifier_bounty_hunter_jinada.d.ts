// AUTO-GENERATED - do not edit.
declare class modifier_bounty_hunter_jinada extends Modifier {
	/**
	 * Whether its parent is swinging a Jinada cast by hand: autocast off, a unit target, and
	 * `attack_jinada_anim` or `attack_jinada_alt_anim` playing for `ACT_DOTA_ATTACK_EVENT`. Read
	 * again after each entity update.
	 */
	public IsAnimation: boolean
	/** Jinada's `bonus_damage` at its level: the attack damage a Jinada strike adds. */
	public CachedDamage: number
	public PostDataUpdate(): void
}

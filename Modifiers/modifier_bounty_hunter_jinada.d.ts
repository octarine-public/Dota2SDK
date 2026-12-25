// AUTO-GENERATED - do not edit.
/**
 * Jinada on Bounty Hunter: his next attack off its cooldown deals `bonus_damage` more, on autocast
 * or cast by hand. The game does not tell of a hand cast before its swing begins.
 */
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
	/** It rides one attack a cooldown, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/**
	 * With autocast off, an enemy's Jinada may be cast by hand on the first of his swings at a hero
	 * that finds it ready.
	 */
	public SwingProc(target: Unit, started: boolean, out: ISwingProc): boolean
}

// AUTO-GENERATED - do not edit.
declare class npc_dota_hero_dawnbreaker extends Hero {
	/**
	 * Step of Dawnbreaker's attack combo as the game sends it: at 0, 1 and 2
	 * `CalculateActivityModifiers` adds `attackcombo_a`, `_b` and `_c`, unless
	 * `dota_dawnbreaker_attack_combo_cooldown_time` is below 0.
	 */
	public readonly AttackState: number
	public CalculateActivityModifiers(activity: GameActivity, ar: string[]): void
}

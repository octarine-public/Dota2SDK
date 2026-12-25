// AUTO-GENERATED - do not edit.
/** Lifestealer inside an enemy hero: he attacks his host every `attack_rate_enemy` from the moment he is in. */
declare class modifier_life_stealer_infest_enemy_hero extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** His attacks on the host to come while he is inside. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
}

// AUTO-GENERATED - do not edit.
/**
 * Elder Dragon Form: `bonus_attack_range` attack range, `bonus_ability_cast_range` cast range
 * for his abilities - none for items, `bonus_movement_speed` move speed and `magic_resistance`. From
 * the red dragon on his attacks splash `ranged_splash_damage_pct` percent within
 * `ranged_splash_radius` of the one they hit.
 */
declare class modifier_dragon_knight_dragon_form extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** The splash of his attacks at `victim`, standing by the one they are at. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}

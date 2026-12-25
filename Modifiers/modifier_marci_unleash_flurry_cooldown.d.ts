// AUTO-GENERATED - do not edit.
/** The rest between two flurries of Unleash on Marci: as it ends, while Unleash lasts, the next begins. */
declare class modifier_marci_unleash_flurry_cooldown extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The flurry that begins as it ends, at the unit Marci keeps swinging at: `charges_per_flurry`
	 * attacks at her speed with `flurry_bonus_attack_speed`, the last with its pulse round that unit.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}

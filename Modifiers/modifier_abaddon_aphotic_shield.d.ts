// AUTO-GENERATED - do not edit.
/**
 * Aphotic Shield: a barrier of `damage_absorb` against any damage that bursts for as much on the
 * enemies within the ability's radius however it ends. With the Shard `absorb_to_damage` percent of
 * what each hurt spends of it goes on the enemies within `absorb_damage_aoe` at once.
 */
declare class modifier_abaddon_aphotic_shield extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly HasVisualShield = true
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public get StackCount(): number
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/**
	 * Its blows on `victim` within `horizon` seconds: the burst as the hurts on its bearer
	 * (`Unit.HurtsAhead`) spend what is left of it or as its time ends, and with the Shard the share
	 * of each hurt it keeps off. The hurts are at their highest roll, so the burst may come later.
	 * Under Borrowed Time it keeps nothing off.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}

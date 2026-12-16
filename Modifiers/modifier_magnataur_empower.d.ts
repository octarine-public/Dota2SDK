// AUTO-GENERATED - do not edit.
declare class modifier_magnataur_empower extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public PostDataUpdate(): void
	/**
	 * The cleaves of its melee bearer's swings at another unit that catch `victim` within
	 * `horizon` seconds (`Unit.CleaveBlows`): `cleave_damage_pct` of its attack, raised on Magnus
	 * himself as his damage is (`self_multiplier` and his stacks), and round the unit swung at
	 * within `secondary_cleave_distance` too.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public IsBuff(): this is IBuff
}

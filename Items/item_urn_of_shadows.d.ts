// AUTO-GENERATED - do not edit.
declare class item_urn_of_shadows extends Item implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public HealthRestoreModifierName: string
	public get DamageType(): DAMAGE_TYPES
	public CanBeCasted(bonusMana?: number): boolean
	public GetHealthRestore(_target: Unit): number
	/**
	 * At an enemy the soul deals its damage only as it ticks: `soul_damage_amount` each second, the
	 * first a second after it lands, the last as it ends. The second between ticks is the server's
	 * own, not in the data, which gives the damage a second. A second soul renews the first and leaves its ticks
	 * where they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
}

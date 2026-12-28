// AUTO-GENERATED - do not edit.
declare class item_overwhelming_blink extends item_blink implements INuke {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	/**
	 * Beside the blow, `damage_pct_over_time` percent of its owner's strength spread over
	 * `duration`: a share each second, the first a second after the blink, the last as it ends. The
	 * second is the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Any dispel takes off its slow and burn, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}

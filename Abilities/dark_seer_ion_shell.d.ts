// AUTO-GENERATED - do not edit.
declare class dark_seer_ion_shell extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_dark_seer_ion_shell"
	public IsBuff(): this is IBuff
	/**
	 * Its shell burns the enemies around its bearer for `duration` (26 s at the last level): cast
	 * as the fight begins.
	 */
	public get IsCombatBuff(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The shell hurts the enemies within `radius` of the unit it is on while it lasts:
	 * `damage_per_second` over each `tick_interval`, the first a tick after it lands, none after a
	 * unit walks out. A cast on a unit that has one renews it without moving its ticks.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Cast at a unit it burns those round it, its caster's enemies. */
	public get HitsAroundTarget(): boolean
	public get CastHurt(): IThreatAbility
	/** The shell spares the unit that bears it, on either side. */
	public TargetsAt(target: Unit, time: number): boolean
}

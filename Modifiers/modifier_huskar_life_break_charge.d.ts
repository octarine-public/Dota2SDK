// AUTO-GENERATED - do not edit.
declare class modifier_huskar_life_break_charge extends Modifier implements IBuff, IShield {
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	/**
	 * The charge: straight at the unit leapt at (`huskar_life_break.ChargeProjectile`) at
	 * `charge_speed`, to where it stands as the charge begins. None when the unit is not known.
	 */
	public CreateMotion(): Nullable<Motion>
	/** What the leap takes of Huskar is a share of the health he has: it never kills. */
	public get NeverKills(): boolean
	/**
	 * One blow as the charge ends (`CreateMotion`), the next server tick while it is overdue:
	 * `health_cost_percent` of the health Huskar has then, magical through the resistance he has
	 * without the charge's own. None while where the charge ends is not known.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public GetTexturePath(): string
	public get IsPurgable(): boolean
}

// AUTO-GENERATED - do not edit.
declare class earthshaker_enchant_totem extends Ability implements INuke {
	/**
	 * Whether `modifier_earthshaker_enchant_totem` is on its owner, the empowered strike ready: its
	 * damage is then the owner's physical attack, otherwise Aftershock's magical blow. While he is
	 * in the air of the Scepter leap it is the blow of the Aftershock he lands with all the same.
	 */
	public HasModifier: boolean
	/**
	 * Length of the cleave the strike makes with Aghanim's Scepter, in units:
	 * `scepter_cleave_distance`; 0 without the Scepter.
	 */
	public get ScepterRadius(): number
	public get DamageType(): DAMAGE_TYPES.DAMAGE_TYPE_PHYSICAL | DAMAGE_TYPES.DAMAGE_TYPE_MAGICAL
	public get AOERadius(): number
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The totem's strike at the roll `context` asks for, the lowest with none named; without it on, or
	 * as he jumps with it, the Aftershock's.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	public get AppliesUnitState(): bigint
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}

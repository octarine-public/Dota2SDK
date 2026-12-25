// AUTO-GENERATED - do not edit.
declare class tidehunter_anchor_smash extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * Tidehunter's attack at the roll `context` asks for, the lowest with none named, and
	 * `attack_damage`.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}

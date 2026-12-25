// AUTO-GENERATED - do not edit.
/** Echo Sabre: its damage, and Echo Strike, two attacks in a row once a cooldown. */
declare class modifier_item_echo_sabre extends Modifier {
	/**
	 * Echo Strike: the attack after the first off the cooldown comes at once
	 * (`modifier_temp_attack_speed_boosted`); none from an illusion, at an ally or at range.
	 */
	public AttackRepeatRule(target: Unit, out: IAttackRepeat): boolean
	public get IsPurgable(): boolean
}

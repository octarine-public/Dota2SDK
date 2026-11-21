// AUTO-GENERATED - do not edit.
declare class modifier_tusk_walrus_punch extends Modifier {
	/**
	 * Game time, in seconds, the swing its parent began last reaches its attack point:
	 * `GameState.RawGameTime` plus its `AttackPoint` as a gesture of an attack, a run or its
	 * fourth ability starts, and 0 again once its activity turns to another before then. Stays 0
	 * on a parent that is no hero, or an illusion that is not strong.
	 */
	public LastUpdateAnimationInternal: number
	/**
	 * Whether game time is still before `LastUpdateAnimationInternal`: while it is, the punch's
	 * damage and crit count on its parent's attack as they do with autocast on.
	 */
	public get IsAnimation(): boolean
	public get IsPurgable(): boolean
}
